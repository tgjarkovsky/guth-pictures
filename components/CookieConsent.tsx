"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { type Consent, fbTrack, onConsentChange, readConsent, saveConsent } from "@/lib/meta-pixel";

const button =
  "min-h-10 flex-1 px-4 text-xs font-medium border border-[var(--color-text)] transition-opacity hover:opacity-80";

/** Cookie banner; with consent it loads the Meta Pixel and sends a PageView on every route. */
export function CookieConsent() {
  const t = useTranslations("cookies");
  const pathname = usePathname();
  // undefined until localStorage is read, so the banner never flashes for returning visitors
  const [consent, setConsent] = useState<Consent | null | undefined>(undefined);

  useEffect(() => {
    const sync = () => setConsent(readConsent());
    sync();
    return onConsentChange(sync);
  }, []);

  useEffect(() => {
    if (consent === "all") fbTrack("PageView");
  }, [consent, pathname]);

  if (consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-label={t("title")}
      // right-20 on phones keeps the card clear of the bug-report bubble in the bottom-right corner
      className="fixed bottom-3 left-3 right-20 sm:right-auto sm:max-w-xs z-50 p-4 border border-[var(--color-border)] bg-[var(--color-bg-elevated)] text-[var(--color-text)] shadow-lg"
    >
      <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
        {t("text")}{" "}
        <Link href="/privacy" className="underline underline-offset-4 hover:text-[var(--color-text)]">
          {t("more")}
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" className={button} onClick={() => saveConsent("necessary")}>
          {t("necessary")}
        </button>
        <button type="button" className={`${button} bg-[var(--color-text)] text-[var(--color-bg)]`} onClick={() => saveConsent("all")}>
          {t("all")}
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the banner so the choice can be changed. */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => saveConsent(null)} className="hover:text-[var(--color-text)] transition-colors inline-flex min-h-11 items-center">
      {label}
    </button>
  );
}
