import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const csp = (frameAncestors: string) => [
  "default-src 'self'",
  "img-src 'self' res.cloudinary.com data: blob: https://www.facebook.com",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://bugfinder-khaki.vercel.app https://connect.facebook.net",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "connect-src 'self' api.cloudinary.com formspree.io https://bugfinder-khaki.vercel.app https://www.facebook.com https://connect.facebook.net",
  `frame-ancestors ${frameAncestors}`,
].join("; ");

const nextConfig: NextConfig = {
  serverExternalPackages: ["cloudinary"],
  // Voucher PDFs embed these fonts at runtime (fs read), so ship them with the functions that render PDFs.
  outputFileTracingIncludes: {
    "/api/vouchers/**": ["./modules/vouchers/fonts/**", "./modules/vouchers/photos/**"],
    "/api/cron/vouchers": ["./modules/vouchers/fonts/**", "./modules/vouchers/photos/**"],
    "/api/admin/vouchers/**": ["./modules/vouchers/fonts/**", "./modules/vouchers/photos/**"],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
  images: {
    loader: "custom",
    loaderFile: "./lib/cloudinary-loader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/:locale(cs|en)/portfolio", destination: "/:locale", permanent: true },
      { source: "/:locale(cs|en)/o-mne", destination: "/:locale", permanent: true },
      { source: "/:locale(cs|en)/sluzby/brandove-foceni", destination: "/:locale", permanent: true },
      // Pages without a locale prefix aren't handled by the middleware (its matcher only covers / and /cs|en/...),
      // so short links like guthpictures.eu/darkovy-poukaz from ads would 404 without these.
      { source: "/darkovy-poukaz", destination: "/cs/darkovy-poukaz", permanent: false },
      { source: "/darkovy-poukazy", destination: "/cs/darkovy-poukaz", permanent: false },
      { source: "/darkovy-poukaz/:path*", destination: "/cs/darkovy-poukaz/:path*", permanent: false },
      // Short link printed on gift vouchers
      { source: "/poukaz", destination: "/cs/darkovy-poukaz/uplatnit", permanent: false },
      { source: "/:locale(cs|en)/poukaz", destination: "/:locale/darkovy-poukaz/uplatnit", permanent: false },
      { source: "/:locale(cs|en)/darkovy-poukazy", destination: "/:locale/darkovy-poukaz", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: csp("'none'") },
        ],
      },
      {
        // Admin live preview is embedded in /admin via iframe — same origin only (auth in middleware).
        source: "/:locale(cs|en)/nahled/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: csp("'self'") },
          { key: "Cache-Control", value: "no-store, must-revalidate" },
        ],
      },
      {
        source: "/admin(.*)",
        headers: [
          { key: "Cache-Control", value: "no-store, must-revalidate" },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
