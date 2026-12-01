import type { Metadata } from "next";
import { contactEmail } from "@/lib/config";
import { EditorialSubpage } from "@/modules/editorial/components/EditorialSubpage";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? { title: "Privacy Policy", description: "How Guth Pictures handles your personal data.", robots: { index: false } }
    : { title: "Zásady zpracování osobních údajů", description: "Jak Guth Pictures zpracovává vaše osobní údaje.", robots: { index: false } };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <EditorialSubpage active="legal" className="ed-secondary-legal">{locale === "en" ? <EnVersion /> : <CsVersion />}</EditorialSubpage>;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-[var(--color-border)]">{title}</h2>
      <div className="text-[var(--color-text-muted)] leading-relaxed text-sm [&_ul]:list-none [&_ul]:space-y-3 [&_strong]:text-[var(--color-text)]">
        {children}
      </div>
    </section>
  );
}

function CsVersion() {
  return (
    <article className="ed-legal">
      <h1 className="text-4xl font-bold mb-2">Zásady zpracování osobních údajů</h1>
      <p className="text-[var(--color-text-muted)] mb-12 text-sm">
        Tomáš Guth Jarkovský · Guth Pictures · Platné od 1. 1. 2025
      </p>

      <Section title="1. Správce osobních údajů">
        <p>
          Správcem osobních údajů je Tomáš Guth Jarkovský, IČO: 01948253, se sídlem Praha, Česká republika,
          e-mail: {contactEmail} (dále jen „Fotograf").
        </p>
      </Section>

      <Section title="2. Jaké údaje zpracováváme">
        <ul>
          <li><strong>Kontaktní a smluvní údaje:</strong> jméno a příjmení, e-mailová adresa, telefonní číslo, fakturační adresa.</li>
          <li><strong>Komunikace:</strong> obsah zpráv zaslaných prostřednictvím kontaktního formuláře nebo e-mailu.</li>
          <li><strong>Dárkové poukazy:</strong> jméno a e-mail kupujícího, jméno obdarovaného, věnování; údaje o platbě (částka, variabilní symbol, datum připsání).</li>
          <li><strong>Fotografie:</strong> vizuální záznamy vzniklé při fotografování, které mohou zachycovat podobu fyzické osoby.</li>
          <li><strong>Zdroj návštěvy:</strong> při prvním otevření webu si prohlížeč uloží do úložiště sezení (sessionStorage), odkud jste přišli: UTM parametry z odkazu, u kliknutí z reklamy Google nebo Facebooku označení zdroje, jinak adresu odkazujícího webu, a stránku, na které jste web otevřeli. Údaj zmizí po zavření karty a nepoužívají se k němu cookies. Pokud odešlete kontaktní formulář, připojí se k vaší zprávě.</li>
          <li><strong>Měření poptávek:</strong> po odeslání formuláře se do statistik Vercel Analytics zapíše událost „lead“ s typem služby, balíčkem, stránkou, na které jste formulář odeslali, a zdrojem návštěvy. Jméno, e-mail ani text zprávy se do statistik neposílají.</li>
          <li><strong>Meta Pixel (jen se souhlasem):</strong> pokud v cookie liště zvolíte „Přijmout vše“, načte se měřicí kód společnosti Meta Platforms Ireland Ltd. (Facebook, Instagram). Ukládá cookies <code>_fbp</code> a <code>_fbc</code> a posílá Metě navštívené stránky, odeslání kontaktního formuláře (bez jeho obsahu), objednání poukazu a jeho zaplacení (částka a název balíčku). Slouží k měření a cílení reklam. Souhlas můžete kdykoli odvolat odkazem „Nastavení cookies“ v patičce webu.</li>
        </ul>
      </Section>

      <Section title="3. Účel a právní základ zpracování">
        <ul>
          <li><strong>Plnění smlouvy (čl. 6 odst. 1 písm. b) GDPR):</strong> zpracování objednávky, komunikace, vystavení faktury či dokladu, dodání fotografií a dárkových poukazů.</li>
          <li><strong>Oprávněný zájem (čl. 6 odst. 1 písm. f) GDPR):</strong> prezentace portfolia na webových stránkách a sociálních sítích (u standardních zakázek, pokud klient nevznese námitku); zjištění, který příspěvek, reklama nebo web přivedl poptávku.</li>
          <li><strong>Plnění právní povinnosti (čl. 6 odst. 1 písm. c) GDPR):</strong> uchovávání daňových dokladů po dobu stanovenou zákonem.</li>
          <li><strong>Souhlas (čl. 6 odst. 1 písm. a) GDPR):</strong> Meta Pixel pro měření a cílení reklam na Facebooku a Instagramu.</li>
        </ul>
      </Section>

      <Section title="4. Doba uchovávání">
        <ul>
          <li>Smluvní dokumenty a faktury: 10 let od vystavení (daňová povinnost).</li>
          <li>Objednávky dárkových poukazů: po dobu platnosti poukazu a 3 roky po ní; faktury 10 let.</li>
          <li>Kontaktní a komunikační údaje: po dobu trvání smluvního vztahu a 3 roky po jeho ukončení.</li>
          <li>Fotografie v portfoliu: do vznesení námitky nebo odvolání souhlasu.</li>
          <li>Zdroj návštěvy v prohlížeči: do zavření karty. Pokud jste formulář odeslali, zůstává ve zprávě po stejnou dobu jako ostatní komunikace.</li>
        </ul>
      </Section>

      <Section title="5. Příjemci osobních údajů">
        <p>
          Osobní údaje nejsou předávány třetím stranám za účelem marketingu. Mohou být předány pouze
          zpracovatelům zajišťujícím technické služby (hosting Vercel, databáze Upstash a Neon, cloudové úložiště,
          odesílání e-mailů Resend, účetní software), kteří jsou vázáni smlouvou o zpracování osobních údajů.
          Platby za dárkové poukazy přijímá Fio banka, a.s.
        </p>
      </Section>

      <Section title="6. Předávání do třetích zemí">
        <p>
          Fotografie a e-maily mohou být zpracovány na platformách provozovaných mimo EHP (např. Cloudinary a Resend, USA). Data z Meta Pixelu může Meta předávat do USA.
          Přenos probíhá na základě standardních smluvních doložek Evropské komise.
        </p>
      </Section>

      <Section title="7. Vaše práva">
        <ul>
          <li><strong>Právo na přístup:</strong> kdykoli si můžete vyžádat přehled údajů, které o vás zpracováváme.</li>
          <li><strong>Právo na opravu:</strong> pokud jsou vaše údaje nepřesné, opravíme je.</li>
          <li><strong>Právo na výmaz:</strong> za podmínek GDPR můžete požádat o smazání vašich údajů.</li>
          <li><strong>Právo vznést námitku:</strong> zejména proti zpracování na základě oprávněného zájmu (portfolio).</li>
          <li><strong>Právo na přenositelnost:</strong> na vyžádání poskytneme vaše údaje ve strojově čitelném formátu.</li>
          <li><strong>Právo podat stížnost:</strong> u Úřadu pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7, www.uoou.cz.</li>
        </ul>
      </Section>

      <Section title="8. Kontakt">
        <p>
          Veškeré dotazy, námitky nebo žádosti o výkon práv zasílejte na:{" "}
          <a href={`mailto:${contactEmail}`} className="underline hover:text-[var(--color-text)] transition-colors">
            {contactEmail}
          </a>
        </p>
      </Section>

      <p className="mt-12 text-sm text-[var(--color-text-ghost)]">
        Tyto zásady jsou platné od 1. 1. 2025. Fotograf si vyhrazuje právo je kdykoli aktualizovat.
      </p>
    </article>
  );
}

