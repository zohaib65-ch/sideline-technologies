import type { CodeGuardContent, Localized } from "@/types/content";

/** Code snippets are illustrations, shared by both languages (as in the reference). */
const snippets = {
  idor: `app.get('/api/facturen/:id', async (req, res) => {
  const factuur = await db.facturen.find(req.params.id)
  // geen controle wie dit opvraagt
  res.json(factuur)
})`,
  package: `"dependencies": {
  "express": "^4.19.2",
  "pdf-factuur-helper": "^1.0.0"
  // bestond niet, tot iemand het registreerde
}`,
  secret: `const db = connect({
  host: 'db.intern',
  user: 'admin',
  password: 'Welkom2026!'
  // staat in elke kopie van de code
})`,
};

export const codeguardContent: Localized<CodeGuardContent> = {
  nl: {
    hero: {
      title: "Je grootste klant vraagt of je software veilig is. Kun je het aantonen?",
      lead: "Wij meten je software van binnen en van buiten, lossen op wat er mis is en bewaken het daarna. Je krijgt een rapport dat je kunt doorsturen naar je klant, je investeerder of je auditor. Vaste prijs, vooraf bekend.",
      primary: "Zie wat een hacker ziet",
      secondary: "Of plan een gesprek van 20 minuten",
      note: "Gratis externe scan. Zonder toegang tot je code. Binnen twee werkdagen in je mailbox.",
      altPrompt:
        "Geen vragenlijst, maar een oud systeem dat je tegenhoudt of een idee dat gebouwd moet worden?",
      altLink: "Lees hoe we bouwen",
    },
    sectionNav: [
      { label: "Het probleem", id: "probleem" },
      { label: "Hoe het werkt", id: "werkt" },
      { label: "Herstellen", id: "herstel" },
      { label: "Afspraken", id: "afspraken" },
      { label: "Prijs", id: "prijs" },
    ],
    scanNavLabel: "Gratis scan",
    moments: {
      title: "Drie momenten waarop je het moet kunnen laten zien",
      items: [
        {
          title: "De vragenlijst van je grootste klant",
          text: 'Een groot contract wacht op een ingevulde security-vragenlijst. "Onze code is getest" moet je kunnen onderbouwen, niet alleen opschrijven.',
        },
        {
          title: "De investeerder die in je code kijkt",
          text: "Bij een due diligence wordt elk gat een vraag, een voorwaarde of een lagere prijs. Beter dat jij het eerst vindt.",
        },
        {
          title: "De klant die onder NIS2 valt",
          text: "Hij moet zijn leveranciers controleren. Jij bent een van die leveranciers.",
        },
      ],
      footer:
        "Zit je vast aan een oud systeem, of wil je iets nieuws laten bouwen zonder open rekening?",
      footerLink: "Dan begin je hier",
    },
    read: {
      eyebrow: "CodeGuard",
      title: "Wie heeft jouw code eigenlijk gelezen?",
      text: "AI schrijft je software sneller dan iemand hem kan nalezen. De code ziet er netjes uit en doet wat je vroeg. De fouten zitten in wat je niet vroeg. Niemand ziet ze, tot een klant, een investeerder of een hacker ze vindt.",
      examples: [
        {
          code: snippets.idor,
          title: "Iedereen kan andermans facturen opvragen",
          text: "Niemand controleert wie de pagina opvraagt. Klant A ziet de facturen van klant B door één cijfer te veranderen.",
        },
        {
          code: snippets.package,
          title: "Een bouwsteen die niet bestond",
          text: "AI verzint de naam van een pakket. Een hacker registreert die naam, en jouw software installeert zijn code.",
        },
        {
          code: snippets.secret,
          title: "Het wachtwoord staat in de code",
          text: "Handig tijdens het bouwen. Daarna leesbaar voor iedereen die ooit toegang tot de code had.",
        },
      ],
      disclaimer: "De voorbeelden zijn illustraties, geen bevindingen bij een klant.",
    },
    process: {
      title: "Van gratis scan naar bewijs",
      text: "Vergelijk het met een auto. Je laat hem keuren, je laat repareren wat is afgekeurd, en daarna gaat hij periodiek terug voor controle en onderhoud. Wij doen dat voor software.",
      steps: [
        {
          title: "Gratis externe scan",
          meta: "2 werkdagen",
          text: "Je ziet wat een hacker van buiten ziet. Je hoeft ons geen code te geven.",
        },
        {
          title: "Gesprek",
          meta: "20 minuten",
          text: "Je hoort in welke prijsband je valt, wat het kost en wanneer we starten.",
        },
        {
          title: "De meting",
          meta: "Vanaf 3 weken",
          text: "We lezen je code, testen je applicatie en controleren elke bouwsteen. Bij een groter platform duurt het langer; dat hoor je in het gesprek.",
        },
        {
          title: "Jij kiest de route",
          meta: "Daarna",
          text: "Je krijgt een herstelrapport. Je lost het zelf op of laat het ons doen. Daarna testen we of elk punt dicht zit.",
        },
      ],
      nothingNote: "Hoeft er niets? Dan zeggen we dat, en betaal je alleen de meting.",
      teamCost: {
        label: "Wat het jouw team kost",
        text: "Een uur om ons toegang te geven, een uur voor de bespreking van het rapport. De rest doen wij.",
      },
    },
    proof: {
      title: "Geen oordeel, maar bewijs",
      points: [
        {
          title: "Eén pagina voor de directie.",
          text: "Je score op beveiliging, bouwstenen, kwaliteit en inrichting.",
        },
        {
          title: "Bewijs per bevinding.",
          text: "Waar het zit, hoe ernstig het is en hoe je het oplost.",
        },
        {
          title: "Je eigen team kan het nadoen.",
          text: "Zo controleer je ons werk zonder ons.",
        },
        {
          title: "Een hertest door een andere engineer.",
          text: "Wie herstelde, test niet zijn eigen werk. Wil je klant een verklaring van een externe partij, dan kan dat op verzoek.",
        },
        {
          title: "Symptoom of oorzaak.",
          text: "Het rapport zegt welke bevindingen los op te lossen zijn, en welke uit dezelfde oorzaak komen.",
        },
        {
          title: "Wat niet aantoonbaar is, krijg je niet.",
          text: "Elke bevinding komt met een test die je zelf kunt herhalen.",
        },
      ],
      scorecard: {
        label: "Scorecard voorbeeld · fictief",
        rows: [
          { label: "Security", verdict: "Onvoldoende" },
          { label: "Pakketten", verdict: "Onvoldoende" },
          { label: "Kwaliteit", verdict: "Voldoende" },
          { label: "Inrichting", verdict: "Matig" },
        ],
        findings: [
          "Kritiek · Klant A kan facturen van klant B opvragen door een nummer in de adresbalk te wijzigen.",
          "Hoog · Via het wachtwoord-vergeten-formulier is het account van een ander over te nemen.",
        ],
      },
      realFinding: {
        label: "Een echte bevinding, geanonimiseerd",
        text: "Plek, ernst, oplossing en het bewijs dat hij dicht zit",
      },
    },
    modules: {
      title: "Je begint altijd met meten. Daarna kies je wat je nodig hebt",
      items: [
        {
          title: "Assess · meten",
          text: "We lezen je code, vallen je applicatie gericht aan en controleren elke bouwsteen. Drie weken bij een kleine applicatie.",
          deliverable:
            "Je krijgt: een scorecard, bewijs per bevinding, een herstelrapport dat zegt wat los op te lossen is en wat uit één oorzaak komt, en een risicoregister.",
        },
        {
          title: "Fix · herstellen",
          text: "Wij lossen de bevindingen op: punt voor punt, of bij de oorzaak. Of je doet het zelf.",
          deliverable:
            "Je krijgt: opgeloste bevindingen met bewijs per punt. Daarna controleert een andere engineer van Sideline of alles dicht zit, wie het ook herstelde.",
        },
        {
          title: "Watch · bewaken",
          text: "Een engineer van ons beoordeelt elke wijziging voordat hij live gaat, en elke week het geheel. We melden, we veranderen zelf niets.",
          deliverable:
            "Je krijgt: een melding binnen vier uur, binnen kantoortijd, bij een kritiek lek en een maandrapport.",
        },
        {
          title: "Care · onderhouden",
          text: "We voeren door wat Watch signaleert, en houden je software bij met updates en kleine verbeteringen.",
          deliverable: "Je krijgt: software die bijblijft, ook zonder eigen ontwikkelteam.",
        },
        {
          title: "Run · beheren",
          text: "We houden de omgeving draaiend: we bewaken of alles werkt, maken backups, schalen op en lossen storingen op. Aan de code komen we niet.",
          deliverable: "Je krijgt: een applicatie die in de lucht blijft, met vaste reactietijden.",
        },
      ],
      why: {
        label: "Waarom bewaken direct na de meting begint",
        text: "De meting is een foto. De dag erna wordt er weer gebouwd, en dan klopt de foto niet meer. Ook de reparaties zelf moeten worden nagekeken. En er komen elke week nieuwe lekken bij in onderdelen die je software al gebruikt.",
      },
      combined: {
        label: "Watch, Care, Run",
        text: "Watch kijkt, Care repareert, Run houdt het draaiend. Care en Run kunnen alleen samen met Watch: er gaat dan werk van ons live, en daar moet een ander naar kijken.",
      },
      comboTitle: "Welke combinatie past bij jou?",
      combos: {
        head: ["Keuze", "Voor wie", "Onderdelen"],
        rows: [
          [
            "Alleen meten",
            "Je wilt weten waar je staat, omdat een klant of investeerder erom vraagt.",
            "Assess, met één hertest",
          ],
          [
            "Meten en bewaken",
            "Je hebt een eigen team dat zelf herstelt en doorbouwt.",
            "Assess, Watch",
          ],
          [
            "Meten, herstellen en bewaken",
            "Je hebt een team, maar geen tijd of kennis om alles op te lossen.",
            "Assess, Fix, Watch",
          ],
          ["Alles rond de code", "Je hebt geen eigen ontwikkelteam.", "Assess, Fix, Watch, Care"],
          [
            "De oorzaak aanpakken",
            "Niemand durft nog iets aan je software te veranderen.",
            "Assess, Fix bij de oorzaak, Watch",
          ],
          [
            "Houdbaarheid toetsen",
            "Je twijfelt of je software de groei aankan.",
            "Assess, architectuurtoets, eventueel opnieuw bouwen",
          ],
        ],
      },
      runNote:
        "Niemand voor hosting, backups en storingen? Dan komt Run erbij, bij elke keuze waar Watch in zit. Bijvoorbeeld als je zelf met Lovable blijft bouwen: Assess, Watch en Run.",
      devNote:
        "Voor je ontwikkelaars: Watch haakt in op elke pull request. Wat de tools melden, beoordeelt een engineer van ons: wat echt risico is en wat ruis. Gebruik je al Snyk, Sonar of Aikido? Die draaien gewoon mee. Je team beslist wat er gemerged wordt.",
    },
    routes: {
      title: "Symptomen oplossen, de oorzaak herstellen of opnieuw bouwen",
      text: "Een retest vertelt je of een gat dicht zit. Niet waarom het er zat. Komen veel bevindingen uit dezelfde oorzaak, dan blijven ze terugkomen tot je die oorzaak aanpakt. Je herstelrapport zegt welke van de drie routes past.",
      followsLabel: "Volgt uit",
      doneLabel: "Klaar als",
      items: [
        {
          title: "Punten oplossen",
          text: "Elke bevinding apart. Voor problemen die je kunt oplossen zonder te weten hoe ze zijn ontstaan.",
          follows: "De meting",
          done: "De lijst leeg is",
        },
        {
          title: "De oorzaak herstellen",
          text: "Vaak zijn tien bevindingen één probleem: er is bijvoorbeeld nooit bedacht wie wat mag zien. Dan herstellen we de opbouw, niet de symptomen.",
          follows: "De meting",
          done: "Je team er zelf weer mee verder kan",
        },
        {
          title: "Opnieuw bouwen",
          text: "Als de opbouw zelf niet houdbaar is. We bouwen opnieuw voor een vaste prijs; wat werkt en hoe het eruitziet, blijft.",
          follows: "De architectuurtoets",
          done: "Het nieuwe systeem live staat",
        },
      ],
      architecture: {
        eyebrow: "De architectuurtoets",
        title: "Houdt je software stand als hij groeit?",
        text: "Een security-meting zegt niets over de opbouw van je software. Deze toets wel: hoe is hij in de loop van de tijd veranderd, zie je wat er in productie gebeurt, kan hij groeien, en hoe afhankelijk ben je van één leverancier. Je krijgt een oordeel over de houdbaarheid en een lijst met wat er eerst moet.",
        why: {
          label: "Waarom een aparte toets",
          text: "Wij bouwen ook. Een advies om opnieuw te bouwen moet dus net zo goed onderbouwd zijn als een technische bevinding. Zonder deze toets is het een mening. En raden we een techniek aan, dan staat in het rapport waarom, ook als dat niet de techniek is waar ons team in werkt.",
        },
        note: "We doen deze toets alleen als er twijfel is over de opbouw. Meestal is hij niet nodig.",
      },
    },
    tools: {
      title: "Heb je al een tool of een securitybureau? Houden",
      text: "Een tool helpt je team netter werken. Wij controleren het resultaat, met een maatstaf die niet van je eigen team komt.",
      table: {
        head: ["Wat je al hebt", "Wat het doet", "Wat wij toevoegen"],
        rows: [
          [
            "Een controletool in je bouwproces",
            "Checkt elke AI-wijziging tegen je eigen afspraken",
            "We beoordelen ook wat er al staat, en testen de draaiende applicatie",
          ],
          [
            "Een geautomatiseerd aanvalsplatform",
            "Brengt je buitenkant in kaart",
            "Zij vinden het gat. Wij vinden waarom het in de code zit, en dichten het",
          ],
          [
            "Een klassiek securitybureau",
            "Een pentest als momentopname",
            "Doorlopend, gericht op AI-code, voor een vaste prijs. En we lossen het op",
          ],
        ],
      },
      note: {
        title: "Wat we bewust niet doen.",
        text: "Geen dashboard voor AI-kosten, geen doorlopende scan van alles wat je online hebt. CodeGuard doet één ding: software die met AI is gebouwd.",
      },
    },
    agreements: {
      title: "Wat we beloven, staat op papier. Voordat we beginnen",
      text: "Voor een kleine opdracht net zo goed als voor een grote.",
      groups: [
        {
          title: "Je code en je gegevens",
          items: [
            "Nooit gebruikt om AI te trainen.",
            "Alleen in omgevingen die jij goedkeurt.",
            "Je ziet wie toegang heeft, met welke tools, en wanneer die vervalt.",
            "Wie je code inziet, staat met naam in de opdrachtbevestiging.",
          ],
        },
        {
          title: "Wie waarvoor tekent",
          items: [
            "Jij keurt goed wat er gebouwd of hersteld wordt, voordat AI een regel schrijft.",
            "Een engineer beoordeelt elke wijziging voordat hij live gaat.",
            "Wie repareert, test niet. De hertest doet een andere engineer van Sideline dan wie herstelde.",
          ],
        },
      ],
      incidents: {
        title: "Als er iets misgaat",
        table: {
          head: ["Ernst", "Eerste reactie", "Daarna"],
          rows: [
            ["Kritiek", "Binnen 4 uur", "Elke 2 uur een update"],
            ["Midden", "Binnen 8 uur", "Dagelijks een update"],
            ["Laag", "Binnen 1 werkdag", "In het volgende rapport"],
          ],
        },
        note: "Reactietijden gelden binnen kantoortijd: maandag tot en met vrijdag, 09:00–17:00 CET.",
      },
      verifiable: {
        title: "We meten én we bouwen. Daarom maken we het controleerbaar",
        description:
          "Een meting is een afgerond product. Je mag met het rapport naar een ander bureau. Elke scorecard vermeldt welk deel wij zelf bouwden of repareerden. En als er niets hoeft, zeggen we dat.",
      },
    },
    pricing: {
      title: "Je weet de prijs voordat we beginnen",
      text: "Wat je betaalt hangt af van de omvang van je software. In het gesprek van twintig minuten bepalen we je band. Daarna ligt het bedrag vast. Een geautomatiseerde pentest is goedkoper, maar kijkt alleen van buiten. Wij lezen ook de code, zoeken de oorzaak en lossen het op.",
      offerLabel: "Het aanbod · band Klein",
      offerTitle: "CodeGuard Start",
      offerItems: [
        "De meting: code lezen, applicatie testen, bouwstenen controleren",
        "Een herstelrapport: wat er gefixt moet worden, en in welke volgorde",
        "Een scorecard voor de directie en bewijs per bevinding",
        "Een bespreking van het rapport met je team",
        "Een risicoregister: wie welk risico accepteerde, en waarom",
        "Eén hertest na je herstel",
        "Drie maanden bewaken: elke wijziging gecontroleerd, elke week een scan",
        "Melding binnen vier uur bij een kritiek lek, binnen kantoortijd",
      ],
      guarantee: {
        label: "Onze garantie",
        text: "Herstellen wij het, dan testen we gratis opnieuw tot elk punt dicht zit. Herstel je zelf, dan zit één hertest in de meting.",
      },
      prices: [
        { label: "Architectuurtoets", text: "Vaste prijs, in het gesprek" },
        { label: "Punten oplossen", text: "Vaste prijs na de meting" },
        { label: "De oorzaak herstellen", text: "Vaste prijs, op basis van omvang" },
        { label: "Bouwen", text: "Vaste prijs na de begroting" },
        { label: "Care of Run", text: "Vast bedrag per maand" },
        { label: "Externe scan en gesprek", text: "Gratis" },
      ],
      bands: [
        {
          title: "Klein",
          description: "1 applicatie, tot 25 endpoints, tot 3 rollen, hooguit 1 koppeling.",
        },
        { title: "Middel", description: "Tot 3 codebases, tot 75 endpoints, tot 6 rollen." },
        { title: "Groot", description: "Meer dan dat, of bijzondere eisen." },
      ],
      bandsExtra: { label: "Meten en bewaken", text: "Na het gesprek" },
      bandsNote: "De bedragen per band volgen. Tot die tijd hoor je je prijs in het gesprek.",
    },
    faqTitle: "Vragen",
    faqs: [
      {
        question: "We meten én jullie bouwen. Is dat niet tegenstrijdig?",
        answer:
          "Het kan, daarom zijn we er open over. Je mag met het rapport naar een ander. Elke scorecard vermeldt wat wij zelf bouwden.",
      },
      {
        question: "Waarom niet een gespecialiseerd securitybureau?",
        answer:
          "Dat kan. Wij zijn gericht op de fouten die AI maakt, doen code en buitenkant in één meting, en lossen het ook op.",
      },
      {
        question: "Krijgen we niet honderd meldingen?",
        answer:
          "Nee. Elke bevinding krijgt een ernst en een oplossing. Wat geen risico is, rapporteren we niet.",
      },
      {
        question: "Waar en door wie wordt onze code bekeken?",
        answer:
          "Door ons vaste team in Islamabad, Pakistan. Wie je code inziet, staat met naam in de opdrachtbevestiging. Wat er met je code en data gebeurt, leggen we per klant vast, ook voor de AVG. Toegang vervalt als het traject klaar is.",
      },
      {
        question: "Een AI-pentest is veel goedkoper. Waarom zou ik meer betalen?",
        answer:
          "Een geautomatiseerde pentest test je applicatie van buiten en levert een lijst. Wij lezen ook de code, laten zien welke bevindingen uit één oorzaak komen en lossen ze op. Zoek je alleen een vinkje, dan is zo'n test prima.",
      },
      {
        question: "Hoe lang duurt een meting?",
        answer:
          "Voor de band Klein drie weken. Bij grotere software spreken we het af in het gesprek.",
      },
      {
        question: "Vervangt dit een pentest?",
        answer:
          "Een gerichte pentest zit in de meting. Eist je klant een verklaring van een externe partij, dan kan dat op verzoek.",
      },
      {
        question: "Zijn we hiermee klaar voor NIS2?",
        answer:
          "Nee, de wet vraagt meer dan veilige software. Wel kun je aantonen dat je software veilig is, ook aan klanten die onder NIS2 vallen.",
      },
    ],
    scanBlock: {
      eyebrow: "Gratis externe scan",
      title: "Wat ziet een hacker als hij naar jouw software kijkt?",
      text: "Binnen twee werkdagen krijg je de uitkomst in gewone taal, zonder dat je ons toegang tot je code geeft.",
      button: "Vraag de gratis scan aan",
    },
    talkText:
      "Plan een gesprek van twintig minuten met Paul. Daarna weet je in welke prijsband je valt en wanneer we kunnen starten.",
    capacityNote: "We starten maximaal [TODO: content from client – aantal] metingen per maand.",
  },
  en: {
    hero: {
      title: "Your biggest customer asks if your software is secure. Can you prove it?",
      lead: "We assess your software from the inside and the outside, fix what is wrong and keep watching it afterwards. You get a report you can forward to your customer, your investor or your auditor. Fixed price, agreed up front.",
      primary: "See what a hacker sees",
      secondary: "Or book a 20-minute call",
      note: "Free external scan. No access to your code. In your inbox within two working days.",
      altPrompt:
        "No questionnaire, but an old system holding you back or an idea that needs building?",
      altLink: "Read how we build",
    },
    sectionNav: [
      { label: "The problem", id: "probleem" },
      { label: "How it works", id: "werkt" },
      { label: "Fixing", id: "herstel" },
      { label: "Agreements", id: "afspraken" },
      { label: "Pricing", id: "prijs" },
    ],
    scanNavLabel: "Free scan",
    moments: {
      title: "Three moments when you need to be able to show it",
      items: [
        {
          title: "Your biggest customer's questionnaire",
          text: 'A big contract is waiting on a completed security questionnaire. "Our code is tested" is something you need to back up, not just write down.',
        },
        {
          title: "The investor looking at your code",
          text: "In due diligence every gap becomes a question, a condition or a lower price. Better that you find it first.",
        },
        {
          title: "The customer that falls under NIS2",
          text: "They have to check their suppliers. You are one of those suppliers.",
        },
      ],
      footer: "Stuck with an old system, or want something new built without an open-ended bill?",
      footerLink: "Start here",
    },
    read: {
      eyebrow: "CodeGuard",
      title: "Who has actually read your code?",
      text: "AI writes your software faster than anyone can review it. The code looks clean and does what you asked. The mistakes are in what you didn't ask. Nobody sees them, until a customer, an investor or a hacker finds them.",
      examples: [
        {
          code: snippets.idor,
          title: "Anyone can open someone else's invoices",
          text: "Nobody checks who requests the page. Customer A sees customer B's invoices by changing one digit.",
        },
        {
          code: snippets.package,
          title: "A component that didn't exist",
          text: "AI invents the name of a package. A hacker registers that name, and your software installs their code.",
        },
        {
          code: snippets.secret,
          title: "The password is in the code",
          text: "Handy while building. Afterwards readable for anyone who ever had access to the code.",
        },
      ],
      disclaimer: "The examples are illustrations, not findings at a customer.",
    },
    process: {
      title: "From free scan to proof",
      text: "Think of a car. You have it inspected, you have repaired what failed, and then it goes back regularly for checks and maintenance. We do that for software.",
      steps: [
        {
          title: "Free external scan",
          meta: "2 working days",
          text: "You see what a hacker sees from the outside. You don't have to give us any code.",
        },
        {
          title: "Call",
          meta: "20 minutes",
          text: "You hear which price band you fall in, what it costs and when we can start.",
        },
        {
          title: "The assessment",
          meta: "From 3 weeks",
          text: "We read your code, test your application and check every component. A larger platform takes longer; you'll hear how long in the call.",
        },
        {
          title: "You choose the route",
          meta: "Afterwards",
          text: "You get a remediation report. You fix it yourself or have us do it. Then we test whether every issue is closed.",
        },
      ],
      nothingNote: "Nothing needs doing? Then we say so, and you only pay for the assessment.",
      teamCost: {
        label: "What it costs your team",
        text: "One hour to give us access, one hour to go through the report. We do the rest.",
      },
    },
    proof: {
      title: "No opinions, just proof",
      points: [
        {
          title: "One page for management.",
          text: "Your score on security, components, quality and configuration.",
        },
        {
          title: "Proof for every finding.",
          text: "Where it is, how serious it is and how to fix it.",
        },
        {
          title: "Your own team can reproduce it.",
          text: "So you can check our work without us.",
        },
        {
          title: "A retest by someone else.",
          text: "Whoever fixes it never tests their own work.",
        },
        {
          title: "Symptom or cause.",
          text: "The report tells you which findings can be fixed one by one, and which come from the same cause.",
        },
        {
          title: "If it can't be proven, you don't get it.",
          text: "Every finding comes with a test you can repeat yourself.",
        },
      ],
      scorecard: {
        label: "Scorecard example · fictional",
        rows: [
          { label: "Security", verdict: "Insufficient" },
          { label: "Packages", verdict: "Insufficient" },
          { label: "Quality", verdict: "Sufficient" },
          { label: "Configuration", verdict: "Moderate" },
        ],
        findings: [
          "Critical · Customer A can request customer B's invoices by changing a number in the address bar.",
          "High · The forgotten-password form lets you take over someone else's account.",
        ],
      },
      realFinding: {
        label: "A real finding, anonymised",
        text: "Location, severity, fix and the proof that it is closed",
      },
    },
    modules: {
      title: "You always start by assessing. Then you choose what you need",
      items: [
        {
          title: "Assess",
          text: "We read your code, run targeted attacks on your application and check every component. Three weeks for a small application.",
          deliverable:
            "You get: a scorecard, proof for every finding, a remediation report that says what can be fixed one by one and what comes from a single cause, and a risk register.",
        },
        {
          title: "Fix",
          text: "We fix the findings: one by one, or at the root cause. Or you do it yourself.",
          deliverable:
            "You get: fixed findings with proof for each one. Then our test team checks that everything is closed, whoever did the fixing.",
        },
        {
          title: "Watch",
          text: "One of our engineers reviews every change before it goes live, and the whole system every week. We report; we change nothing ourselves.",
          deliverable:
            "You get: an alert within four hours, during office hours, for a critical vulnerability, and a monthly report.",
        },
        {
          title: "Care",
          text: "We carry out what Watch flags, and keep your software up to date with updates and small improvements.",
          deliverable: "You get: software that keeps up, even without your own development team.",
        },
        {
          title: "Run",
          text: "We keep the environment running: we monitor that everything works, make backups, scale up and resolve outages. We don't touch the code.",
          deliverable: "You get: an application that stays online, with fixed response times.",
        },
      ],
      why: {
        label: "Why Watch starts right after the assessment",
        text: "The assessment is a snapshot. The next day people build again, and the snapshot is out of date. The fixes themselves also need checking. And every week new vulnerabilities appear in components your software already uses.",
      },
      combined: {
        label: "Watch, Care, Run",
        text: "Watch looks, Care repairs, Run keeps it running. Care and Run are only available together with Watch: our work then goes live, and someone else needs to look at it.",
      },
      comboTitle: "Which combination fits you?",
      combos: {
        head: ["Option", "For whom", "Modules"],
        rows: [
          [
            "Assess only",
            "You want to know where you stand, because a customer or investor is asking.",
            "Assess, with one retest",
          ],
          [
            "Assess and watch",
            "You have your own team that fixes and keeps building.",
            "Assess, Watch",
          ],
          [
            "Assess, fix and watch",
            "You have a team, but not the time or knowledge to fix everything.",
            "Assess, Fix, Watch",
          ],
          [
            "Everything around the code",
            "You don't have your own development team.",
            "Assess, Fix, Watch, Care",
          ],
          [
            "Tackle the root cause",
            "Nobody dares to change anything in your software any more.",
            "Assess, root-cause fix, Watch",
          ],
          [
            "Test sustainability",
            "You doubt whether your software can handle growth.",
            "Assess, architecture review, possibly rebuild",
          ],
        ],
      },
      runNote:
        "Nobody for hosting, backups and outages? Then add Run, to any option that includes Watch. For example if you keep building with Lovable yourself: Assess, Watch and Run.",
      devNote:
        "For your developers: Watch hooks into every pull request. One of our engineers reviews what the tools flag: what is a real risk and what is noise. Already using Snyk, Sonar or Aikido? They keep running. Your team decides what gets merged.",
    },
    routes: {
      title: "Fix the symptoms, fix the cause, or rebuild",
      text: "A retest tells you whether a hole is closed. Not why it was there. When many findings come from the same cause, they keep coming back until you deal with that cause. Your remediation report tells you which of the three routes fits.",
      followsLabel: "Follows from",
      doneLabel: "Done when",
      items: [
        {
          title: "Fix the findings",
          text: "Each finding on its own. For problems you can fix without knowing how they came about.",
          follows: "The assessment",
          done: "The list is empty",
        },
        {
          title: "Fix the root cause",
          text: "Often ten findings are one problem: for example, nobody ever designed who is allowed to see what. Then we repair the structure, not the symptoms.",
          follows: "The assessment",
          done: "Your team can carry on by itself again",
        },
        {
          title: "Rebuild",
          text: "When the structure itself won't hold. We rebuild for a fixed price; what it does and how it looks stay the same.",
          follows: "The architecture review",
          done: "The new system is live",
        },
      ],
      architecture: {
        eyebrow: "The architecture review",
        title: "Will your software hold up as it grows?",
        text: "A security assessment says nothing about how your software is built. This review does: how it has changed over time, whether you can see what happens in production, whether it can scale, and how dependent you are on one vendor. You get a verdict on its sustainability and a list of what comes first.",
        why: {
          label: "Why a separate review",
          text: "We build too. So advice to rebuild must be backed up as well as a technical finding. Without this review it is an opinion. And if we recommend a technology, the report says why, even if it isn't the one our team works in.",
        },
        note: "We only do this review when there is doubt about the structure. Usually it isn't needed.",
      },
    },
    tools: {
      title: "Already have a tool or a security firm? Keep them",
      text: "A tool helps your team work more carefully. We check the result, against a standard that doesn't come from your own team.",
      table: {
        head: ["What you already have", "What it does", "What we add"],
        rows: [
          [
            "A checking tool in your build process",
            "Checks every AI change against your own rules",
            "We also assess what is already there, and test the running application",
          ],
          [
            "An automated attack platform",
            "Maps your external surface",
            "They find the hole. We find why it is in the code, and close it",
          ],
          [
            "A traditional security firm",
            "A pentest as a snapshot",
            "Continuous, focused on AI code, for a fixed price. And we fix it",
          ],
        ],
      },
      note: {
        title: "What we deliberately don't do.",
        text: "No dashboard for AI costs, no continuous scan of everything you have online. We do one thing well: software built with AI.",
      },
    },
    agreements: {
      title: "What we promise is on paper. Before we start",
      text: "For a small job just as much as for a large one.",
      groups: [
        {
          title: "Your code and your data",
          items: [
            "Never used to train AI.",
            "Only in environments you approve.",
            "You see who has access, with which tools, and when that access expires.",
            "Whoever views your code is named in the order confirmation.",
          ],
        },
        {
          title: "Who signs off on what",
          items: [
            "You approve what gets built or fixed, before AI writes a line.",
            "An engineer reviews every change before it goes live.",
            "Whoever fixes doesn't test. The retest is always done by someone else.",
          ],
        },
      ],
      incidents: {
        title: "If something goes wrong",
        table: {
          head: ["Severity", "First response", "Afterwards"],
          rows: [
            ["Critical", "Within 4 hours", "An update every 2 hours"],
            ["Medium", "Within 8 hours", "A daily update"],
            ["Low", "Within 1 working day", "In the next report"],
          ],
        },
        note: "Response times apply within office hours: Monday to Friday, 09:00–17:00 CET.",
      },
      verifiable: {
        title: "We assess and we build. That's why we make it verifiable",
        description:
          "An assessment is a finished product. You may take the report to another agency. Every scorecard states which part we built or fixed ourselves. And if nothing needs doing, we say so.",
      },
    },
    pricing: {
      title: "You know the price before we start",
      text: "What you pay depends on the size of your software. In the 20-minute call we set your band. After that the amount is fixed. An automated pentest is cheaper, but only looks from the outside. We also read the code, find the cause and fix it.",
      offerLabel: "The offer · band Small",
      offerTitle: "CodeGuard Start",
      offerItems: [
        "The assessment: reading code, testing the application, checking components",
        "A remediation report: what needs fixing, and in which order",
        "A scorecard for management and proof for every finding",
        "A walkthrough of the report with your team",
        "A risk register: who accepted which risk, and why",
        "One retest after your fixes",
        "Three months of Watch: every change checked, a scan every week",
        "Alert within four hours for a critical vulnerability, during office hours",
      ],
      guarantee: {
        label: "Our guarantee",
        text: "If we fix it, we retest for free until every issue is closed. If you fix it yourself, one retest is included in the assessment.",
      },
      prices: [
        { label: "Architecture review", text: "Fixed price, in the call" },
        { label: "Fix the findings", text: "Fixed price after the assessment" },
        { label: "Fix the root cause", text: "Fixed price, based on size" },
        { label: "Build", text: "Fixed price after the estimate" },
        { label: "Care or Run", text: "Fixed amount per month" },
        { label: "External scan and call", text: "Free" },
      ],
      bands: [
        {
          title: "Small",
          description: "1 application, up to 25 endpoints, up to 3 roles, at most 1 integration.",
        },
        { title: "Medium", description: "Up to 3 codebases, up to 75 endpoints, up to 6 roles." },
        { title: "Large", description: "More than that, or special requirements." },
      ],
      bandsExtra: { label: "Assess and watch", text: "After the call" },
      bandsNote: "The amounts per band will follow. Until then you hear your price in the call.",
    },
    faqTitle: "Questions",
    faqs: [
      {
        question: "You assess and you also build. Isn't that a conflict?",
        answer:
          "It can be, which is why we are open about it. You may take the report to someone else. Every scorecard states what we built ourselves.",
      },
      {
        question: "Why not a specialised security firm?",
        answer:
          "You can. We focus on the mistakes AI makes, cover code and external surface in one assessment, and fix it too.",
      },
      {
        question: "Won't we get a hundred alerts?",
        answer: "No. Every finding gets a severity and a fix. What isn't a risk, we don't report.",
      },
      {
        question: "Where and by whom is our code reviewed?",
        answer:
          "By our dedicated team in Islamabad, Pakistan. Everyone who sees your code is named in the engagement letter. How your code and data are handled is agreed per client, GDPR included. Access ends when the engagement ends.",
      },
      {
        question: "An AI pentest is much cheaper. Why pay more?",
        answer:
          "An automated pentest tests your application from the outside and gives you a list. We also read the code, show which findings share one cause, and fix them. If all you need is a box ticked, that kind of test is fine.",
      },
      {
        question: "How long does an assessment take?",
        answer: "Three weeks for the Small band. For larger software we agree it in the call.",
      },
      {
        question: "Does this replace a pentest?",
        answer:
          "A targeted pentest is part of the assessment. If your customer demands a statement from an external party, we arrange it.",
      },
      {
        question: "Does this make us NIS2-ready?",
        answer:
          "No, the law asks for more than secure software. But you can show that your software is secure, also to customers that fall under NIS2.",
      },
    ],
    scanBlock: {
      eyebrow: "Free external scan",
      title: "What does a hacker see when they look at your software?",
      text: "Within two working days you get the outcome in plain language, without giving us access to your code.",
      button: "Request the free scan",
    },
    talkText:
      "Book a 20-minute call with Paul. Afterwards you know which price band you fall in and when we can start.",
    capacityNote: "We start at most [TODO: content from client – number] assessments per month.",
  },
};
