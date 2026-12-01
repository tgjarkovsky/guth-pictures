import { Link } from "@/i18n/navigation";

/** Promo strip above the page (home and services), shown while voucher sales are on. */
export function VoucherBanner({ locale, christmas }: { locale: string; christmas: boolean }) {
  const cs = locale !== "en";
  const lead = christmas
    ? cs ? "Hledáte vánoční dárek?" : "Looking for a Christmas gift?"
    : cs ? "Hledáte dárek?" : "Looking for a gift?";
  const text = cs
    ? "Darujte portrétní focení. Poukaz v PDF přijde e-mailem do pár minut."
    : "Give a portrait session. The PDF voucher arrives by e-mail in minutes.";
  return (
    <Link href="/darkovy-poukaz" className="ed-voucher-banner">
      <span><strong>{lead}</strong> <span className="ed-voucher-banner__text">{text}</span></span>
      <span className="ed-voucher-banner__cta">{cs ? "Dárkový poukaz →" : "Gift voucher →"}</span>
    </Link>
  );
}
