# 📋 TestAcademy — Változásnapló & Hibajavítási Memória (CHANGELOG.md)

Ez a dokumentum a TestAcademy projekt hivatalos változásnaplója és hibajavítási memóriája. Minden elvégzett módosítás, UX/UI finomhangolás, tartalmi javítás és hibaelhárítás kötelezően itt kerül dokumentálásra egységes struktúrában, hogy a jövőbeli ágensek és fejlesztők azonnal átlássák az előzményeket.

---

## 📅 2026-12-01 — Weboldal Teljes Audit, Kétnyelvű (`EN`) Javítások, EV Impresszum/Adatkezelés & Képoptimalizálás

### 1. Pozicionálás, Kétnyelvű Bugok, Jogi Modálok & Teljesítmény Hardening
- **Felhasználói kérés / Probléma leírása:**
  - *"a testacademy oldalt is nyugodtan reviewzhatod, hol leehtne mit javítani"*
  - *"igen, illetve az adatkezelés es ev infokat is ugy csinlád meg, ahoy a tobbi odlaon van"*
  - Teljes kód- és tartalmi audit során feltárt problémák:
    1. A *„karmester / orchestrator”* marketing zsargon és az `EPAM` munkáltatói megnevezés még szerepelt az [index.html](file:///c:/Users/Daniel/Projects/websites/testacademy.hu/index.html) és [data.js](file:///c:/Users/Daniel/Projects/websites/testacademy.hu/data.js) fájlokban.
    2. A Hero szekció főcíme (*„Valódi funkcionális tudás”*) tesztelői zsargon volt, ami elbizonytalaníthatta a KKV / nem-programozó érdeklődőket.
    3. Kétnyelvű (`EN`) hibák: a `calcSelectCourse()` és `constructor()` nem másolta át a `curriculumEn` mezőt (így az angol mód is magyar tematikát mutatott a kalkulátorban); a GYIK (`#faq`), a lábléc (`<footer>`) és a mobil menü hívógombja kizárólag magyarul szerepelt; a [thanks.html](file:///c:/Users/Daniel/Projects/websites/testacademy.hu/thanks.html) pedig `preferredLang`-ot olvasott a `selectedLang` helyett.
    4. Konverziós & jogi hiányosságok: az űrlap *„Adatkezelési Tájékoztató”* szövege nem volt kattintható; a kalkulátor az 59k/15k csomagok alatt is részletfizetést említett; a `thanks.html`-ről hiányzott a közvetlen Google Meet naptárfoglaló gomb; az `Impresszum (EV adatok)` és `Adatkezelési tájékoztató` gombok nem voltak egységesítve a Borbás Webdesign (`website_készítés`) sablonjával.
    5. Az `og-image.png` **6,5 MB** méretű volt (2848×1504), ami Facebook/Messenger megosztáskor hibát okozhatott.
- **Alkalmazott megoldás:**
  1. **Tartalom & Pozicionálás (`index.html`, `data.js`):**
     - Eltávolítottuk az összes *„karmester / orchestrator”* kifejezést és az `EPAM` hivatkozást (`AGENTS.md` 3.3 szabállyal összhangban).
     - Érthetőbb, kézzel foghatóbb Hero főcím (*„Működő szoftverek AI-val. Gyakorlati tudás kódolás nélkül.”*).
     - A kalkulátor `#calc-installments-text` felirata dinamikusan csak az 500.000 Ft-os Mentorshipnél jeleníti meg a részletfizetést; `Corporate` esetén `(Egyedi ajánlat)` kerül a rejtett mezőbe `(0 Ft)` helyett.
     - Hozzáadva a védett `#contact-form` és `#submit-btn` ID az űrlaphoz (`data-testid="submit-btn"` megtartásával).
  2. **Kétnyelvű (`EN`) & `thanks.html` Javítások:**
     - `constructor()` és `calcSelectCourse()` már `window.SITE_DATA.calculatorCourses`-ból veszi és megőrzi a `curriculumEn` tömböt.
     - `#faq-mount` dinamikusan renderelődik a `SITE_DATA.faq`-ból HU/EN párokkal; a lábléc és a mobil menü teljes `.lang-hu`/`.lang-en` támogatást kapott.
     - `thanks.html`: `selectedLang` olvasás, `favicon.svg` + `testacademy_logo.png`, Google Calendar azonnali időpontfoglaló gomb.
  3. **Borbás Webdesign EV Impresszum & Adatkezelési Modál:**
     - `data.js`: kiegészített EV adatok (`Borbás Dániel egyéni vállalkozó`, `6787 Zákányszék, Tanya 424.`, Adószám: `52458655-1-26`, EV nyilv. szám: `57851211`, Főtevékenység: `621004 - Weblap tervezése`, Tárhely: `Cloudflare, Inc.`).
     - Láblécben és az űrlapnál kattintható `Impresszum (EV adatok)` és `Adatkezelési tájékoztató` gombok/linkek `openLegalModal()` támogatással és `Escape` billentyűs bezárással.
  4. **Képoptimalizálás (`dist/` szinkronnal):**
     - `og-image.png`: 6,5 MB (2848×1504) $\rightarrow$ **101 KB** (1200×634).
     - `daniel-portrait.jpg`: 655 KB (1024×1024) $\rightarrow$ **54 KB** (600×600).
     - `testacademy_logo.png`: 584 KB (1024×1024) $\rightarrow$ **74 KB** (256×256).
  5. **QA Teszt Szinkronizáció:**
     - `MainWebUiTest.java` és `CandidateEnrollmentFlowUiTest.java` Hero szöveg-ellenőrzések frissítve az új, zsargonmentes főcímre.
- **Minőségbiztosítási eredmények:**
  - `npm run build`: Sikeres (`dist/` szinkronizálva).
  - `npx htmlhint`: 0 hiba (4 fájl ellenőrizve).
  - Selenide UI tesztek (`*UiTest`): **18/18 sikeres teszt**.

---

## 📅 2026-11-08 — Cache-Busting & Visszafelé Kompatibilitás a Táblázat Renderelésnél

### 1. Üres Táblázat Törzs (Empty TBODY) Hibaelhárítása Cloudflare / Böngésző Cache Mismatch Esetén
- **Felhasználói kérés / Igény:**
  - *"hova tunt a táblázat?"* (képernyőkép csatolva: a táblázat fejléce és lábléce látható volt 4 oszloppal, de a sorok nem jelentek meg).
- **Gyökérok (Root Cause):**
  - A felhasználó böngészője és a Cloudflare edge gyorsítótárazta a korábbi `data.js` fájlt (amelyben még a 4 oszlopos `m.rows` struktúra élt), miközben a friss `index.html`-t töltötte be, amely már az `m.sections` tömbön futott végig.
  - Mivel a gyorsítótárazott `data.js`-ben az `m.sections` mező `undefined` volt, az `(m.sections || [])` üres tömbként értékelt ki, így a `<tbody>` üres maradt, a sorok nem renderelődtek le.
  - Emellett a `<script src="./data.js">` hivatkozás nem tartalmazott verziószámot (`?v=`), így a böngésző nem kérte le a friss adatfájlt.
- **Alkalmazott megoldás:**
  - **Kettős kompatibilitás (Fallback):** Az `index.html`-ben lévő `renderPackageMatrix()` függvény fel lett készítve arra, hogy ha az `m.sections` nem elérhető, automatikusan az `m.rows` tömböt csomagolja egy alapértelmezett szekcióba.
  - **Cache-Busting bevezetése:** A fejlécben lévő hivatkozásokat verziószámmal láttuk el: `<script src="./data.js?v=20261108_2"></script>` és `<link rel="stylesheet" href="./output.css?v=20261108_2" />`, ami azonnal kikényszeríti a böngészőkből és a CDN-ből a legfrissebb forráskód azonnali letöltését.
- **Érintett fájlok:**
  - `index.html`
  - `dist/index.html`
- **Minőségbiztosítási eredmények:**
  - `npm run build` lefutott (553ms).
  - `npx htmlhint` 0 hiba.
  - Selenide UI tesztek: **18/18 teszt zöld, BUILD SUCCESS**.

---

## 📅 2026-11-08 — Csomag Összehasonlító Mátrix Értéklétra Átalakítás (Progresszív Pipák) & UI/Nyelvtani Audit

### 1. Progresszív SaaS Funkciómátrix & Érték-Halmozódás Implementálása
- **Felhasználói kérés / Igény:**
  - *"végig kellene nézni az odlalt, hogy van e rajta UI hiba , nyelvtani valami az összehasonlitas jól néz e ki miert nem pipa végig az egész es novekszika  cosmagoknal stb"*
- **Gyökérok (Root Cause):**
  - A korábbi táblázat vegyesen tartalmazott leíró szövegeket és pipákat, a 4. oszlopban lévő eseti konzultáció pedig megtörte a képzések érték-hierarchiáját (sok hiányzó pipával zárult a táblázat jobb széle ahelyett, hogy a legmagasabb szint mindent vinné).
  - A modern pricing táblázatok pszichológiája szerint a látogató látni akarja a fokozatos érték-felhalmozódást: Alapok (7 pipa) ➔ Deep Dive (12 pipa) ➔ Senior Mentorship (**19 pipa, teli zöld oszlop, pipa végig az egész!**).
  - Az alapelvek kártyáknál (`#testimonials`) hiányoztak az angol nyelvű spanok, a Hero gombban pedig a "15 Perc Konzultáció" nyelvtanilag pongyola volt.
- **Alkalmazott megoldás:**
  - **Progresszív Értékmátrix (3 fókuszált kurzusszint):**
    - A `SITE_DATA.packageMatrix` struktúráját 3 tematikus szekcióra bontottuk (1. Vibe Coding Alapok, 2. Autonóm Ágensek & Üzleti Eszközök, 3. Tesztautomatizálás & Karrier Mentoring).
    - Az 1v1 Alapok az 1. blokkban végig pipás (7 pipa).
    - Az 1v1 Deep Dive az 1. és 2. blokkban végig pipás (12 pipa).
    - A Senior QA Mentorship **minden egyes sorban zöld pipát kapott (19 pipa végig az egész!)**, vizuálisan igazolva az all-inclusive VIP státuszt.
  - **Eseti Konzultáció & Vállalati Tréningek szeparált kártyablokk:**
    - A táblázat alá került egy elegáns kiegészítő modul két közvetlen kártyával (Eseti 15k/óra és B2B Enterprise), így a mátrix fókuszált maradt, de az eseti igények is azonnal elérhetők.
  - **Nyelvtani & Kétnyelvűségi javítások:**
    - Hero gomb javítva: *"Ingyenes 15 Perces Konzultáció"* (HU) / *"Free 15-Min Intro Call"* (EN).
    - A `#testimonials` blokk 3 alapelv-kártyája megkapta a hiányzó `.lang-hu` és `.lang-en` spanokat, így angol nyelvváltáskor most már ezek is hibátlanul átváltanak.
- **Érintett fájlok:**
  - `data.js`
  - `index.html`
  - `dist/data.js` (szinkronizálva)
  - `dist/index.html` (szinkronizálva)
  - `output.css` és `dist/output.css` (Tailwind fordítás)
- **Minőségbiztosítási eredmények:**
  - `npm run build` lefutott (695ms).
  - `npx htmlhint` 0 szintaktikai hibát talált.
  - Maven / Selenide UI tesztcsomag: **18 teszt lefutott, 0 hiba, BUILD SUCCESS**.
  - Vizuális screenshot ellenőrzés headless Chrome-mal elvégezve (`crop_table_full.png`, `crop_table_bottom_cards.png`).

---

## 📅 2026-11-08 — Csomag Összehasonlító Mátrix & Transzparencia Modul (ROI), Szövegcsiszolás

### 1. Csomagok Közti Különbségek Táblázat & Érték-Összehasonlítás (Us vs. Traditional Bootcamps)
- **Felhasználói kérés / Igény:**
  - *"bele kellene rakni a csomagok közti különbségek táblázatot illetve van e még valami meg látás? érdmees lesnipeolni a kompetitortok websitejat és abból kivenni dolgoakt ötleteket? illetve reviewzni klelene a szövegeket is a honlapon, hogy a cheesy szarokat gyomlaljuk ki"*
- **Gyökérok (Root Cause):**
  - A látogatók számára korábban csak a kártyák listája és a kalkulátor állt rendelkezésre, de nem volt egyetlen áttekinthető, strukturált mátrix, amely feketén-fehéren összehasonlította volna a 4 szintet (1v1 Alapok, Deep Dive, Karrier Mentoring, Eseti Konzultáció) óraszám, formátum, subágensek, kézzelfogható szoftverkimenet és CV felkészítés mentén.
  - A piaci versenytársak (Codecool, Masterfield, PROGmasters) 1.1M–1.8M Ft-os merev, csoportos bootcampeket hirdetnek; a TestAcademy 1v1 és 0 Ft intézményi rezsi előnyét kiemelő transzparens megtakarítási / ROI érvrendszer hiányzott a kalkulátor alól.
  - Néhány helyen még előfordultak elcsépelt kifejezések ("mini-appokat kódolási előképzettség nélkül").
- **Alkalmazott megoldás:**
  - **Szigorú adat- és tartalom szétválasztás (Borbás Webdesign Szabály):**
    - A `data.js`-ben létrehoztuk a `SITE_DATA.packageMatrix` és `SITE_DATA.roiComparison` objektumokat teljes kétnyelvű (HU / EN) támogatással.
  - **Csomag Összehasonlító Táblázat:**
    - Beépítettük a `#calc-package-matrix-mount` konténert közvetlenül a `#kalkulator` szekcióba (megőrizve a szabályt, hogy a kurzusok és a kalkulátor egyetlen modulban élnek).
    - A táblázat Nordic Light stílusban, reszponzív vízszintes görgetéssel, kiemelt Flagship és Deep Dive oszloppal, zöld körös SVG pipákkal és pill badge-ekkel jelenik meg.
    - Minden oszlop alján interaktív "Kiválasztás →" gomb található, ami azonnal kiválasztja a kurzust a kalkulátorban és finoman odagörget.
  - **Transzparencia & Megtakarítás (ROI: Us vs Traditional Bootcamps):**
    - Beépítettük a `#calc-roi-mount` konténert: 4 összehasonlító kártya (100% Egyéni figyelem vs. 20 fős csoportok, 2026-os Agentic workflow vs. kézi kódolás, 0 Ft rezsi vs. 1.1M–1.8M Ft tandíj, Működő szoftver a saját gépeden vs. papír bizonyítvány).
    - Hozzáadva egy elegáns, sötét tónusú "0 Ft kockázat • Előzetes szintfelmérés" konverziós sáv közvetlen Google Naptár foglaló gombbal.
  - **Szövegcsiszolás (Anti-cheesy copy overhaul):**
    - A Hero és kalkulátor leírásokban lecseréltük a sallangos szövegeket ("szoftveres mini-appokat kódolási előképzettség nélkül" -> "működő szoftvereket, munkaeszközöket és autonóm AI ágenseket manuális kódolás nélkül").
  - **Zéró runtime sérülékenység & Emojik kizárása:**
    - Kizárólag explicit inline SVG ikonok (`width="14" height="14"` és `width="16" height="16"` méretvédelemmel).
- **Érintett fájlok:**
  - `data.js`
  - `index.html`
  - `dist/data.js` (szinkronizálva)
  - `dist/index.html` (szinkronizálva)
  - `output.css` és `dist/output.css` (új Tailwind osztályok lefordítva)
- **Minőségbiztosítási eredmények:**
  - `npm run build` sikeresen lefutott (565ms).
  - `npx htmlhint "index.html" "dist/index.html"` 0 szintaktikai hibát talált.
  - Maven / Selenide UI tesztcsomag: **18 teszt lefutott, 0 hiba, BUILD SUCCESS** (`CandidateEnrollmentFlowUiTest`, `MainWebUiTest`, `MobileResponsiveUiTest` 6 különböző mobil/tablet felbontáson).
  - Vizuális screenshot ellenőrzés headless Chrome-mal elvégezve (`matrix_desktop.png`, `shot_matrix_view.png`, `shot_matrix_bottom.png`).

---

## 📅 2026-11-08 — Kódbázis Nagytakarítás, Moduláris Átszervezés & Autonóm Ütemező

### 1. Repó Tisztítás & GitIgnore Hardening
- **Felhasználói kérés / Igény:**
  - *"a test academy kezd eléggé crowded lenni cleanupéolni kellene kod sinzten is amia websitehoz tartozik és ami mondjuk okatatás azt kulon rakni az md fileokat egyeb levegőben logo artifactotakat is rendszerezni, gitignore ba rakni ami oda illik stb stb"*
- **Alkalmazott megoldás (Strukturális nagytakarítás):**
  - **GitIgnore szigorítás:** Kizártuk a verziókövetésből a személyes és üzleti fájlokat (`számlázási szerződés/`, `_private_business/`, `dokumentumok/`, `astron/`), a backup fájlokat (`*.backup.html`, `*_backup.html`), és a tesztfuttatási képeket (`screenshots/`, `qa-automation/build/`).
  - **Oktatási szeparáció:** Létrejött az `education/` mappa, ahová átmozgattuk a `content_drafts/` teljes tartalmát.
  - **Marketing modul központosítása:** A gyökérben lévő rendering scriptek (`render_ad.js`, `render_social_post.js`, `take_screenshots.js`) átkerültek a `marketing/scripts/` mappába, dinamikus `__dirname` elérési utakkal.
  - **Csomagkezelő frissítés:** A `package.json`-ba bekerült az `npm run render:post` parancs.
  - **Autonóm heti feladatütemező:** Létrehoztuk a `market-intelligence/run_weekly.bat` és a `market-intelligence/setup_windows_scheduler.ps1` fájlokat, amivel a heti kutató robot minden vasárnap este 20:00-kor önállóan lefut.
- **Érintett fájlok és mappák:**
  - `.gitignore`
  - `package.json`
  - `education/content_drafts/`
  - `marketing/scripts/`
  - `market-intelligence/run_weekly.bat`
  - `market-intelligence/setup_windows_scheduler.ps1`
- **Minőségbiztosítási eredmények:**
  - `git status` teljesen letisztult, csak az izolált moduláris mappák maradtak.
  - `npm run build` sikeresen lefutott (567ms).

---

## 📅 2026-11-07 — Market Intelligence & Competitor Hunter Engine (MICHE) Implementálása

### 1. Heti Piackutató & Versenytárs Árelemző Rendszer Beépítése
- **Felhasználói kérés / Igény:**
  - *"kellene nekem olyan egy olyan automata script és flow, ami minden héten lefut és levadássza a neten a kompetitorokat kilistázza megnézi, ki mit ad anyagot és mennyiért adja, hogyan erdemes nekem pozicionalni magam a piacon..."*
  - *"okay vissza térve a a kutatóra az kód szinten hova menjen? ... oaky, akkor hajra csináld"*
- **Alkalmazott megoldás (Architektúra & Implementáció):**
  - Létrehoztuk a dedikált, izolált `market-intelligence/` modult:
    1. `specs/system_spec.md`: Rendszerspecifikáció, adatmodell és JSON séma mindkét üzletágra (TestAcademy és Borbás Webdesign).
    2. `src/targets.js`: Célpont- és kulcsszó-nyilvántartás (Codecool, PROGmasters, Masterfield, Webrakéta, KreatívWeb stb.) és belső referenciaértékek (Baseline).
    3. `src/fetcher.js`: Natív, aszinkron HTTP adatgyűjtő timeout és bot-védelem elkerülő fejlécekkel, HTML tisztítóval.
    4. `src/extractor.js`: Heurisztikus ár-, technológiai stack-, garancia- és konverziós csatorna kinyerő.
    5. `src/analyzer.js`: Stratégiai rés-elemzés (Gap Analysis) és a 4 elvesztett Borbás Webdesign lead gyökérok-diagnózisa.
    6. `src/reporter.js`: Markdown és önálló, dizájnos vizuális HTML dashboard előállító.
    7. `run.js`: Fővezérlő CLI script.
  - A gyökér `package.json`-ba bekerült az `npm run hunt` parancs az egy-kattintásos azonnali indításhoz.
  - A `.gitignore` frissült a `market-intelligence/reports/` kivételével, megvédve a weboldal git történetét a lementett heti riportoktól.
- **Érintett fájlok:**
  - `package.json`
  - `.gitignore`
  - `market-intelligence/specs/system_spec.md`
  - `market-intelligence/src/targets.js`
  - `market-intelligence/src/fetcher.js`
  - `market-intelligence/src/extractor.js`
  - `market-intelligence/src/analyzer.js`
  - `market-intelligence/src/reporter.js`
  - `market-intelligence/run.js`
- **Minőségbiztosítási eredmények:**
  - `npm run hunt` parancs tesztelve és élesben lefutott (10 céldomén bejárva).
  - A legfrissebb Markdown jelentés (`latest.md`) és az interaktív HTML dashboard (`dashboard.html`) hibátlanul legenerálódott.

---

## 📅 2026-11-07 — Minimalista Fejlesztési Doktrína (Ponytail Protokoll) Beépítése a Szabályzatba

### 1. Anti-Overengineering & Kódlábnyom-Minimalizálás az AGENTS.md-ben
- **Felhasználói kérés / Igény:**
  - *"jó akkor rakd be a szabályzatba"*
  - A Ponytail anti-overengineering és pragmatikus minimalista kódolási elveinek beépítése az ágens operációs memóriájába és szabályzatába (`AGENTS.md`), külső 3rd-party csomagok vagy sérülékeny runtime pluginok telepítése nélkül.
- **Alkalmazott megoldás:**
  - Az `AGENTS.md` 1. fejezete kiegészült a `1.D. Minimalista Fejlesztési Doktrína & Anti-Overengineering (Ponytail Protokoll)` alfejezettel.
  - A „Lustaság Létrája” (Ladder of Laziness) 7 lépcsős kötelező döntési sorrend rögzítése:
    1. YAGNI (valóban szükséges-e a funkció),
    2. Meglévő kód újrafelhasználása,
    3. Stdlib / natív nyelv előnyben részesítése,
    4. Natív platform / böngésző funkciók használata külső JS helyett,
    5. Új npm csomag behúzásának szigorú tiltása engedély nélkül,
    6. Egyszerű, 1–5 soros procedurális kód a túlbonyolított absztrakciók helyett,
    7. Minimális diff footprint (kisebb diff = kevesebb bug és alacsonyabb tokenfogyasztás).
  - Non-negotiable védelem: hibakezelést, biztonsági validációt és teszteket minimalizmus címén tilos elhagyni.
- **Érintett fájlok:**
  - `AGENTS.md`
- **Minőségbiztosítás:**
  - `AGENTS.md` szerkezeti integritása ellenőrizve.

---

## 📅 2026-11-02 — Meta Lead Generálási Minőségbiztosítás (Higher Intent & Célközönség Hardening)

### 1. Véletlen Félrekattintások és Junk Leadek Teljes Kiszűrése
- **Felhasználói kérés / Probléma leírása:**
  - A Meta Instant Form kampányból (`TestAcademy - Instant Form Leads (59k Vibe Coding)`) 2 lead érkezett:
    1. *Fehérvári Mária* (`marika0156@gmail.com`, `+36 20 250 7182`) – idős hölgy, aki nem tudta, mire kattintott.
    2. *„Nő Macska”* (`dickcsabane1@gmail.com`, `+36 20 805 9456`) – fantázianevű Facebook profil, valószínűleg szintén idősebb felhasználó félrekattintása az esti hírfolyamban.
- **Gyökérok (Root Cause):**
  1. **Űrlap típus:** Az eredeti űrlap "More volume" típusú volt, ahol a Meta a Facebook profilból automatikusan előtölti a nevet, emailt és telefonszámot, és egyetlen érintéssel beküldi az űrlapot anélkül, hogy a felhasználónak bármit gépelnie vagy megerősítenie kellene.
  2. **Advantage+ Audience kiskapu:** Bár a javaslatoknál be volt állítva a 24–48-as kor, az Advantage+ algoritmus ezt csupán "tippként" kezelte, és a legolcsóbb kattintások reményében megmutatta a Facebookon sokat görgető 60+ korosztálynak is (5,8–6,8 millió fős korlátlan közönség).
- **Alkalmazott megoldás (Hardening):**
  1. **Ad Set szintű célzás szigorítása:** Kikapcsoltuk az Advantage+ korlátlan kilépését (`Further limit the reach of your ads` -> szigorú felülbírálás), így a 24–48 éves korhatár átléphetetlen hard ceiling lett.
  2. **Új Instant Form (`TestAcademy Vibe Coding - Minősített (Higher Intent)`):**
     - Form type átállítva **Higher intent**-re (hozzáadva az elküldés előtti ellenőrző és jóváhagyó képernyőt / Review screen).
     - **Kötelező feleletválasztós szűrőkérdés** beépítése: *„Milyen célból érdekel a képzés?”* (Saját szoftver építése / Munkahelyi automatizálás / Karrierváltás). Mivel a Meta ezt nem tudja a profilból kitalálni, kizárólag a tudatos, szöveget olvasó érdeklődők tudják beküldeni az űrlapot.
     - Letisztult kapcsolati mezők (Név, Email, Telefonszám) hivatalos adatkezelési nyilatkozattal és a `https://testacademy.hu` visszairányítással.
- **Minőségbiztosítási eredmények:**
  - Az új űrlap és az Ad Set módosítások közzétéve (Published).
  - A hirdetés aktív státuszban fut 5.000 Ft/nap büdzsével, védve a félrekattintások ellen.

---

## 📅 2026-10-30 — Konverziós Útvonal Hardening (Lead Friction Csökkentés & Naptár Integráció)

### 1. Konverziós Küszöb Csökkentése & Direkt Naptárfoglalás
- **Felhasználói kérés / Igény:**
  - *"ezt a részét értem, de nincs egyenlőre lead"*, *"igen"* (konverziós javítás kérése)
  - 254 landing page látogató után a látogatói útvonalból eltávolítottuk a pszichológiai akadályokat, hogy a "fizetési kötelezettség" tévhite ne riassza el az érdeklődőket.
- **Megoldás & Implementáció:**
  - `index.html` & `dist/index.html`:
    1. **Asztali kalkulátor összesítő:** A korábbi *"Jelentkezés a választott csomagra →"* gombot átírtuk **„Ingyenes 15 perces egyeztetés kérése →”**-re, és alá közvetlen Google Calendar integrációs gombot helyeztünk el (**„Vagy foglalj időpontot a naptáramba (Google Meet)”** - `https://calendar.app.google/ivGJS5PB8t5eTDdv6`).
    2. **Mobil lebegő sáv (Sticky Bar):** A gomb felirata **„Egyeztetés kérése (0 Ft) →”**-re módosult, csökkentve az azonnali fizetéstől való félelmet mobilon.
    3. **Kapcsolat / Űrlap szekció (`#join`):**
       - Kiemelt közvetlen naptárfoglaló gomb elhelyezése a telefonszám és WhatsApp mellett.
       - Az űrlap küldés gombja átnevezve: **„Ingyenes 15 perces egyeztetés kérése (0 Ft) →”**.
- **Minőségbiztosítás & Tesztek:**
  - `npm run build`: Sikeres, a `dist/` mappa szinkronizálva.
  - `npx htmlhint`: 0 szintaktikai hiba.
  - Selenide UI tesztek (`*UiTest`): **18/18 sikeres teszt**.

---

## 📅 2026-10-26 — Meta Pixel (Konverzió & Lead Követés) Integráció

### 1. Hivatalos Meta Pixel Beágyazása
- **Felhasználói kérés / Igény:**
  - *"de mi van ha traceklni akarom a dolgaimat?"*, *"igen és mit állítsak át a honlapon?"*
  - A felhasználó pontos konverziókövetést kért a Facebook kampányhoz, hogy lássa az oldalmegtekintéseket és a beérkező érdeklődőket (Leads).
- **Megoldás & Implementáció:**
  - `index.html` és `dist/index.html`: Beillesztettük a hivatalos Meta Pixel kódot (ID: `1782726332751644`) a `<head>` szekcióba alapértelmezett `fbq('track', 'PageView')` eseménnyel és `<noscript>` fallbackkel.
  - `thanks.html` és `dist/thanks.html`: Beillesztettük a Meta Pixelt, amely a sikeres űrlapkitöltés és átirányítás után automatikusan elsüti a `fbq('track', 'Lead')` eseményt is.
- **Minőségbiztosítás & Tesztek:**
  - `npm run build` lefutott, a `dist/` mappa szinkronizálva.
  - `npx htmlhint`: 0 hiba.
  - Selenide UI tesztek (`*UiTest`): **18/18 sikeres teszt**.

---

## 📅 2026-10-26 — Teljes Marketing Kampánycsomag & Facebook Hirdetési Playbook

### 1. Hirdetési Stratégia & Forgatókönyvek Kidolgozása
- **Felhasználói kérés / Igény:**
  - *"inkább abba az irányba vinném, hogy kezdjük el a marketing anyag megcsinálását. ugyanúgy, mint a borbaswebdesignnál maradjunk a facebooknál?"*
  - A felhasználó konkrét, másolható hirdetés-szövegeket, célzásokat és lépésről lépésre követhető marketing stratégiát kért a képzések értékesítésére.
- **Megoldás & Implementáció:**
  - Létrehoztuk a `marketing/` struktúrát a repóban:
    1. `marketing/01_vibe_coding_ads.md`: 3 db teljes körű, azonnal indítható Facebook & Instagram hirdetésszöveg az 59.000 Ft-os és 99.000 Ft-os 1v1 Vibe Coding kurzusokra (Karmester szemlélet, Üzleti eszközépítés, Agentic workflow vs ChatGPT).
    2. `marketing/02_qa_career_mentorship_ads.md`: 2 db konverziós hirdetés a prémium 500.000 Ft-os Senior QA & Karrier Mentoring termékre (Manuális mókuskerék áttörése, 1v1 vs tömeges bootcamp-ek).
    3. `marketing/03_consulting_quick_ads.md`: Gyorsan mozgósítható poszt- és hirdetésszöveg az eseti 15.000 Ft/óra hibaelhárítási konzultációkra.
    4. `marketing/CAMPAIGN_PLAYBOOK.md`: Részletes lépésről lépésre útmutató a Meta Ads Manager büdzsé- és célzás-beállításához, a vizuális kreatívok gyártásához és a beérkező érdeklődők lezárási (sales) folyamatához.

---

## 📅 2026-10-26 — Teljes Rendszer Hardening: Kétnyelvűség (EN), Konverzió (Web3Forms + WhatsApp) és SEO

### 1. Kétnyelvű (HU/EN) Kalkulátor Teljes Szinkronizáció
- **Felhasználói kérés / Igény:**
  - *"mindegyiken végig mehetsz , ha jól tudom a forspree már be van kötve"*
  - Angol nyelvváltás esetén a teljes interaktív modul (mind az 5 kurzuskártya címestül, leírásostul, pipástul, a 3 kiegészítő modul és az élő curriculum) váltson át tiszta, professzionális angolra.
- **Gyökérok & Hiányosság:**
  - Korábban a kalkulátorkártyák belsejében csak magyar nyelvű szövegek voltak, így a felső „EN” gomb megnyomásakor a kártyák és pipák magyarul maradtak.
- **Alkalmazott megoldás:**
  - `index.html`: Minden kategória-jelvény, kurzuscím, leírás, pipa és kiegészítő modul megkapta a szabványos `<span class="lang-hu">` és `<span class="lang-en lang-hidden">` címkéket.
  - `data.js`: Minden kurzushoz hozzáadásra került a `curriculumEn` mező, így angol nézetben az összesítő dobozban is angolul jelennek meg az egyes tematikai pontok.

### 2. Konverzió és Kapcsolatfelvétel Megerősítése (Web3Forms & WhatsApp)
- **Implementáció:**
  - Ellenőriztük a meglévő űrlapot: a Web3Forms API-n (`https://api.web3forms.com/submit`, kulcs: `87c4fa66-64b6-4431-9c4e-d20da0ff1cef`) keresztül küldi be a nevet, emailt, telefonszámot, választott kurzust és a részletes kalkulációs összeállítást, majd átirányít a kétnyelvű `thanks.html` oldalra.
  - A Borbás Webdesign konverziós szabályzat (Rule 4) szerint a meglévő telefonos hívógomb mellé bekerült egy azonnali, 1-kattintásos WhatsApp közvetlen chat gomb (`https://wa.me/36303093302?text=...`) a mobilos gyors konverzió támogatására.

### 3. SEO, Közösségi Megosztás (OG Tags), Favicon & Keresőmotorok
- **Implementáció:**
  - Létrehoztunk egy tiszta, modern vektorgrafikus `favicon.svg` ikont, ezzel megszüntetve a hiányzó `favicon.ico` miatti 404-es konzolhibákat.
  - Bekötésre került a Canonical tag (`https://testacademy.hu/`), az alternate `hreflang` címkék (hu, en, x-default) és a Twitter Card meta adatok.
  - Létrehoztuk a keresőrobotok számára elengedhetetlen `robots.txt` és `sitemap.xml` fájlokat, és beállítottuk azok automatikus szinkronizációját a `package.json` build parancsában.

### 4. Minőségbiztosítási Eredmények:
- `npx htmlhint "index.html" "dist/index.html" "thanks.html" "dist/thanks.html"`: 0 hiba.
- Új Selenide UI tesztek megírva és zölden lefutva (`verifyCalculatorEnglishLanguageSwitch`, `verifyContactFormEndpointAndFields`): **összesen 18/18 teszt sikeres!**

---

## 📅 2026-10-26 — Felesleges GitHub Actions CI Pipeline Eltávolítása

### 1. Felesleges Értesítési Emailek Megszüntetése
- **Felhasználói kérés / Probléma leírása:**
  - *"a github actions failel kell ez nekem, emrt folyamat kapok róla failed emailt?"* (`media_1793020407142_e038c4d2.png`)
  - A felhasználó minden commit/push után piros hibaüzenetes email értesítést kapott a GitHubtól a korábban felvett *TestAcademy QA Integration Pipeline* leállása miatt.
- **Gyökérok (Root Cause):**
  - A `.github/workflows/qa-tests.yml` fájl automatikusan lefutott minden egyes `main` branch-re történő push alkalmával (`on: push: branches: [ "main" ]`).
  - A pipeline nem a Cloudflare Pages/Workers-en futó weboldal élesítését végezte, hanem a repóban lévő mintaprojekt (`qa-automation`) Java és API tesztjeit próbálta futtatni egy Ubuntu runneren.
  - Mivel a felhős runneren a mock API szerver (`json-server`) nem indult el megbízhatóan, a CI futások sorozatosan elhasaltak, és a GitHub riasztási emaileket küldött.
- **Alkalmazott megoldás:**
  - A `.github/workflows/qa-tests.yml` fájl és a `.github/` mappa teljes eltávolítása a repóból.
  - A weboldal változatlanul és zavartalanul működik a Cloudflare-en.
- **Minőségbiztosítási eredmények:**
  - GitHub Actions nem fut tovább automatikusan, a felesleges értesítő levelek azonnal és véglegesen megszűntek.

---

## 📅 2026-10-26 — Szóhasználat Finomhangolás: „Ülés” cseréje Természetes 1v1 Mentoring & Konzultációra

### 1. Eseti Tanácsadás Csomag Pipás Pont Pontosítása
- **Felhasználói kérés / Észrevétel:**
  - *"ez mit jelent? ülés? ,entoringra gondoltál?"* (`media_1793019818814_59057ce0.png`)
  - A felhasználó jelezte, hogy az 5. kurzuskártyán (Eseti 1:1 Konzultáció / Blokk-elhárítás) az *„1 órás közvetlen online ülés Borbás Dániellel”* megfogalmazás idegenül és furcsán hangzik.
- **Gyökérok (Root Cause):**
  - Az angol „session” (1-on-1 session) kifejezés tükörfordításaként került be a szövegbe az „ülés” szó, ami a magyar szakmai nyelvben nem természetes egyéni technikai mentoringra.
- **Alkalmazott megoldás:**
  - `index.html` (855. sor):
    - Előtte: `<span class="text-teal-900 font-semibold">1 órás közvetlen online ülés Borbás Dániellel</span>`
    - Utána: `<span class="text-teal-900 font-semibold">1 órás közvetlen online 1v1 mentoring & konzultáció Borbás Dániellel</span>`
  - `data.js` (258. sor):
    - Előtte: `"1 órás dedikált online ülés Borbás Dániellel"`
    - Utána: `"1 órás dedikált online 1v1 mentoring & konzultáció Borbás Dániellel"`
  - `npm run build` lefutott, `dist/index.html` és `dist/data.js` szinkronizálva.
- **Minőségbiztosítási eredmények:**
  - `npx htmlhint "index.html" "dist/index.html"` hibátlan (0 hiba).
  - Selenide UI tesztcsomag (`CandidateEnrollmentFlowUiTest`, `MainWebUiTest`, `MobileResponsiveUiTest`): 16 teszt futott le, 0 hiba.

## 📅 2026-10-26 — Kalkulátor Floating / Sticky Rögzítés (Csomagok Tetejétől az Aljáig)

### 1. Lebegő Összesítő Kártya (Desktop Sticky Fix)
- **Felhasználói kérés / Igény:**
  - *"a kalkulátor legyen floating a csomag box tetejétől az aljáig"* (`media_1793019123949_d06813ae.png`).
  - Amikor a felhasználó asztali vagy nagyobb nézetben görgeti a bal oldali képzési listát (1. csomagtól az 5.-ig, kiegészítők, fizetési módok), a jobb oldali kalkulátor kártya folyamatosan lebegve kísérje a felhasználót a csomag doboz tetejétől az aljáig.
- **Gyökérok (Root Cause):**
  - A body alatt lévő fő wrapper `div` rendelkezett egy `overflow-x-hidden` szabállyal.
  - A CSS szabvány szerint a `position: sticky` hatástalanná válik (nem tapad le), ha bármelyik szülő/ős konténer `overflow: hidden`, `overflow-x: hidden` vagy nem-visible értékkel bír, mert a böngésző nem a görgetett `window`-hoz köti a tapadási koordinátákat.
  - Ennek következtében a `.lg:sticky` elem görgetéskor azonnal kicsúszott a képernyőről, ahelyett, hogy lebegett volna.
- **Megoldás & Implementáció:**
  - Eltávolítottuk az `overflow-x-hidden` osztályt a belső wrapper divről (`index.html`).
  - Helyette a modern, `position: sticky`-t nem blokkoló `overflow-x: clip;` szabályt állítottuk be az `html, body` gyökéren (`index.html`, `input.css`).
  - A jobb oldali oszlop (`#calc-summary-box`) `lg:sticky lg:top-24 self-start` beállítást kapott finom `transition-all` átmenettel, a kártya belső elrendezése pedig kisebb laptop magasságokon is kompakt marad (`p-6 sm:p-7 md:p-8`).
- **Minőségbiztosítási eredmények:**
  - `MobileResponsiveUiTest#verifyDesktopCalculatorSummarySticks` teszt megírva és zölden lefutva: görgetéskor a kártya stabilan 96px távolságban tapad a fejléc alá a csomagbox teljes magasságában.


### 1. Jelenlegi Munkáltató (Carl Zeiss) Eltávolítása a Nyilvános Marketingből
- **Felhasználói kérés / Igény:**
  - *"nem akarom a HR-t a nyakamon legyen bulletproof"*
  - Teljes körű jogi és HR védelem megteremtése: ne lehessen a jelenlegi cég (Carl Zeiss) márkanevét jogosulatlan marketing/kereskedelmi használatnak minősíteni a weboldalon.
- **Gyökérok:**
  - Bár a szakmai háttér tényként való említése személyes CV-ben elfogadott, egy kereskedelmi termék weboldalának fejlécében vagy promóciós jelvényében (badge) való szerepeltetés céges belső szabályzatba (Code of Conduct / Trademark policy) ütközhet.
- **Megoldás & Implementáció:**
  - A „Carl Zeiss” név teljes eltávolítása az `index.html`-ből, `data.js`-ből és az angol verzióból.
  - Helyette iparági standardnak megfelelő, nem védjegysértő megnevezések:
    - Top banner: *„12+ év Senior mérnöki tapasztalat nemzetközi projektekről”*
    - Hero badge: *„12+ Év Nagyvállalati Tapasztalat • Globális Mérnöki Háttér”*
    - Mentor badge: *„12+ év QA • Senior Lead”*
    - Mentor bio: *„...vezető nemzetközi tech és globális orvostechnológiai projekteken (EPAM, nemzetközi nagyvállalatok)...”*
    - Értékajánlat kártya: *„Globális nagyvállalati háttér”*
  - A konkrét munkahely és karriertörténet kizárólag Dániel személyes LinkedIn profilján látható (amelyre közvetlen link mutat), így a weboldal 100%-ban golyóálló.
- **Szabályzat frissítve:**
  - `AGENTS.md` 3. pontja és `CONTENT_RULES.md` 3. pontja kiegészítve a védjegy- és munkáltatói védelem kötelező betartásával.


### 1. Kurzuskártyák Egységes Ellenőrzőlistája (Checkmarks)
- **Felhasználói kérés / Igény:**
  - A 3., 4. és 5. kártyákon (Mentorship 500k, Corporate B2B, Consulting) hiányoztak az 1. és 2. kurzusnál látott pipás pontok.
  - A pipás pontok szépen egymás alatt helyezkedjenek el (`flex flex-col`), ne törjenek meg szavakat, és garantáltan elférjenek minden képernyőszélességen.
- **Megoldás & Implementáció:**
  - Minden kurzuskártya kapott egy tiszta, elválasztó vonallal ellátott vertikális listát (`flex flex-col gap-1.5`).
  - Emojik helyett szabványos, professzionális, flex-shrink védelemmel ellátott inline SVG ikonokat alkalmaztunk (`<polyline points="20 6 9 17 4 12"/>`, `w-3.5 h-3.5`).
  - **Kurzus tartalmi bontások:**
    - **1v1 Flagship (59k):** 4 óra 1v1 gyakorlat, strukturált promptolás, .md specifikációk & 1. működő mini-app.
    - **1v1 Deep Dive (99k):** 2 × 4 óra (8 óra 1v1), autonóm subagensek (AGENTS.md), saját üzleti app építése, runtime trace hibakeresés.
    - **Senior QA Mentorship (500k):** 100% egyéni VIP figyelem, manuális + ISTQB szemlélet, Playwright / Java keretrendszer, AI tesztelés & éles próbainterjúk, kamatmentes részletfizetés.
    - **Corporate B2B (Enterprise):** 2 nap felkészülés + 2–4 nap workshop, POM + Bitbucket Git, vállalati .md kontextus & subagensek, belső hackathon.
    - **Eseti 1:1 Konzultáció (15k):** 1 órás közvetlen képernyőmegosztás, elakadó tesztek és kódblokkok azonnali debuggolása, meglévő tesztkód audit.

### 2. Térközök & Mobilos Rátapadások Megszüntetése (Luxury Spacing)
- **Probléma:** A 2. lépés (Kiegészítő modulok) elemei és a rádiógombos/checkboxos dobozok mobilon túl szűkösek voltak, a szövegek rátapadtak a keretek tetejére és széleire (`media_1793017488216_9c7d81e4.png`).
- **Megoldás:**
  - A szülő fehér konténerek paddingje mobilon `p-5 sm:p-6 md:p-8`-ra bővült.
  - A `.calc-addon-row` belső margója `p-4 sm:p-5`-re nőtt, a checkbox `mt-0.5` és ár `pt-0.5` igazítást kapott, a cím és alcím között pedig dedikált térköz (`mb-1`) biztosítja a tiszta olvashatóságot.
  - Kártyák közötti vertikális távolság `gap-4 sm:gap-5`-re emelve.

---

## 📅 2026-10-26 — Mobilos Szélesség-túlnyúlás és Kontraszt Javítás

### 1. Horizontális Doboztúlnyúlás Javítása
- **Hibajelenség:** Mobilon (iPhone SE, Android 360px–390px) a kék kiválasztott kártya jobb széle kilógott a fehér dobozból (`media_1793016657861_ae27c64d.png`).
- **Gyökérok:**
  - Egymásba ágyazott rögzített paddingek: `<main>` `px-6` (48px) + szülő `p-6` (48px) + kártya `p-5` (40px) = 136px margó, ami 375px-es képernyőn csak ~239px helyet hagyott.
  - A flex elrendezésben a `min-w-0` hiánya miatt a cím és az ár (`59.000 Ft`) egymás mellett szétfeszítette a kártyát, így a kártya jobb széle kilógott.
- **Megoldás:**
  - `<main>` `px-4 sm:px-6` mobil margó.
  - Szülő konténerek `overflow-hidden` és `p-5 sm:p-6 md:p-8` védelemmel.
  - `.calc-card` elemekben `box-sizing: border-box`, `max-width: 100%`, `items-start justify-between gap-3 sm:gap-4` és `min-w-0 flex-1`.

### 2. Kártyák Kontrasztjának Javítása ("Halovány kártya" megszűntetése)
- **Hibajelenség:** A nem kiválasztott kártyák `border-slate-200` kerete fehér alapon fakónak, alig kivehetőnek hatott.
- **Megoldás:**
  - Nem kiválasztott kártyák kerete: `border-2 border-slate-300 bg-white hover:border-sky-400`.
  - Kiválasztott kártya: `border-2 border-sky-600 bg-sky-50 shadow-md` és kék árkiemelés (`calc-card-price`).

### 3. Címkék & Kategóriák Élénk Színezése
- **Hibajelenség:** Némely tag (pl. `badge-consulting`, `category-b2b`) semleges szürke volt.
- **Megoldás:**
  - `.badge-consulting`: türkiz/menta (`bg-teal-50 text-teal-800 border-teal-300`).
  - `.category-b2b`: meleg borostyán (`bg-amber-50 text-amber-800 border-amber-300`).
  - Minden címke megkapta a `white-space: nowrap !important; flex-shrink: 0 !important;` védelmet.

### 4. Reszponzív Fejléc és Mobil Hamburger Menü
- **Hibajelenség:** Mobilon a logó, a kapcsolat gomb, a nyelvváltó és a menü gomb egy sorban nem fért el, szétfeszítve az oldalszélességet.
- **Megoldás:**
  - A kapcsolat gomb mobilon rejtett (`hidden sm:inline-flex`), és a lenyíló mobil menüben kapott dedikált nagy gombot.
  - A fejléc mobilon kényelmesen csak a logót, a HU/EN váltót és a hamburgert jeleníti meg.

---

## 📅 2026-10-26 — Tartalmi és Üzleti Szabályok Szinkronizációja (Borbás Webdesign Szabályok)

### 1. NDA és Ügyfélvédelem
- **Szabály:** Tilos partnercégek nevét kiírni (pl. Astron).
- **Megoldás:** Minden előfordulás cserélve lett: *„Enterprise Tematika”*, *„Nagyvállalati referencia”*, *„Nagyvállalati csapatoknál bevált tematika”*.

### 2. Szóhasználati Tisztítás
- **Szabály:** Tilos a „laza” és a „sallang / sallangmentes” szavak használata.
- **Megoldás:** Cserélve a következő kifejezésekre: *intenzív*, *fókuszált*, *gyakorlatorientált*, *felesleges elmélet nélkül*.

### 3. Árstruktúra Egyértelműsítése
- **Szabály:** A csomagok fix díjasak (59k, 99k, 500k), a 15.000 Ft/óra díj kizárólag az eseti 1:1 hibaelhárításra és tanácsadásra vonatkozik.
- **Megoldás:** Dedikált 5. opcióként szerepel *„Eseti 1:1 Konzultáció / Blokk-elhárítás (1 óra)”* néven, 0 Ft rejtett költség biztosítással.

---

## 🛠️ Minőségbiztosítási Tesztleltár

Minden módosítás előtt és után a következő tesztek futnak le:
1. `npm run build` (Tailwind fordítás és `dist/` szinkronizáció).
2. `npx htmlhint "index.html" "dist/index.html"` (HTML5 szemantikai és szintaktikai ellenőrzés).
3. `mvn test -Dtest=*UiTest -f qa-automation/pom.xml`:
   - `CandidateEnrollmentFlowUiTest`: Teljes kiválasztási, nyelvváltási és jelentkezési folyamat.
   - `MainWebUiTest`: DOM ID invariánsok és árkalkuláció.
   - `MobileResponsiveUiTest`: Konténer túlnyúlás és törésmentesség tesztelése 360px, 375px, 390px, 412px, 768px és 1280px felbontásokon.
