## [2026-12-01] - Pruh s dárkovým poukazem je zpět pod hero (homepage zarovnaná s tmavou kartou, /sluzby pod nadpisem); tlačítko v navbaru zůstává
## [2026-12-01] - Dárkový poukaz: výrazný červený pruh nad navbarem na homepage a /sluzby (vidět bez scrollu, na mobilu zkrácený) a obrysové tlačítko Dárkový poukaz v navbaru na všech stránkách i v mobilním menu
## [2026-12-01] - Kontaktní formulář: hláška o odeslání je tmavý text s červenou linkou místo neonově zeleného boxu
## [2026-12-01] - Cookie lišta je vpravo dole (vlevo překrývala text); bugfinder (beruška) se na produkci nenačítá, zůstává jen na preview a lokálně
## [2026-12-01] - Cookie lišta je malá karta vlevo dole místo pruhu přes celou šířku, s kratším textem (Můžu použít cookies…? / Odmítnout / Povolit)
## [2026-12-01] - Cookie lišta (Přijmout vše / Jen nezbytné, změna volby odkazem Nastavení cookies v patičce) a Meta Pixel 2064439184270167, který se načte až po souhlasu: PageView na každé stránce, Lead po odeslání kontaktního formuláře, InitiateCheckout po objednání poukazu, Purchase s částkou na stránce zaplacené objednávky (jednou na objednávku); doplněné zásady ochrany osobních údajů; CSP povoluje connect.facebook.net a www.facebook.com
## [2026-11-30] - Poukaz: kupující vidí při vyplňování objednávky živý náhled poukazu (jméno, věnování, balíček) a na stránce objednávky (odkaz z e-mailu) může jméno, věnování i fotku měnit s náhledem, dokud poukaz není uplatněný; PDF i odkaz pro obdarovaného se překreslí samy. „Pro“ nad jménem je kurzívou místo verzálek
## [2026-11-30] - Vstup na web bez jazyka (/, /foceni-101…) vede vždy na češtinu; dřív posílal na angličtinu lidi s anglickým prohlížečem nebo s cookie z dřívější návštěvy /en
## [2026-11-30] - Focení 101: stránka má h1 s nadpisem (vizuálně skrytý, layout beze změny), kvůli indexaci v Googlu
## [2026-11-30] - Adresy bez jazyka (/foceni-101, /o-mne, /sluzby, /blog…) přesměrují na /cs/… místo 404 (Search Console hlásil Nenalezeno)
## [2026-11-29] - Kreativní portrét: počet fotek v balíčcích se vždy píše jako minimum („minimálně 7 upravených fotografií“ / „at least 7 edited photos“) na stránce portrétů, na /sluzby i na dárkových poukazech, ať je v adminu napsaný jakkoli; odhady a rozsahy (cca 60, 5–10) zůstávají beze změny
## [2026-11-28] - Stories admin: safe zone v náhledu jde přepnout na Story, Reels (nahoře nadpis, dole popisek a zvuk, vpravo ikony) nebo Reels reklama (doporučení Meta: 14 % nahoře, 35 % dole, 6 % po stranách); u feedu 4:5 je vypnutá
## [2026-11-28] - Stories (šablony C, D i P) ve vzhledu současného webu: nadpisy v Epilogue 800 (Syne bylo ve videu moc široké) s koncovou tečkou v červené #c93a2b (jako „Jiný pohled.“), wordmark v Syne jako hlavička webu, drobné texty v Epilogue místo DM Mono, červené linky a podtržení místo měděných, neutrální černá bez měděné záře a zrna; velikost nadpisu se počítá podle naměřených šířek písmen, aby nepřetekl
## [2026-11-28] - Stories: Uložit ukazuje Uloženo ✓ nebo chybu; naplánovanou story jde ve frontě vrátit do návrhů (fronta si od teď pamatuje návrh)
## [2026-11-27] - Poukaz: místo focení (Praha) v řádku balíčku, věnování v barvě hlavního textu místo šedé
## [2026-11-27] - Poukaz: na zadní straně kontakt (jméno, telefon, e-mail; telefon z VOUCHER_PHONE, jinak výchozí), kód s popiskem „Kód“, větší QR; přední strana „na portrétní focení“ místo „na fotografický zážitek“ a bez červené tečky; řádek balíčku s pomlčkou v rozsahu (90–120), bez teček na konci a s malým „min.“
## [2026-11-23] - Barvy webu: krémový papír všech světů (home, podstránky, business, eventy) i světlý text na tmavých pásech a patičce je jednotná kostěná #f0efeb; akcent homepage (tlačítko Domluvit focení, tečka v hero, uvozovky recenzí) #c93a2b místo oranžové #c4574a; poukaz: kostěná karta, akcent základního balíčku a e-mailu #c93a2b
## [2026-11-21] - Kreativní portrét: ceník ve 3 sloupcích, zvýrazněný balíček („♥ Doporučuji“, měděný akcent, ve výchozím stavu Deluxe, v adminu zaškrtávátko Zvýraznit), čistě číselné ceny se formátují („2 000 Kč“); poukazy nabízí všechny balíčky portrétu, stránka poukazů se obnoví hned po uložení Textů; stabilní ID poukazových balíčků
## [2026-11-21] - Dárkové poukazy se prodávají přesně na balíčky kreativního portrétu (ceny, délka a obsah se berou z adminu Texty → Služby → Portréty); na poukazu je délka focení a počet fotek
## [2026-11-21] - Cron dárkových poukazů bez GitHub secrets: workflow se ověřuje krátkodobým GitHub OIDC tokenem (jen tento repozitář a větev main), CRON_SECRET funguje dál pro ruční volání
## [2026-11-20] - Dárkové poukazy: faktury místo vlastního dokladu se vystavují ve Fakturáčku přes jeho API (zaplacená faktura, idempotentně podle objednávky) a chodí kupujícímu s poukazem; při výpadku Fakturáčku odejde poukaz hned a faktura dorazí samostatně. Zrušené posílání poukazu obdarovanému k datu. Chybové hlášky ve formuláři zmizí při opravě pole.
## [2026-11-20] - Dárkové poukazy: prodejní stránka /darkovy-poukaz (balíčky, věnování, odeslání obdarovanému k datu), QR platba s variabilním symbolem, automatické párování plateb přes Fio API (GitHub Actions každých 10 min), PDF poukaz A5 (vánoční varianta) + doklad o zaplacení e-mailem přes Resend, ověření kódu na /poukaz s předvyplněným kontaktním formulářem, admin Poukazy (stav, ruční zaplacení, uplatnění, storno, nastavení balíčků); VOP sekce 10 a GDPR doplněné
## [2026-11-06] - Blog skripty na Windows: .env.local s CRLF konci řádků se načte, post-article čte článek ze stdin (dřív ENOENT na /dev/stdin)
## [2026-11-05] - Sloučené duplicity: OG obrázky Focení 101 a Light Testeru sdílí rám (lib/og-tool-card.tsx), šablony stories C/D sdílí hlavičku a logo, blog skripty sdílí načtení env, zápis do KV a generování coveru (shared.ts), klientské API galerie hlídá přístup jednou funkcí requireGalleryAccess; opravená cesta npm run post-article
## [2026-11-05] - Pryč kód, který používaly jen testy: PortfolioFilter, PhotoGrid, Lightbox (od smazání Portfolia #88 nikde na webu), vlastnost badge v ServiceCards, getAlt a závislost framer-motion
## [2026-11-05] - Audit testů: pryč duplikáty (login/rate-limit, upload request, časování „Uloženo“ ve 4 komponentách → jeden test useSaveStatus) a testy detailů (CSS hodnoty, Tailwind třídy, zadrátované výchozí ID a texty, zrcadla konstant, testy mrtvých PortfolioFilter/Lightbox/badge); 637 → 566 testů, 105 → 100 souborů
## [2026-11-05] - Úklid mrtvého kódu: pryč nepoužívané PROFILE_TRANSFORM, HEADSHOT_IDS/AT_WORK_IDS, redirect/useRouter z i18n navigace, proměnná capturesPerSlide a devDependency @types/bcryptjs (bcryptjs 3 má vlastní typy)
## [2026-11-05] - Eventy hero: plynulejší přepínání půlek; místo flex-grow se animuje jen posun (translate), takže se při každém snímku nepřepočítává layout a nepřekreslují fotky
## [2026-11-05] - Eventy hero: rámeček s nadpisem poloprůsvitný s rozmazáním, fotky pod ním prosvítají
## [2026-11-04] - Eventy hero: štítek ztlumené půlky pulzuje se šipkou jako nápověda k najetí myší, dá se i kliknout (dotyk, klávesnice); zmizí po první návštěvě druhé půlky
## [2026-11-04] - Eventy a svatby: pod hero dvě kapitoly Konference / Svatby (sticky lišta, text, co fotím, ceník, galerie); nový konferenční ceník (sluzby.conferences: 4 500 / 6 000 / 12 000 Kč), texty hero i kapitol editovatelné v adminu, galerie konferencí a svateb s libovolným počtem fotek; pryč nepoužívaná pole Atmosféra a odkaz na larpy
## [2026-11-04] - Eventy a svatby: nový hero jako diptych konference / svatby, slovo v nadpisu se přepíná podle půlky pod myší (nebo samo každé 4 s), nový slot v adminu Eventy — hero svatby
## [2026-11-04] - Eventy a svatby znovu viditelné: odkaz v navigaci a v hero na homepage (03), pryč štítek Připravujeme na stránce eventů i v kartě na /sluzby
## [2026-11-03] - Stránka Brandové focení skrytá: 301 na homepage, pryč z odkazů na službách, sitemapy, llms.txt a revalidace (kód stránky a sloty v adminu zůstávají)
## [2026-11-03] - Brandové focení: hero fotka a vybraná práce nastavitelné v adminu (nové sloty Brandové focení, náhled v adminu); sekce Moje práce už neukazuje automaticky portréty z Cloudinary, bez výběru se skryje
## [2026-11-03] - Admin: slot Homepage hero nahrazen seznamem Homepage pás (libovolný počet fotek, řazení); pás už nebere fotky ze stories; staré hero se při načtení převede do pásu
## [2026-11-03] - Smazané stránky O mně a Portfolio (odkazy z navigace, patičky, sitemapy a služeb pryč, 301 na homepage); kontrast tlačítka Domluvit focení v navigaci na stránce portrétů
## [2026-11-03] - Homepage hero: tlačítko Domluvit focení pod nadpisem, popis a služby v pruhu na spodku, pás se při najetí už nezastavuje
## [2026-11-03] - Homepage hero: místo stopy fotek za kurzorem pomalu plynoucí pás portrétů (čisté CSS, černobílý, barva po najetí), nadpis vlevo přes pás
## [2026-11-03] - Hero stopa fotek: bez mix-blend-mode (zahazoval ~12 % snímků), fotka se znovu použije až po úplném zmizení (dřív poskakovala), levnější měření pohybu myši
## [2026-11-03] - Homepage hero: obří nadpis s fotkami za kurzorem (na dotyku automaticky a po klepnutí), místo jedné velké fotky; sekce tvorby beze změny
## [2026-11-03] - Homepage: hero B (fotka pod nadpisem přes celou šířku), CTA „Domluvit focení" v hero, nav a za galerií tvorby
## [2026-10-30] - Zásady zpracování osobních údajů: doplněn zdroj návštěvy (sessionStorage, příloha ke zprávě) a událost lead ve Vercel Analytics, cs i en; doplněno IČO
## [2026-10-30] - Pose pack: osm samostatných business póz (business-06 až business-13)
## [2026-10-30] - Oprava buildu: do commitu chyběl soubor ToolShell.tsx
## [2026-10-30] - Nástroje (Focení 101, Light Tester) a fallbacky (404, chyba, načítání) v editorial shellu; smazán starý Nav, odsazení pt-16/margin-top a body:has hacky; tokeny přes [data-world]; footer samostatný tmavý pruh
## [2026-10-30] - Brandové focení přepsáno do editorialu (EditorialSubpage); Admin › Návrhy zamčené; test hlídá, že každá stránka má jednu navigaci
## [2026-10-29] - Nav: odstraněny mrtvé větve, NavItem a LocaleLink
## [2026-10-29] - Admin editory: stav ukládání (idle/saving/ok/error a návrat do idle) drží sdílený hook useSaveStatus; přidány charakterizační testy ThemeEditor, ContactEmailForm, BlogEditor, ProfilePhotoUploader
## [2026-10-29] - DraftCard rozdělen na useStoryExport (render, MP4, schválení), StoryTemplate (jedna šablona C/D) a DraftPhotoList; přidán charakterizační test
## [2026-10-27] - odstraněn příznak SHOW_UNUSED_SECTIONS a skrytý editor příplatků
## [2026-10-27] - Výběr póz klientem: v adminu (/admin/pozy) vytvořím odkaz s podmnožinou póz pro klienta (neuhádnutelný slug, noindex), klient na /pozy/<slug> označí, co se mu líbí, přidá poznámku a pošle; výběr i poznámku vidím v adminu, jde poslat opakovaně
## [2026-10-27] - Pose pack: 10 kreativních portrétních póz (portret-07 až portret-16) přes ChatGPT, exportované do public/poses
## [2026-10-26] - Stránka /pozy: katalog póz pro klienty s filtrem typu focení a záběru, jedna velká póza s přepínáním šipkami, klávesnicí nebo swipem (scroll-snap) a pásem náhledů, filtr se drží v URL (?stitek=…&zaber=…) pro předfiltrovaný odkaz; skrytá (noindex, mimo menu a sitemapu); obrázky zmenšené do public/poses přes tools/pose-pack/export-web.mjs
## [2026-10-26] - Pose pack: všech 22 póz hotových, postup pro ChatGPT ve skillu pose-pack, galerie bere i PNG
## [2026-10-26] - Pose pack: návrhy póz pro klienty generované přes Gemini v Chromu (skill pose-pack, světlý brandový styl, štítky typu focení, HTML galerie s filtrem v output/poses, obrázky mimo git)
## [2026-10-23] - Měření poptávek: web si na první stránce návštěvy zapamatuje zdroj (UTM, gclid/fbclid, jinak referrer; jen sessionStorage, bez cookie) a přiloží ho k e-mailu z formuláře (source, medium, campaign, landing_page, page, package); úspěšné odeslání se ve Vercel Analytics měří jako událost „lead“ se službou, stránkou a zdrojem
## [2026-10-20] - Admin API: revalidace cs/en cest přes jeden helper lib/revalidate.ts (content, images, blog); množina cest beze změny
## [2026-10-20] - Kontaktní formulář: výběr „O co máte zájem“ (portrét, firemní portréty, svatba, event/larp, jiné) předvyplní upravitelnou osnovu zprávy; ručně upravený text se při změně volby nepřepíše; tlačítko balíčku v ceníku službu rovnou předvybere (?topic=)
## [2026-10-20] - Admin › Galerie: u každé galerie je vidět, kdy ji klient poprvé (a naposledy) otevřel, nebo že ji zatím neotevřel
## [2026-10-20] - Admin GalerieDetail rozdělen na GalleryActions, ClientSelectionPanel a AllPhotosGrid, společná async akce v useAdminAction; chování beze změny
## [2026-10-20] - Portrétní stránka: galerie v řadách 2 + 3 na výšku místo široké fotky přes celou stránku, v adminu jde fotky do galerie přidávat a odebírat (max 12); portrétní stránka a portfolio (mřížka i lightbox) v q_auto:best; upload přeukládá jen fotky nad 10 MB (limit Cloudinary free), ostatní jdou v originále
## [2026-10-20] - Reference jdou uložit bez citace (jen fotka a jméno), admin je už tiše nezahazuje; business headshoty z adminu se tak ukážou na /firemni-portrety
## [2026-10-19] - Nový favicon: hledáček s vínovým bodem místo „G.“, přibyla ikona pro plochu iPhonu (apple-icon)
## [2026-10-19] - Stories: cron drží max 12 draftů a markPhotosUsed maže záznamy starší 8 týdnů, KV už neroste donekonečna
## [2026-10-19] - Klientská galerie: doručená galerie jde stáhnout celá jedním ZIPem (odkaz „Stáhnout vše (ZIP)“ v hlavičce)
## [2026-10-19] - Oprava buildu: výběr referencí (reviewedWork) mimo klientský WorkGrid a velikosti obrázků jako pole místo funkce, prerender /firemni-portrety padal
## [2026-10-19] - Admin › Fotky: pořadí referencí jde měnit přetažením řádku nebo šipkami přímo ve sbaleném seznamu
## [2026-10-19] - Reference s fotkou jdou rozkliknout: celá fotka bez ořezu vedle citace na tmavé kartě stránky, listování šipkami, klávesami i swipem, zavření ×, Esc nebo klikem vedle
## [2026-10-19] - Oprava buildu: seznam zamčených sekcí adminu mimo klientskou komponentu (prerender /admin/tema padal)
## [2026-10-19] - Admin odpovídá webu: reference (fotka, jméno, citace CS/EN) se upravují ve Fotkách u své stránky (Homepage › Vybrané příběhy, Business › Headshoty) a ukládají do obou jazyků; z Fotek pryč sloty, které web nevykresluje (příběhy, headshoty, Focení 101, plánovač; data v KV zůstávají); z Textů pryč Reference; Téma zatím zamčené
## [2026-10-19] - Admin: pryč sekce „Light planner karta“, web ji nevykresluje (data v KV zůstávají)
## [2026-10-19] - Admin: texty i fotky ve stromu Stránka → Sekce, uprostřed jen vybraná sekce, vpravo náhled; hledání v textech, tečka u neuložených změn, uložení obou jazyků jedním tlačítkem; klik do náhledu otevře pole nebo slot; FAQ, kroky, balíčky a reference sbalené; fotky rozdělené na „Na webu“ a „Knihovnu“ s filtrem kategorií; navigace ve skupinách Web / Klienti / Publikace, /admin otevře texty
## [2026-10-19] - Favicon podle homepage: krémové G v Syne s oxblood tečkou na tmavé kartě (#232120) místo staré vínové palety
## [2026-10-19] - Business portréty: vzhled podle homepage v lahvově zelené (tmavá hero karta s navigací, serif nadpisy, fotky v paspartě, velká čísla kroků, doporučený balíček na tmavé kartě), headshoty s referencí na hover, bez placeholderů a sekce „K čemu je využijete“, e-mail a telefon (zobrazí se až po kliknutí, v HTML není) vedle formuláře; reference v adminu znovu viditelné s volbou homepage/business
## [2026-10-19] - Navigace: odkaz „Domů“ jako první položka na všech editorial stránkách (desktop i mobil)
## [2026-10-19] - Homepage: text v hero lícuje s obsahem sekcí; druhý řádek hlavního nadpisu jde v adminu posunout (desktop i mobil, v em), výchozí posun srovná nožičku n nad dřík h
## [2026-10-19] - Homepage: bordo sjednoceno do teplého oxbloodu (#8f2b24 na krému, #c4574a na tmavé); eventy pryč z navigace a hero; patička editorial stránek v Epilogue
## [2026-10-19] - Homepage: krémová stránka s tmavými paspartami, navigace v hero kartě, galerie fotek klientů s recenzí na hover, sekce „Jak to u mě probíhá“, bez nástrojů a palety z fotky; fotky v jednom kódování a galerie v q_auto:best; navigace verzálkami na všech stránkách
## [2026-10-18] - ROADMAP.md: vize, uživatelé, směry na 1–3 měsíce (víc poptávek) a co nedělat
## [2026-10-16] - Smazání klientské galerie maže i fotky v Cloudinary (client-galleries/<slug>/); při chybě 502 a KV zůstane
## [2026-10-16] - Sync galerie z Lightroomu odebere ze výběru klienta fotky, které v albu už nejsou; POST výběru ignoruje duplicitní id
## [2026-10-15] - Sdílený helper signedUploadRequest pro podepsaný upload do Cloudinary (DraftCard, PhotoUploadSection)
## [2026-10-15] - Admin: po vytvoření galerie hotová zpráva pro klienta (odkaz, heslo, platnost, limit výběru) s tlačítkem Kopírovat zprávu
## [2026-10-15] - isPreviewPage už nepropouští zděděné klíče (toString, constructor, __proto__), /nahled/toString vrací 404
## [2026-10-13] - Blog: pod článkem sekce „Další články“ (pickRelatedPosts, až 3 nejnovější)
## [2026-10-13] - Smazány mrtvé komponenty homepage po editorial redesignu
## [2026-10-13] - sdílený requireAdmin/readJson pro admin API
## [2026-10-13] - Light Tester: LightTesterApp rozdělen na FeedbackModal, SupportToast, share-state a saved-setups, přidán test kodeku
## [2026-10-12] - README: screenshot aplikace
## [2026-10-12] - Docs: modules/gallery/MODULE.md odpovídá skutečným routám, cookie a struktuře
## [2026-10-12] - Stories cron: neschválených AI textů se drží max 10 (mergeAiTexts), schválené a manuální zůstávají
## [2026-10-12] - Mobil: „Vybrané příběhy“ jako swipe carousel (CSS scroll-snap), barva fotky naskočí při swipu
## [2026-10-12] - Mobil: display nadpisy v Syne 700 a velké (hero 25vw, homepage H2 15vw, servisní stránky 12.5vw) místo zmenšeného 800
## [2026-10-12] - Focení 101: měřidlo expozice animuje transform (scaleX) místo width
## [2026-10-12] - Editorial CTA odkazy (Více o mně, Vyzkoušet, Domluvit portrét, Poptat termín) jako tlačítka ve stylu business; inline odkaz podtržený; prázdný odkaz na larpy se nerenderuje
## [2026-10-12] - Homepage: odstraněna akcentní tečka za hero nadpisem (se Syne padala na samostatný řádek)
## [2026-10-12] - Typografie: Syne + Epilogue místo Bodoni Moda + Manrope; homepage nadpisy přes fotky s inverzí, černobílé fotky se zbarví na hover (desktop) / při scrollu (mobil); mobilní velikosti nadpisů bez horizontálního scrollu
## [2026-10-12] - Admin: nahrávání fotek a skrytý hero triptych vyčleněny z AdminDashboard (PhotoUploadSection, HeroTriptychEditor); chyby mazání/★ se zobrazují v sekci fotek
## [2026-10-12] - ContentEditor: ServiceSection, ContactEmailForm, ProfilePhotoUploader
## [2026-10-12] - Sdílený HMAC helper hmac-token.ts pro admin a galerijní tokeny, hasGallerySession
## [2026-10-12] - Galerie: GalleryClient rozdělen na useGallerySelection, ClientLightbox, PasswordGate, HeartIcon, SaveSelectionButton (beze změny chování)
## [2026-10-12] - Limit počtu vybraných fotek v klientské galerii (admin pole, validace v API, UI klienta)
## [2026-10-12] - Klientská galerie: poznámka pro fotografa k výběru (uložení, předvyplnění, zobrazení v adminu)
## [2026-10-12] - Galerie: chyba načtení fotek se zobrazí místo věčného „Načítám…“, hláška při 429 u hesla
## [2026-10-11] - README: popis projektu, stack a spuštění (EN + CZ)
## [2026-10-11] - Eventy a svatby: štítek „Připravujeme / Coming soon“ na stránce i v /sluzby
## [2026-10-11] - Sync galerie: při selhání uploadu ponechá původní záznam fotky
## [2026-10-11] - Galerie: chybová hláška při uložení výběru, Uloženo jen pro aktuální výběr, oprava skloňování
## [2026-10-11] - Admin: stav výběru klienta a štítek blížící se expirace v seznamu galerií
## [2026-10-11] - Klientská galerie: přepínač Vše / Vybrané
## [2026-10-11] - Admin: kopírování/stažení názvů souborů z výběru klienta

