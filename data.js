/**
 * TestAcademy - Global Site Data & Content Store
 * Architecture: Strict Data & Content Separation (Borbás Webdesign Standard)
 */
window.SITE_DATA = {
  brand: {
    name: "TestAcademy",
    taglineHu: "1v1 Vibe Coding & Senior QA Mentoring",
    taglineEn: "1-on-1 Vibe Coding & Senior QA Mentoring",
    missionHu: "Valódi funkcionális és tesztautomatizációs tudás a szakma sűrűjéből. 12+ év tapasztalat, egyéni 1v1 Vibe Coding és Senior QA mentoring Borbás Dánieltől.",
    missionEn: "Real-world engineering & AI development skills. 12+ years of senior experience, 1-on-1 Vibe Coding and QA mentoring by Dániel Borbás."
  },

  contact: {
    email: "daniel.borbas@testacademy.hu",
    phone: "+36 30 309 3302",
    calendarUrl: "https://calendar.app.google/ivGJS5PB8t5eTDdv6",
    hourlyRate: 15000,
    hourlyRateLabel: "15.000 Ft / óra",
    impressum: {
      provider: "Borbás Dániel egyéni vállalkozó",
      headquarters: "6787 Zákányszék, Tanya 424.",
      taxNumber: "52458655-1-26",
      regNumber: "57851211",
      activity: "621004 - Weblap tervezése (webdizájn)",
      hosting: "Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA, support@cloudflare.com)"
    }
  },

  mentor: {
    name: "Borbás Dániel",
    titleHu: "Senior QA Engineer & AI Mentor",
    titleEn: "Senior QA Engineer & AI Mentor",
    experienceYears: 12,
    badgeText: "12+ év QA • Senior Lead",
    leadHu: "Borbás Dániel vagyok. Több mint 12 év szoftvertesztelői és automatizálási tapasztalattal rendelkezem vezető nemzetközi tech és globális orvostechnológiai nagyvállalatoknál. A TestAcademy-nél nem unalmas diasorokat mutogatok: a célom, hogy azonnal használható, életszerű gyakorlatot adjak a kezedbe közvetlen, emberi 1v1 figyelemmel.",
    leadEn: "I'm Dániel Borbás with over 12 years of software testing and automation engineering experience at leading global tech and MedTech/Pharma enterprises. At TestAcademy, I skip outdated theoretical slides to give you hands-on, enterprise-grade skills through direct, personal 1-on-1 mentoring.",
    supportBoxTitleHu: "Gyakorlati fókusz & 1-on-1 segítség:",
    supportBoxTitleEn: "Practical focus & 1-on-1 support:",
    supportBoxTextHu: "Nem hagylak magadra a kérdésekkel. A konzultációkon a saját, élesben használt AI ágens és Vibe Coding munkafolyamatomat (Antigravity & autonóm ágensek) adom át a kezedbe, hogy te is azonnal működő szoftvereket és belső eszközöket tudj építeni.",
    supportBoxTextEn: "You won't be left alone with blockers. In our 1-on-1 sessions, I teach you my actual daily agentic Vibe Coding workflow (Antigravity & autonomous AI agents) so you can build functional tools and apps with confidence.",
    tags: [
      { hu: "12+ Év QA Tapasztalat", en: "12+ Years QA Experience" },
      { hu: "Fix Csomagárak (0 Ft rejtett díj)", en: "Fixed Packages (0 Hidden Fees)" },
      { hu: "ISTQB Certified", en: "ISTQB Certified" },
      { hu: "Valódi Nagyvállalati Háttér", en: "Enterprise Background" }
    ]
  },

  packages: [
    {
      id: "ai-flagship",
      formVal: "AI-1Day",
      badgeHu: "1v1 Flagship • Vibe Coding",
      badgeEn: "1-on-1 Flagship • Vibe Coding",
      titleHu: "1v1 Vibe Coding & AI Ágens Építés",
      titleEn: "1-on-1 Vibe Coding & AI Agent Building",
      subtitleHu: "Építs működő webes eszközöket, .md specifikációkat és autonóm ágenseket manuális kódolás nélkül",
      subtitleEn: "Build functional web apps, .md specifications, and autonomous agents without manual coding",
      descHu: "Nem kell programozónak lenned, sem éveket töltened szintaxis-magolással. A Vibe Coding lényege, hogy pontos, strukturált leírásokkal (.md specifikációkkal) irányítod a mesterséges intelligenciát, felépíted a saját autonóm AI ágenseidet, és működő webes alkalmazást hozol létre a saját gépeden.",
      descEn: "No prior programming skills required! With Vibe Coding, you write clear .md specs, guide AI agents with engineering rigor, and build functional software for your work or business without manual coding.",
      options: [
        {
          id: "ai-1day",
          nameHu: "1 Napos Vibe Coding Alapok (4 óra 1v1)",
          nameEn: "1-Day Vibe Coding Fundamentals (4 hours 1v1)",
          price: 59000,
          formVal: "AI-1Day",
          highlightHu: "Specifikáció-alapú AI irányítás, strukturált promptolás, .md leírás és az 1. működő alkalmazás a gépeden",
          highlightEn: "Spec-driven AI workflow, structured prompting, .md specs, and your 1st functional app on your PC"
        },
        {
          id: "ai-2day",
          nameHu: "2 Napos Vibe Coding & Ágens Mesterkurzus (2 × 4 óra 1v1)",
          nameEn: "2-Day Vibe Coding & Agent Masterclass (2 × 4 hours 1v1)",
          price: 99000,
          formVal: "AI-2Day",
          highlightHu: "Autonóm ágensek (AGENTS.md), subagentek és saját egyedi üzleti eszköz megépítése",
          highlightEn: "Autonomous agents (AGENTS.md), subagents and building your custom business tool"
        }
      ],
      modules: [
        {
          titleHu: "1. Modul: A Vibe Coding alapjai & AI-vezérelt tervezés",
          titleEn: "Module 1: Vibe Coding foundations & AI-driven planning",
          detailHu: "Hogyan gondolkodj rendszerszinten ahelyett, hogy soronként kódolnál",
          detailEn: "Thinking in clear system requirements instead of typing code line by line"
        },
        {
          titleHu: "2. Modul: Strukturált Prompt Engineering & Szabályok",
          titleEn: "Module 2: Structured Prompt Engineering & Rules",
          detailHu: "Kontextus-adás, minőségi követelmények és a hallucinációk kizárása",
          detailEn: "Context control, quality constraints, and eliminating AI hallucinations"
        },
        {
          titleHu: "3. Modul: .md Architektúra & Specifikációk írása",
          titleEn: "Module 3: .md Architecture & Writing Specifications",
          detailHu: "Üzleti logika leírása specs/ és data dictionary fájlokkal",
          detailEn: "Defining business logic with modular specs/ and data dictionaries"
        },
        {
          titleHu: "4. Modul: Autonóm AI Ágensek (Subagents) létrehozása",
          titleEn: "Module 4: Building Autonomous AI Subagents",
          detailHu: "Szakosított ágensek építése (kutató, kódgeneráló, hiba-ellenőr)",
          detailEn: "Creating specialized roles (scout, coder, quality gatekeeper)"
        },
        {
          titleHu: "5. Modul: Működő saját eszköz élő megépítése",
          titleEn: "Module 5: Live building your functional tool",
          detailHu: "Egyedi kalkulátor, belső űrlap vagy mini-app felépítése és futtatása",
          detailEn: "Deploying and running your custom calculator, dashboard, or workflow app"
        }
      ]
    },

    {
      id: "mentorship-flagship",
      formVal: "Mentorship-500k",
      badgeHu: "Prémium 1v1 Mérnöki Program",
      badgeEn: "Premium 1-on-1 Engineering Program",
      titleHu: "1v1 Teljes QA Mentorship: Manual + Automation + AI",
      titleEn: "1-on-1 Full QA Mentorship: Manual + Automation + AI",
      subtitleHu: "Egyéni karrier-átképzés a nulláról a magabiztos, piacképes mérnöki tudásig",
      subtitleEn: "Individual career transformation from zero to a market-ready engineer",
      price: 500000,
      priceLabel: "500.000 Ft",
      installmentTextHu: "Kamatmentes részletfizetés kérhető (2 vagy 3 havi részletben)",
      installmentTextEn: "Interest-free installments available (2 or 3 months)",
      descHu: "Komplett, személyre szabott 1-on-1 mérnöki felkészítés Dániellel. Végigvesszük a teljes manuális tesztelési alapokat, felépítjük a modern automatizálást (Playwright és/vagy Java Selenide, POM, CI/CD), és beépítjük az AI-t a napi mérnöki munkádba.",
      descEn: "Complete tailored 1-on-1 engineering mentoring with Dániel. Covering manual testing foundations, modern test automation (Playwright and/or Java Selenide, POM, CI/CD), and integrating AI into your daily engineering routine.",
      highlights: [
        { hu: "100% egyéni 1v1 figyelem, a te tempódban", en: "100% personal 1-on-1 attention at your pace" },
        { hu: "Manuális alapok: Agilis SDLC, Jira, Test Design, SQL, Postman", en: "Manual core: Agile SDLC, Jira, Test Design, SQL, Postman" },
        { hu: "Modern automatizálás: Playwright / Java Selenide, CI/CD pipeline", en: "Automation core: Playwright / Java Selenide, CI/CD pipeline" },
        { hu: "AI eszközök a tesztelésben: hatékony promptolás, teszteset-generálás", en: "AI in QA: efficient prompting, test generation" },
        { hu: "Személyes CV & LinkedIn felkészítés és szimulált próbainterjúk", en: "Personal CV & LinkedIn audit + technical mock interviews" }
      ]
    },

    {
      id: "corporate-workshops",
      formVal: "Corporate",
      badgeHu: "Vállalati Tréningek & Műhelymunka",
      badgeEn: "Corporate Workshops & Consulting",
      titleHu: "Vállalati Playwright & AI Műhelymunkák (B2B)",
      titleEn: "Corporate Playwright & AI Engineering Workshops (B2B)",
      subtitleHu: "Gyakorlati műhelymunkák nagyvállalati csapatoknál bevált enterprise tematika alapján",
      subtitleEn: "Hands-on workshops based on proven enterprise engineering curriculum",
      priceLabelHu: "Egyedi árajánlat",
      priceLabelEn: "Custom Quote",
      descHu: "Céges csapatokra szabott, valós nagyvállalati tematikán alapuló intenzív workshopok. 2 napos felkészülés + 2–4 napos gyakorlati műhelymunka: Playwright setup, Page Object Model, Git/Bitbucket folyamatok, .md specifikációk, autonóm QA subagentek és CI/CD integráció.",
      descEn: "Custom enterprise workshops based on proven enterprise curriculum. 2-day prep + 2-4 day hands-on training: Playwright setup, Page Object Model, Git/Bitbucket workflow, .md specs, autonomous QA subagents, and CI/CD pipelines.",
      tracks: [
        {
          nameHu: "1. Nap: Alapozás, POM & Git",
          nameEn: "Day 1: Foundations, POM & Git",
          badgeHu: "Környezet + Tesztlogika",
          descHu: "Playwright alapok, auto-wait, stabil szerepkör-lokátorok (getByRole), Page Object Model architektúra és Bitbucket feature ágak kezelése."
        },
        {
          nameHu: "2. Nap: AI Architektúra & CI/CD",
          nameEn: "Day 2: AI Architecture & CI/CD",
          badgeHu: "Módszertan + Pipeline",
          descHu: "Vállalati .md kontextus-kezelés (AGENTS.md, specs/), 4 autonóm QA subagent bevetése, Jenkins / Bitbucket CI futtatás és Trace Viewer hibakeresés."
        },
        {
          nameHu: "Vibe Coding Hackathon",
          nameEn: "Vibe Coding Hackathon",
          badgeHu: "Gyakorlati Eszközépítés",
          descHu: "Saját belső segédeszköz építése (HTML riportoló dashboard, tesztadat generátor, Jira bug report készítő script)."
        }
      ]
    }
  ],

  calculatorCourses: [
    {
      id: "ai-1day",
      price: 59000,
      nameHu: "1v1 Vibe Coding & Prompt Alapok (1 Nap / 4 óra)",
      nameEn: "1-on-1 Vibe Coding & Prompt Fundamentals (1 Day / 4h)",
      descHu: "Specifikáció-alapú AI fejlesztés, strukturált promptolás, .md leírások és az 1. működő alkalmazás a saját gépeden",
      descEn: "Spec-driven AI building, structured prompting, .md specs, and your 1st functional app on your PC",
      badgeHu: "1v1 Flagship!",
      formVal: "AI-1Day",
      curriculum: [
        "1. Specifikáció-alapú Vibe Coding: hogyan irányítsd az AI-t pontos leírásokkal kézi kódolás helyett",
        "2. Strukturált Prompt Engineering: szerepkörök, korlátok és a hallucinációk kizárása",
        "3. .md Architektúra: üzleti specifikációk és adatlogika rögzítése tiszta Markdownban",
        "4. Antigravity AI fejlesztői környezet konfigurációja és mindennapi használata",
        "5. Az 1. működő webalkalmazásod (kalkulátor, belső eszköz vagy automatizálás) megépítése a gépeden"
      ],
      curriculumEn: [
        "1. Spec-driven Vibe Coding: guiding AI agents with clear specs instead of manual coding",
        "2. Structured Prompt Engineering: roles, constraints, eliminating hallucinations",
        "3. .md Architecture: business specs and data logic in clean Markdown",
        "4. Google Antigravity setup and real-world daily workflows",
        "5. Building and launching your 1st functional web app (calculator, internal tool, or automation) on your PC"
      ]
    },
    {
      id: "ai-2day",
      price: 99000,
      nameHu: "1v1 Vibe Coding & Ágens Mesterkurzus (2 Nap / 8 óra)",
      nameEn: "1-on-1 Vibe Coding & Agent Masterclass (2 Days / 8h)",
      descHu: "Autonóm ágensek (AGENTS.md), subagent architektúra és saját üzleti szoftver megépítése 1v1",
      descEn: "Autonomous agents (AGENTS.md), subagent roles, and live building your custom business app 1-on-1",
      badgeHu: "Mély Gyakorlat",
      formVal: "AI-2Day",
      curriculum: [
        "1. NAP (4 óra): A teljes 1. napi Vibe Coding, specifikációs és Antigravity környezeti alapozás",
        "2. NAP (4 óra): Autonóm Multi-Ágens Rendszer felépítése (AGENTS.md szabályrendszer és subágensek)",
        "2. NAP: A te saját vállalkozásodra/munkádra szabott egyedi szoftvereszköz élő megépítése 1v1-ben",
        "2. NAP: Külső adatok, fájlok és API-k bekötése a működő webalkalmazásba",
        "2. NAP: Hibakeresési reflexek (Trace & Debugging): runtime hibák automatikus javíttatása az AI-val",
        "Azonnal élesben használható, saját egyedi szoftver és forráskód átadása a kezedbe"
      ],
      curriculumEn: [
        "DAY 1 (4h): Comprehensive foundation in Vibe Coding, .md specs, and Antigravity IDE",
        "DAY 2 (4h): Autonomous Multi-Agent Architecture (AGENTS.md rule system & subagents)",
        "DAY 2: Live 1-on-1 development of your custom software tailored to your business/work",
        "DAY 2: Integrating external data, files, and third-party APIs into the live app",
        "DAY 2: Runtime trace debugging: guiding AI to fix errors autonomously",
        "Full delivery of your tailored software, production code, and architecture docs"
      ]
    },
    {
      id: "mentorship-500k",
      price: 500000,
      nameHu: "Prémium 1v1 Karrier Mentorship (Manual + Automation + AI)",
      nameEn: "Premium 1-on-1 Career Mentorship (Manual + Automation + AI)",
      descHu: "Teljes körű karrier-átképzés: manuális alapok, Playwright/Java, AI és interjúfelkészítés",
      descEn: "Comprehensive career transition: manual core, Playwright/Java, AI and interview prep",
      badgeHu: "Minden Egyben",
      formVal: "Mentorship-500k",
      curriculum: [
        "100% egyéni 1-on-1 figyelem Dániellel, saját tempódban haladva",
        "Manuális alapok: Agilis SDLC, Jira, Test Design, SQL lekérdezések, Postman",
        "Modern automatizálás: Playwright TypeScript / Java Selenide, POM struktúra",
        "AI eszközök a minőségbiztosításban: hatékony promptolás, teszteset-generálás",
        "Személyes CV & LinkedIn profilépítés + szimulált technikai interjúk",
        "Kamatmentes részletfizetés kérhető (2 vagy 3 részletben)"
      ],
      curriculumEn: [
        "100% individual 1-on-1 attention with Dániel at your own pace",
        "Manual QA core: Agile SDLC, Jira, Test Design, SQL queries, Postman",
        "Modern automation: Playwright TypeScript / Java Selenide, Page Object Model",
        "AI in software testing: high-leverage prompting & automated test case generation",
        "Personal CV & LinkedIn optimization + simulated technical mock interviews",
        "Interest-free installment plan available (2 or 3 months)"
      ]
    },
    {
      id: "corporate",
      price: 0,
      isCustomPrice: true,
      priceLabelHu: "Egyedi ajánlat",
      priceLabelEn: "Custom Quote",
      nameHu: "Vállalati Playwright & AI Műhelymunka (Enterprise Tematika)",
      nameEn: "Corporate Playwright & AI Workshop (Enterprise Agenda)",
      descHu: "Nagyvállalati referencia-tematika csapatoknak: 2 napos felkészülés + 2–4 napos gyakorlati oktatás",
      descEn: "Enterprise QA curriculum: 2-day prep + 2-4 day hands-on training for QA teams",
      badgeHu: "B2B Csapatoknak",
      formVal: "Corporate",
      curriculum: [
        "1. Nap: Környezet (Sandbox), Playwright alapok, getByRole lokátorok, Page Object Model (POM), Git & Bitbucket PR folyamat",
        "2. Nap: Vállalati .md kontextus-kezelés (AGENTS.md, specs/), 4 autonóm QA subagent, CI/CD Jenkins/Bitbucket pipeline futtatás",
        "Vibe Coding Hackathon: Saját belső segédeszköz építése (riport dashboard, bug-report generátor)",
        "Egyedi ütemezés a csapat mérete és a cég technológiai stacje szerint"
      ],
      curriculumEn: [
        "Day 1: Sandbox environment, Playwright fundamentals, getByRole locators, Page Object Model, Git & Bitbucket PR workflow",
        "Day 2: Enterprise .md context (AGENTS.md, specs/), 4 autonomous QA subagents, CI/CD Jenkins/Bitbucket pipeline integration",
        "Vibe Coding Hackathon: Build an internal engineering tool (reporting dashboard, bug report generator)",
        "Tailored schedule and roadmap based on team size and tech stack"
      ]
    },
    {
      id: "consulting",
      price: 15000,
      nameHu: "1:1 Személyes Konzultáció / Blokk-elhárítás (1 óra)",
      nameEn: "1-on-1 Personal Consultation / Blocker Solving (1 hr)",
      descHu: "Közvetlen képernyőmegosztásos hibakeresés, kód-audit és tanácsadás",
      descEn: "Direct screen-share debugging, code audit, and architecture guidance",
      badgeHu: "15.000 Ft / óra",
      formVal: "Consulting",
      curriculum: [
        "1 órás dedikált online 1v1 mentoring & konzultáció Borbás Dániellel",
        "Konkrét elakadások, elbukó tesztek, lokátor-problémák élő debuggolása",
        "Meglévő tesztautomatizációs kód audit és architektúra tanácsok",
        "Személyes karriertanácsadás és szintfelmérő"
      ],
      curriculumEn: [
        "1-hour dedicated online 1-on-1 mentoring & consultation with Dániel Borbás",
        "Live debugging of blockers, failing test suites, and locator issues",
        "Audit of existing test automation architecture and code quality",
        "Personal career coaching and technical skill assessment"
      ]
    }
  ],

  calculatorAddons: [
    {
      id: "extra-consulting",
      price: 15000,
      nameHu: "+1 Óra Személyes 1-on-1 Konzultáció",
      nameEn: "+1 Hour Personal 1-on-1 Consultation",
      descHu: "Személyre szabott szakmai elakadások átbeszélése, karriertanácsadás",
      descEn: "Personal technical guidance, career advice, and roadblock solving"
    },
    {
      id: "cv-audit",
      price: 15000,
      nameHu: "Személyes CV & LinkedIn Audit",
      nameEn: "Personal CV & LinkedIn Audit",
      descHu: "1 órás közvetlen konzultáció: profil audit, célirányos tanácsok",
      descEn: "1-hour direct consultation: profile audit, career advice"
    },
    {
      id: "mock-interview",
      price: 15000,
      nameHu: "Szimulált Technikai Próbainterjú (HU / EN)",
      nameEn: "Simulated Technical Mock Interview (HU / EN)",
      descHu: "1 órás éles interjúhelyzet-szimuláció és közvetlen szakmai értékelés",
      descEn: "1-hour realistic mock interview and direct constructive feedback"
    }
  ],

  principles: [
    {
      number: "01",
      icon: "experience",
      titleHu: "12+ Év Nagyvállalati Rutin",
      titleEn: "12+ Years Enterprise QA",
      textHu: "Nem tankönyvekből tanítok: a nemzetközi élvonalban és komplex ipari projekteken napi szinten használt, működő eszközöket adom át. Azt tanulod meg, amire a csapatoknak a valóságban szüksége van.",
      textEn: "I don't teach from theoretical textbooks: I share proven tools used daily in high-end global enterprise environments. You learn what engineering teams actually need.",
      bullets: [
        { hu: "Globális nagyvállalati háttér", en: "Global enterprise background" },
        { hu: "Nincs felesleges elmélet", en: "No fluff, 100% practical" },
        { hu: "Életszerű, azonnal használható tudás", en: "Realistic, actionable skills" }
      ]
    },
    {
      number: "02",
      icon: "pricing",
      titleHu: "Fix Csomagárak, Világos Feltételek",
      titleEn: "Fixed Package Pricing & Clear Terms",
      textHu: "Minden képzésünk fix, kiszámítható csomagáron vehető igénybe — nincsenek kötelező óradíjas felárak vagy rejtett költségek. Ha pedig nem csomagot keresel, hanem egy konkrét elakadásodat szeretnéd megoldani, eseti tanácsadásra is van lehetőség fix 15.000 Ft/órás díjon.",
      textEn: "All courses are offered at predictable fixed package rates with zero hidden fees. If you just need targeted help with a specific technical blocker, on-demand consultation is available at 15k HUF / hour.",
      bullets: [
        { hu: "Fix, mindent tartalmazó csomagárak", en: "All-inclusive fixed package rates" },
        { hu: "0 Ft rejtett költség", en: "0 hidden fees" },
        { hu: "15.000 Ft/óra eseti tanácsadás", en: "15k HUF/hr on-demand consulting" }
      ]
    },
    {
      number: "03",
      icon: "direct",
      titleHu: "Személyes Figyelem, Egyenes Beszéd",
      titleEn: "Personal Attention & Honesty",
      textHu: "Nem egy személytelen oktatóközponttal vagy értékesítőkkel tárgyalsz: közvetlenül velem egyeztetsz. A te céljaidra, kérdéseidre fókuszálunk, felesleges körök nélkül.",
      textEn: "You're not dealing with sales reps or an anonymous agency: you talk directly with me. We focus on your specific goals and questions with zero fluff.",
      bullets: [
        { hu: "Közvetlenül Dániellel beszélsz", en: "Direct communication with Dániel" },
        { hu: "Rugalmas 1-on-1 alkalmak", en: "Flexible 1-on-1 scheduling" },
        { hu: "Reális karrier- és produktivitási célok", en: "Realistic roadmap & goals" }
      ]
    }
  ],

  faq: [
    {
      qHu: "Kezdők is részt vehetnek az 1v1 képzéseken?",
      qEn: "Can absolute beginners join the 1-on-1 programs?",
      aHu: "Igen! Mind az 1v1 Vibe Coding képzés, mind a Senior QA Mentorship a legelső lépésektől építkezik. Nem szükséges előzetes IT vagy programozói háttér, mindent a saját tempódban, valós gyakorlati feladatokon keresztül tanulunk meg.",
      aEn: "Yes! Both the 1-on-1 Vibe Coding training and the Senior QA Mentorship start from the ground up. No prior programming background is required; everything is learned at your own pace through hands-on practice."
    },
    {
      qHu: "Hogyan történik az 1v1 oktatás?",
      qEn: "How do 1-on-1 sessions work?",
      aHu: "Kényelmesen, online képernyőmegosztással (Google Meet). Minden alkalom interaktív, közvetlen és személyre szabott: nem előre felvett videókat nézel, hanem élesben beszéljük át és oldjuk meg a feladatokat.",
      aEn: "Conveniently online via screen share (Google Meet). Every session is interactive, live, and tailored: you don't watch pre-recorded videos, we work together on real tasks."
    },
    {
      qHu: "Van lehetőség kamatmentes részletfizetésre?",
      qEn: "Is there an option for interest-free installments?",
      aHu: "Igen, a prémium 500.000 Ft-os 1v1 Mentorship képzésre díjmentesen kérhető 2 vagy 3 havi kamatmentes részletfizetés. Ezt a jelentkezési űrlapon vagy az ingyenes konzultáción jelezheted.",
      aEn: "Yes, the premium 500k HUF Mentorship can be split into 2 or 3 monthly interest-free installments upon request. Simply indicate it in the form or on our free call."
    },
    {
      qHu: "Mikor és hogyan tudunk kezdeni?",
      qEn: "When and how do we start?",
      aHu: "Töltsd ki az űrlapot vagy foglalj egy ingyenes 15 perces konzultációt! 24 órán belül egyeztetünk, átbeszéljük a céljaidat és a számodra ideális időbeosztást.",
      aEn: "Fill out the form or book a free 15-minute introductory call! We'll connect within 24 hours to discuss your goals and coordinate a flexible schedule."
    }
  ],

  packageMatrix: {
    badgeHu: "Csomag Összehasonlítás",
    badgeEn: "Package Comparison",
    titleHu: "Melyik képzés való neked?",
    titleEn: "Which track is right for you?",
    subtitleHu: "Lásd át egyetlen táblázatban a képzések mélységét, időtartamát, a növekvő funkciókat és az átadott konkrét eredményeket.",
    subtitleEn: "Compare track depth, duration, accumulating features, and concrete deliverables side by side.",
    columns: [
      {
        id: "ai-1day",
        price: 59000,
        priceFormatted: "59.000 Ft",
        priceFormattedEn: "59,000 HUF",
        nameHu: "1v1 Vibe Coding Alapok",
        nameEn: "1-on-1 Vibe Coding Fundamentals",
        badgeHu: "1v1 Flagship",
        badgeEn: "1-on-1 Flagship",
        badgeClass: "badge-flagship",
        durationHu: "1 nap (4 óra 1v1)",
        durationEn: "1 day (4h 1-on-1)",
        highlight: false
      },
      {
        id: "ai-2day",
        price: 99000,
        priceFormatted: "99.000 Ft",
        priceFormattedEn: "99,000 HUF",
        nameHu: "1v1 Vibe Coding Deep Dive",
        nameEn: "1-on-1 Vibe Coding Deep Dive",
        badgeHu: "Legnépszerűbb • Mély Gyakorlat",
        badgeEn: "Most Popular • Deep Practice",
        badgeClass: "badge-deep",
        durationHu: "2 nap (2 × 4 óra 1v1)",
        durationEn: "2 days (2 × 4h 1-on-1)",
        highlight: true
      },
      {
        id: "mentorship-500k",
        price: 500000,
        priceFormatted: "500.000 Ft",
        priceFormattedEn: "500,000 HUF",
        nameHu: "Senior QA Mentorship",
        nameEn: "Senior QA Mentorship",
        badgeHu: "VIP Teljes Karrier",
        badgeEn: "VIP Full Career",
        badgeClass: "badge-mentorship",
        durationHu: "Átfogó egyéni program",
        durationEn: "Comprehensive individual program",
        highlight: false,
        isAllInclusive: true
      }
    ],
    sections: [
      {
        titleHu: "Vibe Coding & Specifikációs Alapok",
        titleEn: "Vibe Coding & Specification Core",
        rows: [
          {
            labelHu: "100% Egyéni 1v1 oktatás képernyőmegosztással (nem csoportos)",
            labelEn: "100% Personal 1-on-1 screen-share mentoring (not group)",
            valuesHu: [true, true, true],
            valuesEn: [true, true, true]
          },
          {
            labelHu: "Specifikáció-alapú AI irányítás (kézi szintaxis-gépelés helyett)",
            labelEn: "Spec-driven AI building (prompt-driven vs typing code)",
            valuesHu: [true, true, true],
            valuesEn: [true, true, true]
          },
          {
            labelHu: "Strukturált Prompt Engineering & hallucináció-kizárás",
            labelEn: "Structured Prompt Engineering & hallucination elimination",
            valuesHu: [true, true, true],
            valuesEn: [true, true, true]
          },
          {
            labelHu: ".md Architektúra & specifikációk készítése (specs/)",
            labelEn: ".md Architecture & writing specifications (specs/)",
            valuesHu: [true, true, true],
            valuesEn: [true, true, true]
          },
          {
            labelHu: "Google Antigravity AI fejlesztői környezet konfiguráció",
            labelEn: "Google Antigravity AI IDE configuration & setup",
            valuesHu: [true, true, true],
            valuesEn: [true, true, true]
          },
          {
            labelHu: "Működő webalkalmazás a saját gépeden a képzés végére",
            labelEn: "Functional web app running on your PC by end of session",
            valuesHu: [true, true, true],
            valuesEn: [true, true, true]
          },
          {
            labelHu: "100% Forráskód- és projekt-tulajdonjog (nincs vendor lock-in)",
            labelEn: "100% Source code & repository ownership (no vendor lock-in)",
            valuesHu: [true, true, true],
            valuesEn: [true, true, true]
          }
        ]
      },
      {
        titleHu: "Autonóm Ágensek & Egyedi Üzleti Eszközök (Deep Dive)",
        titleEn: "Autonomous Agents & Custom Software Building",
        rows: [
          {
            labelHu: "Autonóm Multi-Ágens Rendszer felépítése (AGENTS.md szabályok)",
            labelEn: "Autonomous Multi-Agent Architecture (AGENTS.md rules)",
            valuesHu: [false, true, true],
            valuesEn: [false, true, true]
          },
          {
            labelHu: "Szakosított Subágensek építése (Kutató, Kódgeneráló, Reviewer)",
            labelEn: "Specialized Subagents (Researcher, Coder, Reviewer)",
            valuesHu: [false, true, true],
            valuesEn: [false, true, true]
          },
          {
            labelHu: "Saját egyedi üzleti munkaeszközöd / szoftvered élő megépítése",
            labelEn: "Live building of your custom business tool / internal software",
            valuesHu: [false, true, true],
            valuesEn: [false, true, true]
          },
          {
            labelHu: "Külső API-k, adatbázisok & fájlkezelés integrálása a szoftverbe",
            labelEn: "External APIs, databases & third-party data integration",
            valuesHu: [false, true, true],
            valuesEn: [false, true, true]
          },
          {
            labelHu: "Runtime trace hibakeresés & önjavító AI ágens folyamatok",
            labelEn: "Runtime trace debugging & autonomous AI error healing",
            valuesHu: [false, true, true],
            valuesEn: [false, true, true]
          }
        ]
      },
      {
        titleHu: "Tesztautomatizálás, Karrier & Nagyvállalati QA (Mentorship)",
        titleEn: "Test Automation & Career Transformation",
        rows: [
          {
            labelHu: "Manuális szoftvertesztelési alapok (Agilis QA, Jira, Test Design)",
            labelEn: "Manual software testing foundations (Agile QA, Jira, Test Design)",
            valuesHu: [false, false, true],
            valuesEn: [false, false, true]
          },
          {
            labelHu: "API tesztelés & SQL adatbázis lekérdezések (Postman)",
            labelEn: "API testing & SQL database queries (Postman)",
            valuesHu: [false, false, true],
            valuesEn: [false, false, true]
          },
          {
            labelHu: "Modern Tesztautomatizálás: Playwright TypeScript / Java Selenide",
            labelEn: "Modern Test Automation: Playwright TypeScript / Java Selenide",
            valuesHu: [false, false, true],
            valuesEn: [false, false, true]
          },
          {
            labelHu: "Page Object Model (POM) & Vállalati tesztkeretrendszer építés",
            labelEn: "Page Object Model (POM) & Enterprise test framework",
            valuesHu: [false, false, true],
            valuesEn: [false, false, true]
          },
          {
            labelHu: "CI/CD integráció (Jenkins / GitHub Actions / Bitbucket)",
            labelEn: "CI/CD integration (Jenkins / GitHub Actions / Bitbucket)",
            valuesHu: [false, false, true],
            valuesEn: [false, false, true]
          },
          {
            labelHu: "Személyes CV, LinkedIn profil audit & karriertanácsadás",
            labelEn: "Personal CV, LinkedIn profile audit & career coaching",
            valuesHu: ["Kiegészítő (+15k)", "Kiegészítő (+15k)", true],
            valuesEn: ["Add-on (+15k)", "Add-on (+15k)", true]
          },
          {
            labelHu: "Szimulált éles technikai próbainterjúk (HU / EN)",
            labelEn: "Simulated technical mock interviews (HU / EN)",
            valuesHu: ["Kiegészítő (+15k)", "Kiegészítő (+15k)", true],
            valuesEn: ["Add-on (+15k)", "Add-on (+15k)", true]
          },
          {
            labelHu: "Kamatmentes részletfizetési lehetőség (2–3 hónap)",
            labelEn: "Interest-free installment plan (2–3 months)",
            valuesHu: [false, false, "2–3 havi részlet"],
            valuesEn: [false, false, "2–3 months"]
          }
        ]
      }
    ],
    otherOptionsHu: {
      title: "Egyedi elakadásod vagy vállalati csapatigényed van?",
      consultingTitle: "Eseti 1:1 Konzultáció / Blokk-elhárítás",
      consultingPrice: "15.000 Ft / óra",
      consultingDesc: "Konkrét technikai elakadások, teszthibák azonnali képernyőmegosztásos megoldása és kód-audit.",
      consultingBtn: "Konzultáció kiválasztása →",
      corporateTitle: "Vállalati Playwright & AI Műhelymunka (B2B)",
      corporatePrice: "Egyedi ajánlat",
      corporateDesc: "Csapatoknak szabott nagyvállalati tematika: POM, 4 autonóm subagent és belső eszközépítő hackathon.",
      corporateBtn: "Vállalati képzés kiválasztása →"
    },
    otherOptionsEn: {
      title: "Need on-demand troubleshooting or corporate team training?",
      consultingTitle: "1-on-1 Personal Consultation / Blocker Solving",
      consultingPrice: "15,000 HUF / hour",
      consultingDesc: "Live screen-share debugging of immediate technical blockers, failing tests, and architecture review.",
      consultingBtn: "Select Consultation →",
      corporateTitle: "Corporate Playwright & AI Workshop (B2B)",
      corporatePrice: "Custom Quote",
      corporateDesc: "Enterprise agenda tailored for QA teams: POM, 4 autonomous subagents, and internal hackathon.",
      corporateBtn: "Select Corporate Track →"
    }
  },

  roiComparison: {
    badgeHu: "Átláthatóság & Megtakarítás",
    badgeEn: "Transparency & Value",
    titleHu: "Miért éri meg jobban a TestAcademy 1v1 modellje?",
    titleEn: "Why the TestAcademy 1-on-1 Model Delivers Superior Value",
    subtitleHu: "Hagyományos 6–8 hónapos csoportos képzések vs. Célirányos, intenzív 1v1 mentoring Borbás Dániellel.",
    subtitleEn: "Traditional 6–8 month group bootcamps vs. Targeted, intensive 1-on-1 mentoring with Dániel Borbás.",
    cards: [
      {
        titleHu: "100% Egyéni Figyelem vs. 20 Fős Csoportok",
        titleEn: "100% Personal Attention vs. 20-Student Cohorts",
        bootcampHu: "A csoportos tanfolyamokon merev a tanmenet. Ha elakadsz vagy kérdésed van, a csoport halad tovább, te pedig lemaradsz.",
        bootcampEn: "Group bootcamps follow rigid curriculums. If you get stuck, the cohort moves on without addressing your exact blocker.",
        testAcademyHu: "Végig közvetlenül velem dolgozol képernyőmegosztással. Minden perc a te egyedi projektedről, kódodról és kérdéseidről szól.",
        testAcademyEn: "You work directly with me via screen-share. Every single minute is dedicated to your code, project, and questions."
      },
      {
        titleHu: "2026-os Agentic Módszertan vs. Kézi Szintaxis-Gépelés",
        titleEn: "2026 Agentic Workflow vs. Outdated Manual Typing",
        bootcampHu: "Hónapokig tartó manuális szintaxis-magolás és diavetítések, amiket a modern AI ágensek már másodpercek alatt felépítenek.",
        bootcampEn: "Months of memorizing syntax rules that modern autonomous AI agents can generate and test in seconds.",
        testAcademyHu: "Modern Vibe Coding és Google Antigravity munkafolyamat: specifikációkból és autonóm ágensekből építesz stabil szoftvert órák alatt.",
        testAcademyEn: "Modern Vibe Coding with Google Antigravity: build robust, tested software in hours using specs and autonomous subagents."
      },
      {
        titleHu: "0 Ft Intézményi Rezsi vs. 1.1M – 1.8M Ft Tandíj",
        titleEn: "0 Overhead vs. 1.1M – 1.8M HUF Bootcamp Fees",
        bootcampHu: "A milliós tandíj jelentős része a bérelt oktatótermeket, a sales jutalékokat és a marketingbüdzsét fedezi, nem a te fejlődésedet.",
        bootcampEn: "A large portion of 1M+ tuition pays for physical classroom leases, sales commissions, and marketing overhead.",
        testAcademyHu: "Nincsenek bürokratikus költségek. Kizárólag a tiszta 15.000 Ft/órás szakértői időért fizetsz, átlátható és fix csomagokban.",
        testAcademyEn: "No bloated overhead. You strictly pay for pure 15,000 HUF/hr senior lead engineering time in transparent, fixed packages."
      },
      {
        titleHu: "Működő Szoftver a Gépeden vs. Papír Bizonyítvány",
        titleEn: "Running Software on Your PC vs. Paper Certificate",
        bootcampHu: "Fél év után kapsz egy bizonyítványt, de valós, önállóan megépített és élesben futó termék nélkül nehéz elhelyezkedni.",
        bootcampEn: "After months you receive a certificate, but lack a custom, independently deployed application for your portfolio.",
        testAcademyHu: "Már a legelső 4 órás alapozás végére egy valóságban működő alkalmazás fut a saját gépeden, aminek tiéd a forráskódja.",
        testAcademyEn: "By the end of your very first 4-hour session, a fully functional application runs on your PC with 100% code ownership."
      }
    ]
  }
};