function EnVersion() {
  return (
    <article className="ed-legal">
      <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-[var(--color-text-muted)] mb-12 text-sm">
        Tomáš Guth Jarkovský · Guth Pictures · Effective 1 January 2025
      </p>

      <Section title="1. Data Controller">
        <p>
          The data controller is Tomáš Guth Jarkovský, ID: 01948253, Prague, Czech Republic,
          e-mail: {contactEmail} (the "Photographer").
        </p>
      </Section>

      <Section title="2. What data we process">
        <ul>
          <li><strong>Contact & contract data:</strong> name, e-mail address, phone number, billing address.</li>
          <li><strong>Communication:</strong> messages sent via the contact form or e-mail.</li>
          <li><strong>Gift vouchers:</strong> the buyer&apos;s name and e-mail, the recipient&apos;s name, the dedication; payment data (amount, variable symbol, date received).</li>
          <li><strong>Photographs:</strong> visual recordings made during the shoot, which may depict the client&apos;s likeness.</li>
          <li><strong>Visit source:</strong> when you first open the site, your browser stores in session storage where you came from: the UTM parameters of the link, a source label for clicks from Google or Facebook ads, otherwise the address of the referring site, and the page you landed on. It disappears when you close the tab and no cookies are used for it. If you send the contact form, it is attached to your message.</li>
          <li><strong>Inquiry measurement:</strong> after the form is sent, a &quot;lead&quot; event is recorded in Vercel Analytics with the type of service, the package, the page the form was sent from and the visit source. Your name, e-mail and the text of your message are not sent to analytics.</li>
          <li><strong>Meta Pixel (only with consent):</strong> if you choose &quot;Accept all&quot; in the cookie banner, a measurement script by Meta Platforms Ireland Ltd. (Facebook, Instagram) is loaded. It sets the <code>_fbp</code> and <code>_fbc</code> cookies and sends Meta the pages you visit, the submission of the contact form (without its content), a voucher order and its payment (amount and package name). It is used to measure and target ads. You can withdraw consent at any time via &quot;Cookie settings&quot; in the site footer.</li>
        </ul>
      </Section>

      <Section title="3. Purpose and legal basis">
        <ul>
          <li><strong>Performance of a contract (Art. 6(1)(b) GDPR):</strong> processing your order, invoicing, delivering photos and gift vouchers.</li>
          <li><strong>Legitimate interest (Art. 6(1)(f) GDPR):</strong> portfolio presentation on the website and social media (standard paid shoots, unless you object); finding out which post, ad or site brought an inquiry.</li>
          <li><strong>Legal obligation (Art. 6(1)(c) GDPR):</strong> retention of tax documents as required by law.</li>
          <li><strong>Consent (Art. 6(1)(a) GDPR):</strong> the Meta Pixel for measuring and targeting ads on Facebook and Instagram.</li>
        </ul>
      </Section>

      <Section title="4. Retention periods">
        <ul>
          <li>Contracts and invoices: 10 years (tax law).</li>
          <li>Gift voucher orders: for the voucher&apos;s validity and 3 years after; invoices 10 years.</li>
          <li>Contact and communication data: for the duration of the contract and 3 years thereafter.</li>
          <li>Portfolio photographs: until you object or withdraw consent.</li>
          <li>Visit source in your browser: until you close the tab. If you sent the form, it stays in the message for as long as the rest of the communication.</li>
        </ul>
      </Section>

      <Section title="5. Recipients">
        <p>
          Your data is not shared with third parties for marketing. It may be passed to processors providing
          technical services (Vercel hosting, Upstash and Neon databases, cloud storage, Resend e-mail delivery, accounting software) bound by data processing agreements.
          Gift voucher payments are received by Fio banka, a.s.
        </p>
      </Section>

      <Section title="6. International transfers">
        <p>
          Photographs and e-mails may be processed on platforms outside the EEA (e.g. Cloudinary and Resend, USA). Meta may transfer Meta Pixel data to the USA.
          Transfers are covered by EU Standard Contractual Clauses.
        </p>
      </Section>

      <Section title="7. Your rights">
        <ul>
          <li><strong>Right of access:</strong> request a copy of your data at any time.</li>
          <li><strong>Right to rectification:</strong> if your data is inaccurate, we will correct it.</li>
          <li><strong>Right to erasure:</strong> request deletion under GDPR conditions.</li>
          <li><strong>Right to object:</strong> especially to processing based on legitimate interest (portfolio).</li>
          <li><strong>Right to data portability:</strong> we can provide your data in a machine-readable format.</li>
          <li><strong>Right to lodge a complaint:</strong> with the Czech Office for Personal Data Protection (ÚOOÚ), www.uoou.cz.</li>
        </ul>
      </Section>

      <Section title="8. Contact">
        <p>
          For any questions, objections, or rights requests:{" "}
          <a href={`mailto:${contactEmail}`} className="underline hover:text-[var(--color-text)] transition-colors">
            {contactEmail}
          </a>
        </p>
      </Section>

      <p className="mt-12 text-sm text-[var(--color-text-ghost)]">
        This policy is effective from 1 January 2025. The Photographer reserves the right to update it at any time.
      </p>
    </article>
  );
}