## [2026-10-11] - Admin login používá sdílený lib/rate-limit.ts místo vlastní kopie
## [2026-10-10] - Blog: změna slugu maže starý index, kolize slugu vrací 409, validace JSON a publishedAt
## [2026-10-10] - testy middleware pro /admin a /api/admin

## [2026-10-09] - testy pro app/sitemap.ts
## [2026-10-09] - Rate limit na přihlášení do klientské galerie

- Přihlášení do galerie omezeno na 5 pokusů za 15 min na slug a IP (429 po překročení), stejně jako u nabídek.
## [2026-10-08] - fix: neznámá kategorie fotky už neshodí galerii

- Neznámá kategorie z Cloudinary contextu se převede na "portréty"; upload routy vrací 400 pro nepovolenou kategorii.

## [2026-10-02] - Paleta homepage z úvodní fotky

- Papír, inkoust a akcent homepage (včetně footeru, horní linky a grainu) se počítají z barev hero fotky přes Cloudinary `colors`; z fotky se bere jen odstín, jas je pevný kvůli kontrastu. Bez Cloudinary zůstává výchozí paleta.

## [2026-10-02] - Fotky bez dvojité komprese

- `next/image` používá Cloudinary loader: zmenšení i kódování dělá jednou Cloudinary (`q_auto:good`), Next optimizer už fotky znovu nekomprimuje (dřív WebP q75 přes už komprimovaný výstup).

