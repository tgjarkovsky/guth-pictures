"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export type ActivePage = "home" | "portrait" | "business" | "events" | "services" | "blog" | "legal" | "tools" | "voucher" | null;

type Props = {
  tone: "light" | "dark";
  active: ActivePage;
};

const hrefs = {
  home: "/",
  portrait: "/sluzby/portretni-foceni",
  business: "/firemni-portrety",
  events: "/sluzby/eventy-a-svatby",
  services: "/sluzby",
  blog: "/blog",
  legal: "/vop",
  voucher: "/darkovy-poukaz",
} as const;

const secondaryPages = new Set<ActivePage>(["services", "blog", "legal", "tools", "voucher"]);

export function EditorialNav({ tone, active }: Props) {
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cs = locale !== "en";
  const ctaLabel = cs ? "Domluvit focení" : "Book a shoot";
  const serviceLinks = [
    { key: "portrait" as const, href: hrefs.portrait, label: cs ? "Portréty" : "Portraits" },
    { key: "business" as const, href: hrefs.business, label: "Business" },
    { key: "events" as const, href: hrefs.events, label: cs ? "Eventy a svatby" : "Events & weddings" },
  ];
  const secondaryLinks = [
    { key: "services" as const, href: hrefs.services, label: cs ? "Služby" : "Services" },
    { key: "blog" as const, href: hrefs.blog, label: "Blog" },
  ];
  const voucherLabel = cs ? "Dárkový poukaz" : "Gift voucher";
  const voucherCurrent = active === "voucher" ? "page" : undefined;
  const homeLink = { key: "home" as const, href: hrefs.home, label: cs ? "Domů" : "Home" };
  const links = [homeLink, ...(secondaryPages.has(active) ? secondaryLinks : serviceLinks)];

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const dialog = dialogRef.current;
    if (open && dialog) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <header className={`editorial-nav editorial-nav--${tone}`}>
      <Link href="/" className="editorial-wordmark">Guth Pictures</Link>
      <nav aria-label={cs ? "Hlavní navigace" : "Main navigation"} className="editorial-nav__desktop">
        {links.map((link) => (
          <Link key={link.key} href={link.href} aria-current={active === link.key ? "page" : undefined}>{link.label}</Link>
        ))}
        <Link href={hrefs.voucher} className="editorial-nav__voucher" aria-current={voucherCurrent}>{voucherLabel}</Link>
        <Link href="/#kontakt" className="editorial-nav__cta">{ctaLabel}</Link>
      </nav>
      <div className="editorial-nav__tools">
        <Link href={pathname} locale={cs ? "en" : "cs"} className="editorial-nav__locale">
          {cs ? "EN" : "CS"}
        </Link>
        <button ref={triggerRef} type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="editorial-mobile-menu" className="editorial-nav__trigger">
          {cs ? "Menu" : "Menu"}<span aria-hidden> {open ? "×" : "☰"}</span>
        </button>
      </div>
      {open && (
        <dialog
          ref={dialogRef}
          id="editorial-mobile-menu"
          className="editorial-nav__mobile"
          aria-label={cs ? "Mobilní navigace" : "Mobile navigation"}
          onCancel={(event) => {
            event.preventDefault();
            close();
          }}
        >
          <nav aria-label={cs ? "Mobilní navigace" : "Mobile navigation"}>
            {links.map((link) => (
              <Link key={link.key} href={link.href} onClick={close} aria-current={active === link.key ? "page" : undefined}>{link.label}</Link>
            ))}
            <Link href={hrefs.voucher} onClick={close} aria-current={voucherCurrent}>{voucherLabel}</Link>
            <Link href="/#kontakt" onClick={close}>{ctaLabel}</Link>
          </nav>
          <Link href={pathname} locale={cs ? "en" : "cs"} onClick={close} className="editorial-nav__mobile-locale">
            {cs ? "English" : "Čeština"}
          </Link>
          <button type="button" onClick={close} className="editorial-nav__close">{cs ? "Zavřít" : "Close"}</button>
        </dialog>
      )}
    </header>
  );
}
