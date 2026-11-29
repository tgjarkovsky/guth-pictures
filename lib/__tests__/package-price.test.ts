import { describe, expect, it } from "vitest";
import { featuredFlags, formatPackagePrice, minimumPhotoCount, parsePriceCzk, withMinimumPhotoCounts } from "@/lib/package-price";

describe("package prices", () => {
  it("formats bare numbers and leaves written prices alone", () => {
    expect(formatPackagePrice("2000", "cs")).toBe("2 000 Kč");
    expect(formatPackagePrice(" 4 500 ", "en")).toBe("CZK 4 500");
    expect(formatPackagePrice("od 2 500 Kč", "cs")).toBe("od 2 500 Kč");
    expect(formatPackagePrice("na dotaz", "cs")).toBe("na dotaz");
  });
  it("parses the number for vouchers", () => {
    expect(parsePriceCzk("4 500 Kč")).toBe(4500);
    expect(parsePriceCzk("na dotaz")).toBeNull();
  });
});

describe("featuredFlags", () => {
  it("highlights Deluxe until the admin chooses", () => {
    expect(featuredFlags([{ name: "Standard" }, { name: "Rozšířený" }, { name: "Deluxe" }])).toEqual([false, false, true]);
  });
  it("follows the admin checkbox once used", () => {
    expect(featuredFlags([{ name: "Standard", featured: true }, { name: "Deluxe" }])).toEqual([true, false]);
    expect(featuredFlags([{ name: "Standard" }, { name: "Deluxe", featured: false }])).toEqual([false, false]);
  });
});

describe("minimum photo counts", () => {
  it("writes every photo count as a minimum", () => {
    expect(minimumPhotoCount("7 upravených fotek", "cs")).toBe("minimálně 7 upravených fotek");
    expect(minimumPhotoCount("Min. 7 upravených fotografií", "cs")).toBe("minimálně 7 upravených fotografií");
    expect(minimumPhotoCount("Minimálně 15 upravených fotografií.", "cs", true)).toBe("Minimálně 15 upravených fotografií.");
    expect(minimumPhotoCount("15+ fotografií", "cs")).toBe("minimálně 15 fotografií");
    expect(minimumPhotoCount("min. 5 edited photos", "en")).toBe("at least 5 edited photos");
    expect(minimumPhotoCount("At least 15 edited photos.", "en", true)).toBe("At least 15 edited photos.");
  });

  it("leaves estimates, ranges and other lines alone", () => {
    for (const item of ["cca 60 upravených fotek", "~100 edited photos", "1–3 osoby", "online galerie", "2 looky", "Make-up maskérka v ceně."]) {
      expect(minimumPhotoCount(item, "cs")).toBe(item);
    }
  });

  it("follows the capitalisation of the package's other lines", () => {
    expect(withMinimumPhotoCounts({ includes: ["Session v ateliéru.", "7 upravených fotografií"] }, "cs").includes)
      .toEqual(["Session v ateliéru.", "Minimálně 7 upravených fotografií"]);
    expect(withMinimumPhotoCounts({ includes: ["7 upravených fotek", "online galerie"] }, "cs").includes)
      .toEqual(["minimálně 7 upravených fotek", "online galerie"]);
  });
});
