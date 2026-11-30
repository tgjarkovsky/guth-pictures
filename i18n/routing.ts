import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["cs", "en"],
  defaultLocale: "cs",
  // Czech visitors with an English browser or a NEXT_LOCALE=en cookie landed on /en
  localeDetection: false,
});