## [2026-10-02] - Vínová paleta homepage, oprava testů hero komponenty

- Homepage používá kostěnou paletu s inkoustovým textem a vínovým akcentem místo rezavé; podstránky (služby, blog, o mně, právní) si nechávají původní paletu.
- Testy staré hero komponenty sdílejí stabilní mock `IntersectionObserver` a znovu procházejí jako celá sada.

## [2026-10-02] - Admin: živý náhled stránek a vizuální ořez fotek

- Fotky i Obsah mají vedle editoru živý náhled stránky (Homepage, Portréty, Business, Eventy; desktop/mobil; CS/EN) s neuloženými změnami. Klik na slot / pole přepne náhled na danou stránku a odscrolluje k místu.
- Ořez fotek: klik nebo tažení bodu zájmu na fotce, zvlášť desktop a mobil (místo psaní procent).
- Nová route `/[locale]/nahled/[page]` jen pro přihlášeného admina, `noindex`; vkládání do iframu povoleno jen z vlastní domény.

## [2026-10-02] - Odstraněna sekce „Firma v akci“ z firemních portrétů

- Sekce zmizela ze stránky i z adminu (texty a fotky). Data v KV zůstávají.

## [2026-10-02] - Editorial stránky max. 1440 px, typografie firemních portrétů

