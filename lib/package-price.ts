import type { PricingPackage } from "./types";

// Shared by the creative-portrait price list and the gift vouchers.

/** "2 500 Kč", "2500", "od 2 500 Kč" → 2500. Prices that are not a plain number ("na dotaz") give null. */
export function parsePriceCzk(price: string): number | null {
  const digits = price.replace(/[\s ]/g, "").match(/\d+/);
  const n = digits ? Number(digits[0]) : NaN;
  return Number.isInteger(n) && n >= 100 ? n : null;
}

/** A bare number typed in the admin ("2000") reads as a price; anything else is shown as written. */
export function formatPackagePrice(price: string, locale: string): string {
  const trimmed = price.trim();
  if (!/^\d[\d\s ]*$/.test(trimmed)) return trimmed;
  const n = new Intl.NumberFormat("cs-CZ").format(Number(trimmed.replace(/\D/g, ""))).replace(/ /g, " ");
  return locale === "en" ? `CZK ${n}` : `${n} Kč`;
}

/**
 * Which packages get the highlight. The admin checkbox wins once used on any package;
 * until then a package called "Deluxe" is highlighted.
 */
export function featuredFlags(packages: Pick<PricingPackage, "name" | "featured">[]): boolean[] {
  if (packages.some((p) => typeof p.featured === "boolean")) return packages.map((p) => p.featured === true);
  return packages.map((p) => /^\s*deluxe\s*$/i.test(p.name));
}

// "7 upravených fotek", "Min. 7 …", "15+ fotografií", "at least 7 edited photos" — a count of photos.
// Ranges and estimates ("cca 60", "5–10") don't match: only a single number, optionally after a "minimum" word.
const PHOTO_COUNT = /^(?:(?:min\.?|minimálně|minimum(?:\s+of)?|alespoň|nejméně|at\s+least)\s*)?(\d+)\s*\+?\s+(?=.*(?:fot|snímk|photo|picture|image|shot))(\S.*)$/iu;

/** The photo count of a creative-portrait package is always a minimum: "7 upravených fotek" → "minimálně 7 upravených fotek". */
export function minimumPhotoCount(item: string, locale: string, capitalize = false): string {
  const m = item.trim().match(PHOTO_COUNT);
  if (!m) return item;
  const word = locale === "en" ? (capitalize ? "At least" : "at least") : (capitalize ? "Minimálně" : "minimálně");
  return `${word} ${m[1]} ${m[2]}`;
}

/** Same package with every photo count written as a minimum, capitalised like the package's other lines. */
export function withMinimumPhotoCounts<T extends Pick<PricingPackage, "includes">>(pkg: T, locale: string): T {
  const firstWord = pkg.includes.map((i) => i.trim()).find((i) => /^\p{L}/u.test(i) && !PHOTO_COUNT.test(i));
  const capitalize = firstWord ? /^\p{Lu}/u.test(firstWord) : false;
  return { ...pkg, includes: pkg.includes.map((i) => minimumPhotoCount(i, locale, capitalize)) };
}
