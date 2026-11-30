// @vitest-environment node
import { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { describe, expect, it } from "vitest";
import { routing } from "../i18n/routing";

const middleware = createMiddleware(routing);

const request = (path: string, headers: Record<string, string> = {}) =>
  new NextRequest(`https://example.com${path}`, { headers });

describe("locale routing — Czech by default", () => {
  it("sends English-browser visitors of / to /cs", () => {
    const res = middleware(request("/", { "accept-language": "en-US,en;q=0.9" }));
    expect(res.headers.get("location")).toBe("https://example.com/cs");
  });

  it("ignores a NEXT_LOCALE=en cookie on /", () => {
    const res = middleware(request("/", { cookie: "NEXT_LOCALE=en", "accept-language": "cs" }));
    expect(res.headers.get("location")).toBe("https://example.com/cs");
  });

  it("sends locale-less paths to /cs", () => {
    const res = middleware(request("/foceni-101", { "accept-language": "en" }));
    expect(res.headers.get("location")).toBe("https://example.com/cs/foceni-101");
  });

  it("keeps explicit /en pages", () => {
    const res = middleware(request("/en/sluzby"));
    expect(res.headers.get("location")).toBeNull();
  });
});