- Všechny editorial stránky mají obsah omezený na 1440 px (pozadí a navbar dál přes celou šířku), velikosti ve `vw` převedeny na `cqi`, aby se zastavily na šířce sloupce.
- Firemní portréty: jednotná typografická škála (h2 / h3 / text), mezery pod nadpisy, ceník s tlačítky, FAQ a kontakt ve dvou sloupcích.
- Portréty a eventy: mezery pod nadpisy, odlišené h3 v ceníku, tlumené doprovodné texty, kontakt na eventech ve dvou sloupcích, široký placeholder fotky vyplní svůj rámeček.

## [2026-10-01] - unit testy pro lib/kv.ts (getKv)

## [2026-10-01] - Editovatelné texty stránek v adminu

- Admin → Obsah umí upravit texty homepage, kreativního portrétu, brandového focení, firemních portrétů, eventů, služeb a O mně (CS/EN), včetně FAQ, kroků a seznamů. Výchozí hodnoty jsou původní texty z kódu.
- Skryty sekce, které web už nevykresluje: reference, nadpis Light Testeru, příplatky firemních portrétů a hero triptych. Data v KV zůstávají.
- Sekce „Hero“ přejmenována na „Patička“ a opraven popisek hvězdičky u fotek (slouží pro návrhy stories).

## [2026-09-29] - Editorialové podstránky

- Přidán společný světlý obal a navigace pro služby, portfolio, profil, blog a právní stránky; mobilní navigace a patička mají větší dotykové cíle.
- Rozcestník služeb, FAQ, kontaktní formulář a profil fotografa používají nový editorialový layout; profil zůstává funkční i bez fotografie z administrace.
- Odstraněn prázdný horní pruh vzniklý rezervou staré navigace na všech redesignových stránkách.
- Portfolio, výpis blogu a detail článku používají světlý editorialový layout; filtr galerie má motivové barvy a chybové/prázdné stavy vlastní čitelné řešení.
- VOP a zásady ochrany osobních údajů mají společnou dokumentovou sazbu s výrazným titulkem a přehlednými sekcemi na desktopu i mobilu.
- Jazykový přepínač zachovává aktuální podstránku i detail článku a je dostupný také v mobilním menu.
- Mobilní menu používá nativní dialog s obsluhou Escape a focusu; stavové zprávy formuláře mají na světlém pozadí přístupný kontrast.
- Provedena kontrola všech redesignovaných podstránek v CS/EN na desktopu i mobilu; podrobnosti jsou v `docs/redesign-verification.md`.

## [2026-09-29] - Oprava kontaktních formulářů redesignu

- Formuláře na editorialových stránkách přebírají barvy konkrétního motivu, mají čitelné popisky, placeholdery a viditelný fokus.
- Síťová chyba při odeslání už nenechá formulář trvale ve stavu odesílání.

## [2026-09-28] - Návrh editorialového redesignu

- Schválen návrh nové homepage a tří samostatných vizuálních světů pro kreativní portrét, business a eventy se svatbami.
- Stanovena nová adresa `/sluzby/eventy-a-svatby`, administrační obrazové sloty a zpětně kompatibilní práce s placeholdery.
- Datový model webu obsahuje zpětně kompatibilní editorialové obrazové sloty, jejich lokalizované popisy, ohniska ořezu a editovatelný titulek eventové stránky.
- Admin API striktně validuje nové obrazové sloty a po uložení obnovuje všechny dotčené lokalizované stránky.
- Přidána společná přístupná navigace, obrazová komponenta s ohniskem ořezu a izolované motivy/fonty pro editorialové stránky.
- Homepage nahrazuje starý animovaný triptych světlou editorialovou kompozicí se službami, autorskou tvorbou, fotografem, foto nástroji a kontaktem.
- Kreativní portrét na stávající URL používá tmavou výstavní kompozici, spravované fotografie, zachovaný ceník a odkaz na Focení 101.
- Business portréty používají světlý přesný grid, administrační obrazové sloty a zachovávají stávající ceník, podmínky, FAQ a poptávku.
- Nová reportážní stránka eventů a svateb má samostatnou adresu, spravované obrazové sloty, ceník, poptávku, interní odkazy a zápis v sitemapě.
- Administrace umožňuje u všech redesignových slotů vybrat fotku, upravit lokalizované popisy a ohnisko ořezu; zvlášť lze měnit titul eventové stránky.
- Doplněny skutečné náhledy Focení 101 a Light Planneru, změna pořadí/vyprázdnění administračních slotů a responzivní ověření pěti šířek.
- Ověření: `docs/redesign-verification.md`.
- Specifikace: `docs/superpowers/specs/2026-09-28-editorial-redesign-design.md`.
- Implementační plán: `docs/superpowers/plans/2026-09-28-editorial-redesign.md`.

## [2026-09-28] - Portfolio Butler

- `docs/superpowers/specs/2026-09-28-portfolio-butler-design.md`: návrh skillu `/portfolio` (Drive → návrh fotek → Cloudinary, max 2 fotky na shoot).
- `docs/superpowers/plans/2026-09-28-portfolio-butler.md`: implementační plán (5 tasků; starší fotky se nepřiřazují, přenahrají se).
- `scripts/portfolio/core.ts`: čisté funkce (shoot z cesty, řazení shootů, limit 2 na shoot, status report).
- `npm run portfolio -- status`: přehled shootů na Drive vs. fotky na webu, porušení limitu, fotky bez shootu.
- `previews`: náhledy 800 px z celého shootu (včetně podsložek) + map.json.
- `upload`: zmenšení na 3000 px, upload do portfolio s context shoot/category/alt, odmítne 3. fotku ze shootu.
- Skill `/portfolio` (`.claude/skills/portfolio-butler`): konverzační flow status → návrh → upload.
- Review opravy: `previews` maže jen vlastní náhledy, limit na shoot počítá přes Admin API (search má zpoždění), shoot z cesty se mapuje na kanonický název z disku.

## [2026-09-24] - SEO a GEO: dostupný obsah a stránky služeb

- Izolované načítání URL parametrů: formulář a filtr již neblokují serverové HTML stránky.
- Ceníky jsou v počátečním HTML a rozbalují se i bez JavaScriptu; zachován odkaz na firemní portréty.
- České a anglické stránky portrétního a brandového focení, metadata, strukturovaná data, interní odkazy a sitemap.
- Viditelné autorství článků a odkaz na fotografa; rozšířen přehled llms.txt.

## [2026-09-23] - Smlouva o dílo a licenční smlouva pro firemní portréty

- `docs/smlouva-business-portrety.md`: smlouva o dílo + licence (Základní/Rozšířená), GDPR, portfolio jen se souhlasem klienta, soud v Praze. FAQ na `/firemni-portrety` z ní vychází.

## [2026-09-23] - Landing page firemních portrétů + ceník v adminu

- Nová stránka `/[locale]/firemni-portrety`: hero, využití, headshoty, Firma v akci, 4 kroky, ceník s příplatky, FAQ (JSON-LD), formulář, sticky CTA. Fotky zatím šrafované placeholdery (`modules/business-portraits/copy.ts`).
- Ceník firemních portrétů editovatelný v adminu (`sluzby.business`: balíčky, příplatky, poznámka). Starší KV data bez `business` doplní defaulty.
- `/sluzby` má třetí kartu s odkazem na novou stránku, stránka je v sitemapě.

## [2026-09-17] - Úvodní triptych bez nástupního fade

- První fotografie ve všech třech panelech se zobrazují bez fade; pomalý zoom a prolínání dalších fotografií zůstávají.
- Regresní test pokrývá první zobrazení, výměnu i návrat na první fotografii.

## [2026-09-17] - perf(homepage): ISR + EU region, poloviční hero payload, lehčí fonty

Naměřeno na produkci před zásahem: TTFB 350–470 ms (cold 2,3 s),
`x-vercel-cache: MISS`, render v `iad1` (Washington), 6 eager hero fotek
(288 kB), 8 woff2 (146 kB), žádný preconnect na Cloudinary.

- **ISR**: `revalidate = 3600` na homepage + `generateStaticParams` a
  `setRequestLocale` v `[locale]/layout.tsx`. Stránka je statická → 0 KV čtení
  na request (dřív 5, z toho `getContent` 2×). Zestatičtěl i portfolio, blog,
  light-tester, foceni-101, privacy a vop pro obě locale. Invalidaci už řeší
  `/api/admin/revalidate` + `revalidatePath` v content route.
- **Region**: `regions: ["fra1"]` do `vercel.json` (crons zůstávají beze změny)
  — konec skoku Frankfurt → Washington → Frankfurt na každý request.
- **Hero**: `TriptychPanel` renderoval `images[prev]` i `images[cur]`; při
  `cur=0` byl `prev` poslední fotka panelu → 6 eager fotek místo 3. `prev` je
  nově `null` do prvního crossfade, panely 2–3 `loading="lazy"`.
- **Fonty**: DM Mono ze 3 řezů × 2 stylů na jeden (400 normal — italic ani
  300/500 se nikde nepoužívaly), DM Sans bez `opsz` axis. 8 souborů → 2.
- **preconnect** na `res.cloudinary.com`, bez `crossorigin` (`<img>` jede
  non-CORS, s atributem by se otevřelo spojení, které se nepoužije).

## [2026-05-31] - fix(nav): Nav.tsx vrací null na homepage — HeroSection má vlastní navbar

## [2026-05-31] - fix(hero): nav linky skupinově pod CTAs, vždy těsně za buttons

- CTAs + nav linky zabaleny do společného flex-col bloku — nav se neodsouvá dolů za H1
- Odstraněn zbytečný mt-4 wrapper

## [2026-05-31] - fix(hero+nav): nav linky blíž CTAs, nav bez border při scrollu

- HeroSection: `mt-9` → `mt-4` na nav linkách pod CTAs
- Nav: odstraněn `border` ze scrolled stavu (frosted glass pill)

## [2026-05-29] - fix(hero): opravit typ heroPhotos pro triptych

- `[string[][]]` → `[HeroPhoto, HeroPhoto, HeroPhoto]` s kategoriemi dle panelu
- stará normalizace vracela prázdná pole → hero neměl žádné fotky
- exportován typ `HeroPhoto` z HeroSection

## [2026-05-29] - fix(nav): frosted glass efekt až po scrollu

- nav nahoře průhledný bez pozadí a blur
- backdrop-blur-xl + background + shadow až po scrollu (>40px)

## [2026-05-08] - fix(homepage): třetí panel hero triptych přejmenován na Larpy/Larps

## [2026-05-08] - fix(homepage): skrýt JG placeholder když není profilová fotka

## [2026-05-08] - feat(admin): file picker pro profilovou fotku

- upload route přijímá volitelný `folder` param (default `"portfolio"`)
- ContentEditor: textové pole nahrazeno file pickerem s náhledem + auto-save po uploadu
- foto se nahrává do složky `site/` na Cloudinary

## [2026-05-08] - refactor(admin): odstranit reliktní hero banner pole

- SiteImages.hero odstraněn z typu, defaults, admin formu, API route i page.tsx catch
- hero triptych zůstává, single-banner pole nikdy nebylo používáno na frontendu

## [2026-05-08] - perf: loading optimalizace hero + fonty

- hero `<img>` tagy: `loading="eager"`, první panel `fetchPriority="high"`
- DM Sans + DM Mono: přidáno `display: "swap"`
- přejmenování "Jakub Guth" → "Tomáš Guth Jarkovský" v hero banneru

## [2026-05-08] - feat(homepage): odstranit sekci Vybraná práce

- SelectedWork carousel odebrán z homepage
- odstraněn import + getGalleryPhotos fetch (portfolioPhotos nepoužito)

## [2026-05-08] - fix(admin): normalizace heroTriptych v admin/fotky

- stejný backward compat fix jako na public page — staré KV [string,string,string] → [string[],string[],string[]]
- opravuje client-side exception při výběru fotek do hero slotů

## [2026-05-08] - fix(hero): backward compat pro staré heroTriptych KV data

- normalizace v page.tsx: starý formát [string,string,string] → [string[],string[],string[]]
- zabraňuje runtime crash když KV obsahuje data v původním formátu

## [2026-05-08] - fix(hero): funkční anchor linky a přepínač jazyků

- anchor linky v hero lište renderovány jako plain <a>, ne Link (locale prefix problém)
- CS/EN přepínač — byl span, teď klikatelné Link s locale prop, aktivní locale zvýrazněn

## [2026-05-08] - feat(hero+admin): multi-foto triptych sloty

- každý ze 3 hero panelů má vlastní pole obrázků (bylo fixní 1)
- admin: klik fotky toggleuje ji do/z aktivního slotu, strip miniatur per slot s × tlačítkem
- badge na fotkách v gridu ukazuje "P1 P2" místo jediného slotu
- SiteImages.heroTriptych: [string, string, string] → [string[], string[], string[]]
- HeroSection.photos prop zjednodušen, buildSrcs odstraněna

## [2026-05-08] - fix(hero): opravit nav linky a CTA buttony

- navLinks v hero sekci — span → Link s reálnými href (#o-mne, #sluzby, #kontakt, /portfolio)
- CTA buttony — prohozené labely opraveny (Chci fotky → kontakt, Portfolio → /portfolio)

## [2026-05-07] - feat(admin): hero triptych picker v adminu

- SiteImages rozšířen o heroTriptych?: [string, string, string]
- images API route: validace + merge heroTriptych při POST
- AdminDashboard: picker sekce — 3 sloty, klik slot → klik fotku → přiřazení, badge P1/P2/P3 na fotce, Uložit button
- fotky/page.tsx: fetchuje getImages() a předává heroTriptych do AdminDashboard
- page.tsx: hero čte images.heroTriptych z KV místo prvních 3 portfolio fotek

## [2026-05-07] - feat(hero): nový HeroSection — triptych, scroll-driven navbar, Kenburns

- HeroSection.tsx: kompletně nahrazen — triptych s fade, vlastní glass navbar, Grain overlay
- Nav.tsx: return null na homepage (HeroSection má vlastní nav)
- page.tsx: -mt-16 na main, předán locale + heroPhotos (první 3 z portfolia)
- visual-components.test.tsx: přidán locale prop, framer-motion mock rozšířen o useScroll/useMotionValueEvent

## [2026-05-04] - feat(admin+homepage): odebrat larp z ContentData, adminu a grid rozšířit na 2 sloupce

- content.ts: odebrán larp ze ServiceContent, defaults, normalizeContent
- ContentEditor.tsx: odstraněna sekce Larpy + larp z emptyContent
- content/route.ts: odstraněna larp validace
- ServiceCards.tsx: grid dynamicky 2 nebo 3 sloupce dle počtu karet

## [2026-05-04] - test: opravit testy po odebrání kategorie larpy

## [2026-05-04] - feat(homepage): odebrat sekci Larpy ze služeb a kategorie z portfolio filtru

- app/[locale]/page.tsx: odstraněn larp ServiceItem (003)
- lib/cloudinary-utils.ts: "larpy" odebráno z CATEGORIES (filtr skryt; existující foto stále viditelná pod "Vše")

## [2026-05-04] - fix(hero): prohodit CTA buttony — primární na kontakt, sekundární na portfolio

## [2026-05-04] - refactor(ui): nahradit ambient glows za brass top linku + tinted grain

- AmbientGlow.tsx: vrací null, odstraněny 3 blur divs
- globals.css: smazány .ambient-glow-root/.ag-* + @keyframes ag-breathe
- body::before: 2px brass gradient linka nahoře (z-index 10000)
- body: statický brass warm gradient 5% accent, 220px výška
- body::after: brass grain přes background-blend-mode: color (#C8A96E / #6B3A1F light)

## [2026-05-04] - feat(typography): přechod z Geist na DM Sans + DM Mono

- layout.tsx: DM_Sans (s opsz osou) + DM_Mono přes next/font/google
- globals.css: @theme inline + --font-sans/--font-mono tokeny v :root

## [2026-04-05] - fix(ui): ambient glows bez viditelných kruhů

- blur 140px + gradient s peakem na 30% místo ostrého středu

## [2026-04-05] - fix(o-mne): odebrat WordReveal animaci, přejmenovat CTA na "Portfolio"

- Bio v sekci "O mně" zobrazeno staticky místo postupného odhalování slov
- cs.json: CTA "Moje tvorba" → "Portfolio"

## [2026-04-03] - feat(ui): ambient glows scrollují se stránkou, cursor glow odstraněn

- Ambient glows přesunuty z fixed na absolute — scrollují se stránkou
- Mouse pozice převedena do document coordinates (clientY + scrollY)
- Cursor-following glow odstraněn
- Počet ambient glow bodů navýšen na 8

## [2026-04-03] - feat(ui): mouse-reactive a ambient glows na homepage

- Přidána komponenta MouseGlow — cursor-following glow (2 vrstvy, spring animace)
- 5 ambient glow bodů reagujících na myš útěkem, návrat na domovskou pozici
- Barva glow odvozena z `--color-accent` (nastavitelné přes admin theme editor)
- prefers-reduced-motion podpora

## [2026-04-03] - fix(sluzby): úprava buttonů v sekci služby

- Odstraněn button "Rezervovat termín" ze spodní části rozevřeného balíčku
- Odkaz "Vybrat balíček" nahrazen buttonem "Mám zájem" / "I'm interested" (stejná funkcionalita)

## [2026-03-30] - feat(vop): stránka obchodních podmínek s českou a anglickou verzí

- Nová stránka `/vop` — CS: plné VOP (právní dokument), EN: neformální collaboration guidelines
- Odkaz "Obchodní podmínky" / "Terms & Guidelines" přidán do footeru

## [2026-03-29] - fix(Nav): navbar nahoře má stejné pozadí jako při scrollování

## [2026-03-29] - feat: výběr balíčku předvyplní kontaktní formulář

- Každý balíček v ServiceCards má tlačítko "Vybrat balíček →" s URL params `?package=&service=`
- ContactForm čte params přes useSearchParams a předvyplní textarea
- Přidány překlady `vybrat` a `packagePreset` (cs/en)
- Opraveny TS chyby v testech (blog-route, upload-route)

## [2026-03-28] - fix: AnimatedSection sekce neviditelné — clipPath nahrazen opacity+y

- clipPath: "inset(0 0 100% 0)" způsoboval neviditelnost sekcí (whileInView se nespustil)
- Nahrazeno opacity: 0→1 + y: 32→0

## [2026-03-27] - feat: clip-path scroll animace, footer z hero obsahu, admin email

- AnimatedSection: fade-in/slide nahrazen clip-path reveal (žádné prosvítání hero fotky)
- Footer: title + subtitle ze stejného zdroje jako hero banner (přes props z layoutu)
- Admin obsah: nová sekce pro úpravu kontaktního emailu
- lib/content: getContactEmail / setContactEmail (KV + env fallback)
- Nová API route /api/admin/email (GET + POST, validace formátu)

## [2026-03-27] - fix(carousel): plynulý loop + 3D coverflow efekt

- Přepsáno z CSS animace na requestAnimationFrame + přímá DOM manipulace (bez React re-renderů)
- Každá karta dostává scale + rotateY dynamicky podle vizuální vzdálenosti od středu viewportu
- Loop: 3 kopie setu, reset na set2 → žádný skok, nekonečná plynulost
- Odstraněn statický scale podle indexu, který způsoboval progresivní zvětšování

## [2026-03-27] - feat(admin/theme): live náhled kombinací barev pod color picky

- Pod panely výběru barev přibyla sekce Náhled
- Dvě karty (dark/light) ukazují text, muted, ghost, elevated, surface, overlay a accent button
- Náhled reaguje živě na změny barev (inline styly z aktuálního stavu)

## [2026-03-27] - fix(admin): hvězdička vždy klikatelná, title linkuje na homepage

- Hvězdička (Selected Work) dostala `z-10` — overlay ji už nepřekrývá při hoveru
- Neoznačené fotky mají hvězdičku vždy viditelnou (ztlumená), ne jen při hoveru
- Titulek "Admin — Guth Pictures" je klikatelný link na "/"

## [2026-03-27] - feat: auto-komprese fotek při uploadu + kvalitnější hero

- Upload: Canvas-based komprese v prohlížeči (max 4000px, JPEG 88%) — nahrát jde jakákoliv fotka z foťáku
- Limit zvýšen na 100 MB (raw vstup, před kompresí)
- Hero: transformace `w_2560,q_90,e_sharpen:60` místo `w_1920,q_auto`

## [2026-03-27] - feat: výběr fotek do Selected Work v adminu + větší karty carouselu

- Admin: hvězdičkový toggle na každé fotce označí ji jako Selected Work (Cloudinary tag `selected_work`)
- Nový API endpoint `/api/admin/toggle-selected` (POST) pro přidání/odebrání tagu
- `SelectedWork`: filtruje dle `selected` flagu, fallback na prvních 10 pokud nic není označeno
- `GalleryPhoto` type: přidáno volitelné pole `selected?: boolean`
- `lib/cloudinary.ts`: fetchuje tagy z Cloudinary, mapuje `selected_work` na `selected`
- Karty carouselu zvětšeny z 210×290 na 270×370 px

## [2026-03-27] - fix: server-only nelze importovat z Client Component

- Typy `ColorSet`, `ThemeColors` a `defaultColors` přesunuty do `lib/theme-types.ts` (bez server-only)
- `lib/theme.ts` re-exportuje typy z `theme-types.ts`, zachovává `server-only` pro KV logiku
- `ThemeEditor.tsx` importuje z `lib/theme-types.ts`
- `ServiceCards`: odebrány nepoužívané props, přidány aria atributy pro přístupnost

## [2026-03-27] - Admin: editor barev dark/light motivu

- Nová admin sekce `/admin/tema` s color pickery pro 9 CSS proměnných × 2 motivy
- Barvy uloženy v Vercel KV, injektovány jako `<style>` tag v layoutu
- Live preview při změně barvy, Reset na default hodnoty
- API route `GET/POST/DELETE /api/admin/theme` s hex validací

## [2026-03-26] - ServiceCards: inline expand balíčků

- Karty služeb jsou klikatelné, klik rozbalí balíčky přímo v kartě (accordion)
- Více karet lze mít rozbalených současně, druhý klik sbalí danou kartu
- Odstraněny portfolio linky z karet
- Odstraněn globální detail view (nahrazen inline expandem)

## [2026-03-26] - Navbar: fix čitelnosti textu nad hero v light módu

- Nav na hero stránce nyní vždy používá světlý text (přepis CSS vars inline), protože hero foto je vždy tmavé

## [2026-03-26] - Navbar: odstraněn hardcoded gradient, top overlay přesunut na hero

- Nav nahoře průhledný (backdrop-blur-sm), bez hardcoded black gradientu
- Top overlay přesunut do HeroSection, theme-aware přes --color-bg

## [2026-03-26] - Lightbox v carouselu na homepage

- Kliknutí na fotku v `SelectedWork` otevře `Lightbox` s navigací a klávesovými zkratkami

## [2026-03-26] - Opravy z code review

- `key={pkg.id}` místo `key={i}` v PackageEditor — stabilní klíče při mazání balíčků
- `selectedService!` assertions odstraněny — TypeScript narrowing přes `selectedService !== null`
- `filter(Boolean)` na includes při renderování — prázdné řádky z textarey nevyrobí prázdné `<li>`
- Délkové limity v content validaci (MAX_SHORT 200, MAX_LONG 2000, MAX_PACKAGES 10, MAX_INCLUDES 20)
- `isServiceContent`: packages volitelné pro backward compat, includes items validovány jako string
- Backward compat: `getContent` normalizuje KV data — doplní `packages: []` a `id` pokud chybí
- Logout cookie — přidány `httpOnly`, `secure`, `sameSite` při mazání
- Login rate limit fail-closed v produkci bez KV; chybějící `ADMIN_PASSWORD_HASH` vrací 401 místo 500
- `AdminNav`: startsWith fix (`href + "/"`) + `aria-current="page"`

## [2026-03-26] - Admin rozdělen na podstránky

- `/admin` → redirect na `/admin/fotky`
- `/admin/fotky` — správa fotek
- `/admin/obsah` — editor textů a ceníku
- `/admin/blog` — editor blogu
- Sdílený `AdminShell` (auth check + header + nav tabs)

## [2026-03-26] - Ceník editovatelný z adminu

- Ceníková data přesunuta z messages do KV storage (`lib/content.ts`)
- Sdílený typ `PricingPackage` v `lib/types.ts`
- `ContentEditor` rozšířen o editor balíčků (název, cena, délka, co zahrnuje, poznámka) pro každou službu
- Validace v `/api/admin/content` rozšířena o strukturu packages

## [2026-03-26] - Rozbalovací ceník na kartách služeb

- Nová komponenta `ServiceCards` — každá karta má tlačítka „Portfolio" a „Ceník"
- Klik na Ceník animovaně vymění mřížku karet za panel s balíčky (framer-motion AnimatePresence)
- Ceníková data v `messages/cs.json` + `messages/en.json` (packages + note)

## [2026-03-25] - Film grain + ambient glow, sjednocení pozadí

- Odstraněn explicitní `bg-[var(--color-bg)]` z SelectedWork — carousel sdílí barvu body
- `body::after` — statický SVG feTurbulence grain (opacity 3.8% dark / 2.2% light), analogová textura
- `body` background-image — subtilní radial amber glow přes horní část stránky (přes hero přechod)

## [2026-03-25] - Odstraněn frosted glass, carousel omezen na max-width

- Sekce o-mne, sluzby, kontakt: `backdrop-blur-2xl bg-[var(--glass-bg)]` → solid `bg-[var(--color-bg-elevated)]`
- SelectedWork carousel obalén do `max-w-6xl mx-auto` — nepůjde přes stránkový limit, fade na okrajích kontejneru

## [2026-03-25] - Homepage: frosted glass sekce, theme-aware hero gradient

- Přidána CSS proměnná `--glass-bg` (dark: rgba(10,10,11,0.78), light: rgba(247,245,242,0.82))
- Hero overlay změněn z `from-black` na gradient pouze dole s `var(--color-bg)`, funguje v obou themes
- Hero texty a buttony přepsány na `--color-text` / `--color-bg` (žádný hardcoded white)
- Sekce o-mne, sluzby, kontakt mají `backdrop-blur-2xl bg-[var(--glass-bg)]` — frosted glass přes parallax pozadí

## [2026-03-25] - Dark/light mode: CSS variables, ThemeProvider, ThemeToggle v Navu

- Přidán `next-themes` s class-based přepínáním (dark default)
- CSS tokeny v `globals.css`: dvě sady (`dark` / `.light`), warm off-black dark, cream paper light
- Nové komponenty: `ThemeProvider.tsx`, `ThemeToggle.tsx` (Sun/Moon + Framer Motion fade)
- ThemeToggle v desktop navu (za lang switcher) + v mobile draweru
- Aktualizovány: Nav, Footer, BlogPostCard, ContactForm, PhotoGrid, ScrollVelocityStrip → CSS vars
- Cinematic sekce (SelectedWork, Lightbox) záměrně zachovány dark
- Globální color transitions 300ms ease, obrázky a SVG vyloučeny

## [2026-03-23] - AI blog generátor (Claude Code workflow)

- `scripts/post-article.ts` – CLI skript pro uložení článku do Vercel KV jako draft
- `lib/blog-topics.ts` – 25 předpřipravených SEO témat k fotografii (svatby, portréty, Brno, tipy)
- `tsx` přidán do devDependencies, npm script `post-article`

## [2026-03-22] - UI polish: Nav, BlogPostCard, Footer, PortfolioFilter, Lightbox

- Nav: aktivní locale zvýrazněn (text-white font-medium), mobile menu s AnimatePresence animací
- BlogPostCard: vertikální layout, date + separator linka, animated ArrowRight, hover scale na obrázku
- Footer: přidány quick nav linky (Portfolio, Blog, Kontakt) + email odkaz, logo + tagline vlevo
- PortfolioFilter: konzistentní border na inactive buttonech (opravena nekonzistentní třída na span)
- Lightbox: X, ChevronLeft, ChevronRight z lucide-react místo Unicode znaků

## [2026-03-22] - UI: service cards s ikonami + numbered pattern, SelectedWork header

- Service cards: přidány ikony (Camera/Heart/Sword), mono číslování 001–003, flex layout s ikonou i textem
- SelectedWork: přidán h2 nadpis "Vybraná práce" / "Selected work" (přeloženo v cs.json + en.json)

## [2026-03-21] - hero foto jako fixovaný background, průhledný nav na home stránce

## [2026-03-21] - Blog sekce

- `lib/blog.ts`: CRUD nad Vercel KV (getBlogPosts, getBlogPost, saveBlogPost, deleteBlogPost)
- `app/[locale]/blog/page.tsx`: seznam publikovaných příspěvků
- `app/[locale]/blog/[slug]/page.tsx`: detail příspěvku s Markdown renderingem (`react-markdown`)
- `components/BlogPostCard.tsx`: karta příspěvku s cover obrázkem
- `components/admin/BlogEditor.tsx`: CRUD editor v admin panelu (CS/EN, draft/publish, slug auto-gen)
- `app/api/admin/blog/route.ts` + `[id]/route.ts`: API pro blog
- Nav: přidán odkaz „Blog", blog stránky mají stejný nav jako portfolio
- `app/globals.css`: přidány styly `.blog-content` pro Markdown rendering
- Překlady: `blog.*` klíče přidány do cs.json a en.json

## [2026-03-06] - Přímý upload fotek na Cloudinary bez komprese

- Nový endpoint `/api/admin/upload-signature` generuje signed upload params
- `AdminDashboard.tsx`: klient uploaduje přímo na `api.cloudinary.com` — bez client-side komprese, plná kvalita
- Odstraněna závislost `browser-image-compression`
- Testy aktualizovány (8 testů pro nový direct upload flow)

## [2026-03-06] - Testy: AnimatedSection, HeroSection, PortfolioFilter, Lightbox

- `__tests__/visual-components.test.tsx`: 25 testů pro nové vizuální komponenty
- AnimatedSection (2 testy), HeroSection (4), PortfolioFilter (6), Lightbox (13)
- Fix: Lightbox close button přidal `stopPropagation()` (event bubbloval na backdrop → double call)

## [2026-03-06] - Vizuální vylepšení: animace, hero, lightbox navigace, scroll reveal

- Framer Motion nainstalován
- `AnimatedSection.tsx`: reusable scroll reveal wrapper (whileInView)
- `HeroSection.tsx`: hero s Framer Motion animací textu, scroll indicator, připraveno na Cloudinary bg foto
- `SelectedWork.tsx`: bento grid sekce z Cloudinary fotek (první 3–6), hover efekty, scroll reveal
- `Nav.tsx`: průhledný na top, po scrollu bg-black/80 backdrop-blur
- `PhotoGrid.tsx`: hover scale + overlay na každé fotce
- `Lightbox.tsx`: navigace šipkami (klávesy + tlačítka), AnimatePresence animace
- `PortfolioFilter.tsx`: animovaný aktivní pill přes `layoutId`
- `app/[locale]/page.tsx`: HeroSection, SelectedWork (graceful fallback), about 2-column layout, AnimatedSection wrappery

## [2026-03-06] - Testy: auth-edge a AdminDashboard komprese

- `__tests__/auth-edge.test.ts`: 11 testů pro signToken/verifyToken (roundtrip, expiraci, tampered token, chybějící secret)
- `__tests__/AdminDashboard-compression.test.tsx`: 7 testů pro novou kompresní logiku (parametry, komprimovaný soubor na API, status přechody, chybové stavy)

## [2026-03-06] - Komprese obrázků v browseru před uploadem

- `browser-image-compression` instalováno
- `AdminDashboard`: fotky > 3MB se automaticky zkomprimují před odesláním (max 3MB / 4000px)
- Status `"compressing"` přidán do `FileStatus`, vizuální feedback v thumbnail preview

## [2026-03-05] - Fix: login API route blokována intl middlewarem

- `proxy.ts`: přidáno early return pro `/api` cesty (intl middleware přidával locale prefix → 404)
- `proxy.ts`: matcher rozšířen o `/api/admin/:path*`

## [2026-03-05] - Security: HMAC auth token, rate limiting, MIME validace

- `lib/auth-edge.ts` (nový): Edge-compatible HMAC-SHA256 sign/verify token
- `lib/auth.ts`: cookie hodnota "1" → podepsaný HMAC token; `authCookieConfig(token)`
- `proxy.ts`: async middleware, ověření HMAC tokenu místo `=== "1"`
- `app/api/admin/login/route.ts`: timing-safe compare (`crypto.timingSafeEqual`), rate limiting 5/15min přes Vercel KV, logování neúspěšných pokusů
- `app/api/admin/upload/route.ts`: MIME validace magic bytes (JPEG/PNG/WebP/GIF), file null-check, odstraněna duplicitní Cloudinary konfigurace

Vyžaduje novou env proměnnou: `AUTH_SECRET` (náhodný string, min 32 znaků)

## [2026-03-05] - UI vylepšení — typografie, spacing, interaktivita

- `Nav.tsx`: logo "Guth Pictures" + hover efekt
- `page.tsx`: hero text-6xl/7xl, padding py-32/40, CTA px-8 py-4; o-mne border-t separator + mt-12 bio; sluzby karty hover efekt + group class
- `ContactForm.tsx`: space-y-6, label font-medium, focus:ring, success/error styled div boxy, placeholdery
- `messages/cs.json` + `en.json`: přidány namePlaceholder, emailPlaceholder, messagePlaceholder
- `portfolio/page.tsx`: přepsán na getTranslations server API, intro sekce pt-32 pb-16
- `PhotoGrid.tsx`: md:columns-3 lg:columns-4 breakpointy, gap-4, figure wrapper s bg-zinc-900

## [2026-03-05] - Editace textů z adminu (Vercel KV)

- `lib/content.ts`: ContentData typ, getContent(locale) s KV fallbackem na JSON defaults, setContent(locale, data)
- `app/api/admin/content/route.ts`: GET + POST s auth checkem a revalidatePath
- `components/admin/ContentEditor.tsx`: client komponenta, tabs CZ/EN, formulář pro Hero / O mně / Služby
- `app/[locale]/page.tsx`: async server komponenta, editovatelné texty z getContent(), UI strings z getTranslations()
- `app/admin/page.tsx`: přidán ContentEditor

## [2026-03-05] - Zjednodušení na 2 stránky

- Home page rozšířena o sekce #o-mne, #sluzby, #kontakt (single-page scroll)
- Nav.tsx: anchor linky na home, jiná navigace na /portfolio
- Smazány podstránky: /o-mne, /sluzby, /kontakt
- Sitemap aktualizována (jen / a /portfolio)
- Messages: odstraněny orphan meta záznamy pro smazané stránky

## [2026-03-05] - SEO

- `generateMetadata` na všech stránkách (CZ/EN) — title, description, openGraph
- `app/sitemap.ts` — sitemap.xml s hreflang alternativami
- `app/robots.ts` — robots.txt (blokuje /admin a /api/)
- JSON-LD schema (LocalBusiness) v locale layoutu
- `messages/*.json` — přidána sekce `meta` s titulky a popisy pro každou stránku
- Layout: `metadataBase` + title template

## [2026-03-05] - Kontaktní formulář (Formspree)

- `components/ContactForm.tsx` — formulář s validací, loading stavem, success/error zprávou
- `app/[locale]/kontakt/page.tsx` — zapojení ContactForm
- Přidány překlady `sending`, `success`, `error` do cs.json a en.json
- `.env.local` — přidáno `NEXT_PUBLIC_FORMSPREE_FORM_ID`

## [2026-03-05] - Admin rozhraní

- `lib/auth.ts` — cookie-based autentizace (ADMIN_PASSWORD, 8h session)
- `proxy.ts` — rozšířen o admin ochranu (redirect na /admin/login)
- `app/admin/layout.tsx` — vlastní layout bez locale/Nav/Footer
- `app/admin/login/page.tsx` — přihlašovací formulář
- `app/admin/page.tsx` — dashboard (seznam fotek, upload, smazání)
- `components/AdminDashboard.tsx` — klientská komponenta pro správu fotek
- `app/api/admin/login|logout|upload|delete` — API routes
- `lib/cloudinary.ts` — přesunuto na server-only (`import "server-only"`)
- `lib/cloudinary-utils.ts` — klientsky bezpečné utility (URL helpers, typy)
- `next.config.ts` — přidáno `serverExternalPackages: ["cloudinary"]`

## [2026-03-05] - Cloudinary integrace + portfolio grid

- `lib/cloudinary.ts` — Cloudinary client, `getGalleryPhotos()`, `cloudinaryUrl()`, `blurUrl()`
- `components/PhotoGrid.tsx` — masonry grid přes CSS columns, `next/image` s blur placeholder
- `app/[locale]/portfolio/page.tsx` — načítá fotky ze Cloudinary, renderuje PhotoGrid
- `next.config.ts` — přidána doména `res.cloudinary.com` pro next/image
- `.env.local` — šablona s proměnnými (vyplnit Cloudinary credentials)

## [2026-03-05] - Obsah stránek: Home, O mně, Služby

- Texty pro Home (hero sekce, 2 CTA tlačítka), O mně (bio, CTA) a Služby (3 karty: portréty, svatby, larpy)
- Brand: Guth Pictures, Praha + cestování po ČR
- Aktualizovány messages/cs.json a messages/en.json
- Footer přejmenován na "Guth Pictures"

## [2026-03-05] - UI komponenty: Nav a Footer

- `components/Nav.tsx` — navigace s locale-aware linky, aktivní stav, přepínač CZ/EN
- `components/Footer.tsx` — copyright s rokem, tagline
- `i18n/navigation.ts` — typované next-intl navigation helpers (Link, usePathname, useRouter)
- Přidány `footer` překlady do cs.json a en.json
- Nav a Footer zapojeny do `app/[locale]/layout.tsx`

## [2026-03-05] - Základ: next-intl, locale routing, folder struktura

- Nainstalováno `next-intl`
- Vytvořen locale routing CZ/EN (`i18n/routing.ts`, `i18n/request.ts`, `proxy.ts`)
- Přidán `withNextIntl` plugin do `next.config.ts`
- Vytvořeny překlady `messages/cs.json` + `messages/en.json`
- Folder struktura: `app/[locale]/` s placeholder stránkami (home, portfolio, sluzby, o-mne, kontakt)
- `app/admin/page.tsx` (placeholder, bez locale)
- Root layout zjednodušen, locale layout s NextIntlClientProvider a dark theme

## [2026-03-26] - hero buttons: přejmenování a prohození pořadí
- "Napsat mi" → "Chci fotky" (CTA, primární, první)
- "Prohlédnout portfolio" → "Moje tvorba" (sekundární, druhý)
- en: "Book a shoot" / "My work"

## [2026-03-26] - hero nav scrim: neutrální black overlay místo --color-bg
- přidána proměnná --hero-scrim-top (dark: 0.65, light: 0.30 alpha)
- odstraněn efekt barevného pásu u navbaru v obou themes
