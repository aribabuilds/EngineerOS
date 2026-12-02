/**
 * All visible copy for the site, in one place (brief §0.4), so a German
 * version can be added later by mirroring this file. Copy is final: do not
 * reword. Never use em or en dashes in anything here.
 */

export type Accent = "pink" | "purple" | "blue" | "orange";

/** A heading split so the last part can render in gradient text. */
export type SplitHeading = { lead: string; accent: string };

export type Metric = { label: string; value: string; unit: string; dot: Accent };

export type TerminalLine = { text: string; kind: "cmd" | "ok" | "info" };

export const meta = {
  title: "Ariba Anjum · AI and process automation for SMEs",
  description:
    "I turn the manual, document-heavy work in your team into AI automation that people actually use. One person from first call to working system.",
  vountainTitle: "vountain case study · Ariba Anjum",
  vountainDescription:
    "From 15 to 30 minutes of typing to upload and confirm: an AI document workflow for vountain GmbH, from problem to working system.",
  offerCompareTitle: "Offer Compare · Ariba Anjum",
  offerCompareDescription:
    "Three messy venue offers in, one comparison a planner can trust out. The AI reads the documents, plain rules check every value.",
  briefpilotTitle: "BriefPilot · Ariba Anjum",
  briefpilotDescription:
    "Take a photo of an official German letter. The system reads it, pulls out sender, deadline and amount, and makes it a task. Every value links to the exact words it came from.",
  aboutTitle: "About · Ariba Anjum",
  aboutDescription: "Why one person can do all three: find the manual work, build the fix, and roll it out.",
  impressumTitle: "Impressum · Ariba Anjum",
  datenschutzTitle: "Datenschutz · Ariba Anjum",
};

export const shell = {
  statusBar: {
    home: "ariba://universe",
    tag: "AUTOMATION",
    nav: [
      { label: "/method", href: "/#method" },
      { label: "/proof", href: "/#proof" },
      { label: "/packages", href: "/#packages" },
      { label: "/about", href: "/about" },
      { label: "/contact", href: "/#contact" },
    ],
    city: "Siegen",
    availability: "open to projects",
    menu: "Menu",
  },
  skipToContent: "Skip to content",
  primaryCta: "Book a free 20-min process call",
  comingSoon: "Coming soon",
  footer: {
    mottoLead: "Clarity in the dark. Discipline in the work.",
    mottoAccent: "Delivery in the light.",
    identity: "Ariba Anjum · Siegen, Germany",
    links: { impressum: "Impressum", datenschutz: "Datenschutz", linkedin: "LinkedIn", email: "Email" },
  },
  notFound: { lead: "Lost in space. Back to", link: "ariba://universe" },
  comingSoonPage: "Content coming soon.",
};

export const home = {
  hero: {
    railLabel: "00_CORE",
    bootCommand: "> AUTOMATION.BOOT()",
    bootTagline: "---- AI and process automation for SMEs",
    terminalLabel: "~/ariba · bash",
    terminal: [
      { text: "$ automation-check --client=you", kind: "cmd" },
      { text: "  [✓] process mapped ............... day 2", kind: "ok" },
      { text: "  [✓] manual work costed ........... € / month", kind: "ok" },
      { text: "  [✓] automations ranked ........... by return", kind: "ok" },
      { text: "  [✓] written plan, top pick ....... day 5", kind: "ok" },
    ] as TerminalLine[],
    terminalDone: "$ ready to build.",
    h1: {
      lead: "Your team is still typing data out of documents. I automate it,",
      accent: "and make sure they use it.",
    } as SplitHeading,
    sub: "I find the manual work, write down exactly what to build, build the AI automation and roll it out with your team. One person, from the first call to a system your team actually uses.",
    secondaryCta: "watch_the_demo →",
    metrics: [
      { label: "BEFORE", value: "15-30", unit: "MIN / ASSET", dot: "blue" },
      { label: "FIELDS_RIGHT", value: "90%", unit: "VOUNTAIN", dot: "purple" },
      { label: "VALUES_CORRECT", value: "75/75", unit: "OFFER COMPARE", dot: "pink" },
      { label: "TIME_SAVED", value: "~5h", unit: "PER WEEK", dot: "orange" },
    ] as Metric[],
    changelogTitle: "CHANGELOG",
    changelogNote: "proof, newest first",
    changelog: [
      "offer-compare · 75 of 75 values correct",
      "briefpilot · a German letter in ~15 s",
      "vountain · approved by the co-founders",
      "grayhat · ~5 h/week reporting automated",
      "webmedia · 15+ projects delivered",
      "upwork · Top Rated, 100% job success",
    ],
  },

  cost: {
    eyebrow: "// 01_COST",
    railLabel: "01_COST",
    h2: "What is manual work costing you?",
    inputs: {
      people: "People doing it",
      hours: "Hours each per week",
      rate: "Hourly cost in €",
    },
    defaults: { people: 2, hours: 5, rate: 40 },
    weeks: 46,
    resultLead: "That is",
    resultTail: "a year spent copying data by hand. That is the budget an automation competes with.",
    note: "Based on 46 working weeks a year.",
  },

  method: {
    eyebrow: "// 02_METHOD",
    railLabel: "02_METHOD",
    h2: "One person, from problem to working system",
    intro:
      "Agencies pass your project from a salesperson to an analyst to a developer to a project manager. Something gets lost at every handoff. With me, the person who maps your process also builds the automation and rolls it out.",
    steps: [
      {
        n: "01",
        title: "Find and specify.",
        body: "I map how the work flows today, count what it costs, and write a plan everyone signs off before anything is built.",
        accent: "pink",
      },
      {
        n: "02",
        title: "Build.",
        body: "The system reads your documents and fills in the data. Every value shows where it came from. Anything it is unsure about goes to a person.",
        accent: "purple",
      },
      {
        n: "03",
        title: "Deliver and adopt.",
        body: "I roll it out, walk your team through it, send a written update every Friday, and check two weeks later that it is really being used.",
        accent: "blue",
      },
    ] as { n: string; title: string; body: string; accent: Accent }[],
    loopLabel: "run and improve, then the next process",
    checkTitle: "Automation you can check",
    checkItems: [
      "Every value shows its source.",
      "Unsure values go to a person, never straight into your system.",
      "You see test results on your own documents before anything goes live.",
    ],
  },

  proof: {
    eyebrow: "// 03_EXPLORED_WORLDS",
    railLabel: "03_PROOF",
    h2: "Built, tested, approved",
    worlds: [
      {
        title: "vountain GmbH · FinTech",
        accent: "blue",
        body: "Asset owners typed 15 to 30 minutes of data from official German documents. Now they upload and confirm.",
        chips: ["~20 fields per document", "90% correct", "3 months, idea to finished"],
        roleLabel: "My role:",
        role: "spotted the problem, pitched it to the co-founders, wrote the requirements, built and tested it.",
        link: { label: "read_case →", href: "/work/vountain" },
      },
      {
        title: "Offer Compare · Event planning",
        accent: "pink",
        body: "Three messy venue offers, in German and English, turned into one comparison a planner can trust.",
        chips: ["75 of 75 values correct", "0 of 86 planted errors got through", "~$0.12 per comparison"],
        link: { label: "read_case →", href: "/work/offer-compare" },
      },
      {
        title: "BriefPilot · Demo",
        accent: "purple",
        body: "Photograph an official German letter. Get what it says, what to pay and the deadline in plain English, in about 15 seconds.",
        chips: [],
        link: { label: "read_case →", href: "/work/briefpilot" },
        // Smaller second link to the live app; disabled ("Coming soon") while the URL is empty.
        tryLink: { label: "try_demo →", config: "liveUrl" },
      },
    ] as {
      title: string;
      accent: Accent;
      body: string;
      chips: string[];
      roleLabel?: string;
      role?: string;
      link: { label: string; href: string };
      tryLink?: { label: string; config: "liveUrl" };
    }[],
    more: [
      { name: "Grayhat:", text: "about 5 hours a week of project reporting automated, and used by the team." },
      { name: "Webmedia:", text: "15+ client projects delivered with written plans, weekly updates and clean handovers." },
    ],
  },

  packages: {
    eyebrow: "// 04_PACKAGES",
    railLabel: "04_PACKAGES",
    h2: "Start small. Scale what works.",
    items: [
      {
        name: "Automation Check",
        duration: "1 week",
        price: "€1,200",
        featured: false,
        items: [
          "A map of how the work flows today",
          "What the manual work costs you per month",
          "Automations ranked by return",
          "A written plan for the top pick",
        ],
        note: "If I don't find an automation worth more than €1,200 a year to you, you don't pay. The fee is credited to the Pilot if you book within 30 days.",
      },
      {
        name: "Automation Pilot",
        duration: "4 to 6 weeks",
        price: "from €5,500",
        featured: true,
        items: [
          "A signed-off plan with clear acceptance criteria",
          "A working automation, tested on your own documents",
          "A person checks anything the system is unsure about",
          "Rollout, team walkthrough and an adoption check after 2 weeks",
        ],
      },
      {
        name: "Run and Improve",
        duration: "monthly",
        price: "from €450 / month",
        featured: false,
        items: ["Monitoring and fixes", "A monthly report of time saved", "One improvement every month"],
      },
    ] as { name: string; duration: string; price: string; featured: boolean; items: string[]; note?: string }[],
    forLabel: "For",
    forText: "teams of 10 to 200 who copy data from documents, emails or forms by hand.",
    notForLabel: "Not for",
    notForText: "one-off scripts with no process behind them.",
  },

  missionControl: {
    eyebrow: "// 05_MISSION_CONTROL",
    railLabel: "05_MISSION_CONTROL",
    h2: "You will never wonder what is happening",
    items: [
      "A written proposal within 48 hours of our call",
      "Fixed scope, fixed price, no surprise invoices",
      "A written update every Friday: done, next, risks",
      "A shared board where you can see progress any time",
      "A handover document, so your team never depends on me",
    ],
    line: "This is how I ran 15+ client projects at Webmedia, where written plans and weekly updates replaced endless back-and-forth.",
  },

  signals: {
    eyebrow: "// 06_SIGNALS",
    railLabel: "06_SIGNALS",
    h2: "What the people I worked with say",
    quotes: [
      {
        quote:
          "“What stood out most was her ability to take ownership with very little guidance. … Ariba is genuinely dependable. Whatever she committed to arrived on time and at the agreed standard, and nobody ever had to follow up. … I would gladly work with Ariba again and recommend her without reservation.”",
        name: "Thomas Janeke",
        role: "Co-Founder and CFO, vountain GmbH",
        link: "thomas",
      },
      {
        quote:
          "“[She] immediately took ownership of several projects. … She helped me figure out how to break projects down into better phases and milestones, how to enhance existing documentation, make use of powerful scripts and automations that augmented my workflow. … Grayhat managed to ship a series of projects with her, some of them for Silicon Valley clients who value intense speed and unmatched quality.”",
        name: "Muhammad Usama Rashid",
        role: "AI Program Owner, CoPilot Innovations",
        link: "usama",
      },
    ] as { quote: string; name: string; role: string; link: "thomas" | "usama" }[],
    credentials: [
      "Google Data Engineering certificate",
      "Upwork Top Rated, 100% job success",
      "English (IELTS 7.5) and German",
    ],
  },

  questions: {
    eyebrow: "// 07_QUESTIONS",
    railLabel: "07_QUESTIONS",
    h2: "Questions buyers ask",
    items: [
      {
        q: "Is my data safe?",
        a: "Your documents are processed on EU-hosted services, only the fields we need are kept, and we sign a data processing agreement before I touch any personal data.",
      },
      {
        q: "What if it does not work on our documents?",
        a: "You see test results on your own documents before anything goes live. The Check comes with a money-back guarantee.",
      },
      {
        q: "Do you work in German?",
        a: "We talk in English. Your documents can be German, English or mixed; what I build handles both.",
      },
      {
        q: "Will it work with our tools?",
        a: "I build around the tools you already use. We confirm every connection during the Check.",
      },
      {
        q: "What happens after handover?",
        a: "You get documentation your team can run with. Run and Improve is optional.",
      },
      { q: "Who will I work with?", a: "Only me, from the first call to handover." },
    ],
  },

  launch: {
    eyebrow: "// 08_LAUNCH",
    railLabel: "08_LAUNCH",
    h2: "Find out what your manual work is costing you.",
  },
};

const thomasCase = {
  name: "Thomas Janeke",
  role: "Co-Founder and CFO, vountain GmbH",
};

export const vountain = {
  hero: {
    railLabel: "00_MISSION_LOG",
    bootCommand: "> MISSION_LOG.OPEN()",
    bootTagline: "---- case 01 / vountain GmbH, FinTech",
    terminalLabel: "~/vountain · bash",
    terminal: [
      { text: "$ open mission --client=vountain", kind: "cmd" },
      { text: "  [✓] problem spotted ............. manual entry", kind: "ok" },
      { text: "  [✓] pitched to co-founders ...... approved", kind: "ok" },
      { text: "  [✓] requirements written ........ ~20 fields", kind: "ok" },
      { text: "  [✓] built and tested ............ 90% right", kind: "ok" },
      { text: "  [i] timeline .................... 3 months", kind: "info" },
    ] as TerminalLine[],
    terminalDone: "$ ready.",
    h1: { lead: "From 15 to 30 minutes of typing to", accent: "upload and confirm." } as SplitHeading,
    sub: "vountain turns real-world assets like cars, instruments and artwork into digital tokens. Every asset owner had to type details from official German documents by hand. I spotted it, pitched a fix to the co-founder, specified it, built it and tested it.",
    metrics: [
      { label: "BEFORE", value: "15-30", unit: "MIN / ASSET", dot: "blue" },
      { label: "FIELDS", value: "20", unit: "PER DOCUMENT", dot: "purple" },
      { label: "ACCURACY", value: "90%", unit: "FIELDS RIGHT", dot: "pink" },
      { label: "TIMELINE", value: "3", unit: "MONTHS IDEA TO FINISHED", dot: "orange" },
    ] as Metric[],
    logTitle: "PIPELINE_LOG",
    logLabel: "simulated feed",
    log: [
      "✓ extract · fahrzeugbrief_0412.jpg · 94% → filled in",
      "→ route · rechnung_0388.jpg · 61% → person",
      "✓ extract · gutachten_violine_07.jpg · 88% → filled in",
      "↻ retry · kaufvertrag_0219.jpg · blurry scan",
      "✓ confirm · asset_0412 · owner confirmed",
      "✓ extract · zertifikat_kunst_33.jpg · 91% → filled in",
    ],
  },
  stages: [
    { id: "discover", label: "01 Discover" },
    { id: "analyse", label: "02 Analyse" },
    { id: "specify", label: "03 Specify" },
    { id: "deliver", label: "04 Deliver" },
    { id: "outcome", label: "05 Outcome" },
  ],
  stagesLabel: "Case stages",
  discover: {
    eyebrow: "// 01_DISCOVER",
    railLabel: "01_DISCOVER",
    h2: "The problem",
    body: "Every asset owner had to type about 20 fields from official German documents into a form by hand. It took 15 to 30 minutes per asset, typos slipped through, and every new asset meant more manual work.",
    startedTitle: "How it started:",
    started:
      "Nobody asked me to fix this. I noticed it, worked out what it was costing, and pitched a solution to the co-founder. They said yes.",
    stakeholders: [
      { who: "Asset owners", what: "no more typing from documents" },
      { who: "vountain team", what: "cleaner data, faster onboarding" },
      { who: "Co-founders", what: "more assets, same team" },
      { who: "Engineering", what: "fits the existing stack, GDPR-safe" },
    ],
  },
  analyse: {
    eyebrow: "// 02_ANALYSE",
    railLabel: "02_ANALYSE",
    h2: "Before and after",
    toggleLabel: "Show process",
    asIsLabel: "As-is",
    toBeLabel: "To-be",
    bottleneckLabel: "Bottleneck:",
    asIs: {
      steps: [
        { title: "Owner gathers official documents", note: "cars, instruments, artwork", kind: "plain" },
        { title: "Owner types every field by hand", note: "15 to 30 min per asset", kind: "bottleneck" },
        { title: "Typos and gaps reach the form", note: "fixed later, by hand", kind: "bottleneck" },
        { title: "Asset ready to tokenize", note: "slow start for every new asset", kind: "plain" },
      ],
      summary: "Every asset meant 15 to 30 minutes of typing from official documents.",
    },
    toBe: {
      steps: [
        { title: "Owner uploads document photos", note: "no typing", kind: "plain" },
        { title: "The system reads the fields", note: "about 20 per document", kind: "auto" },
        { title: "Each field gets a confidence score", note: "", kind: "auto" },
        { title: "Route by confidence", note: "below 70%: read again or a person; 70%+: filled in", kind: "auto" },
        { title: "Owner confirms", note: "unsure fields highlighted", kind: "plain" },
        { title: "Asset ready to tokenize", note: "", kind: "plain" },
      ],
      summary: "From 15 to 30 minutes of typing to upload and confirm, with a person still in the loop.",
    },
  },
  specify: {
    eyebrow: "// 03_SPECIFY",
    railLabel: "03_SPECIFY",
    h2: "The key decision",
    decision: [
      { label: "Options considered", value: "Fully automatic. A person checks everything. Route by confidence." },
      { label: "Chosen", value: "Route by confidence, at 70%", strong: true },
      {
        label: "Why",
        value:
          "Fully automatic was too risky for official documents. Checking everything by hand kept the old problem. Routing lets the system handle clear cases and sends unclear ones to a person.",
      },
      {
        label: "Trade-off accepted",
        value: "Some fields still need a person. Nothing is final until the owner confirms.",
      },
    ] as { label: string; value: string; strong?: boolean }[],
    threshold: {
      title: "Try the threshold",
      text: "Illustrative sample of 20 documents. Move the threshold and see where each one goes.",
      sliderLabel: "Confidence threshold",
      min: 40,
      max: 95,
      defaultValue: 70,
      sample: [96, 93, 90, 88, 85, 83, 81, 79, 77, 75, 73, 71, 68, 64, 61, 57, 52, 48, 43, 37],
      filledLabel: "Filled in, owner confirms:",
      personLabel: "Read again or a person checks:",
      insightLow: "Lower threshold: less manual work, but more risk of wrong data getting through.",
      insightHigh: "Higher threshold: safer, but more documents land back on someone's desk.",
      insightMid: "Around 70% is where we landed: clear cases flow, unclear ones get a person's eyes.",
    },
    story: {
      title: "User story",
      text: "“As an asset owner, I want my document fields filled in for me with the unsure ones highlighted, so that I confirm instead of typing everything.”",
      criteriaTitle: "Acceptance criteria",
      criteria: [
        "Given confidence below 70%, the document is read again or the field is flagged for a person.",
        "Given confidence of 70% or more, the field is filled in.",
        "Nothing is saved as final until the owner confirms.",
      ],
    },
  },
  deliver: {
    eyebrow: "// 04_DELIVER",
    railLabel: "04_DELIVER",
    h2: "Built with data protection in mind",
    chips: ["EU hosting", "no images stored", "only the fields needed are kept"],
    visualName: "vountain onboarding flow",
    // The walkthrough: steps copied word for word from Ariba's AI asset
    // onboarding demo. `start` is the second in the video where each step
    // begins, so the list can follow the video.
    walkthrough: {
      kicker: "AI asset onboarding",
      note: "Re-created walkthrough with a sample valuation report.",
      play: "Play the walkthrough",
      stepsLabel: "Walkthrough steps",
      steps: [
        {
          start: 0,
          title: "Listing a vintage car",
          body: ["Owners had to type every detail from a German valuation report by hand.", "That took 15 to 30 minutes per asset."],
          strong: "15 to 30 minutes",
        },
        {
          start: 3.0,
          title: "Now they just upload the report",
          body: ["The AI reads the document and finds the asset details on its own.", "Nothing to type."],
        },
        {
          start: 8.9,
          title: "Every field gets a confidence score",
          legend: [
            { label: "90% and up: sure", tone: "blue" },
            { label: "70 to 89%: likely right", tone: "orange" },
            { label: "Under 70%: not sure", tone: "pink" },
          ],
          body: ["The AI says how sure it is, so nobody has to blindly trust it."],
        },
        {
          start: 14.6,
          title: "How it decides",
          checks: [
            "Is the text clear and readable?",
            "Was it found in the right place?",
            "Does the format check out?",
            "Does it fit the other fields?",
            "How sure is the model itself?",
          ],
          rule: [
            { lead: "Under 70%:", text: "re-read once. Still unsure? Hand it to the owner.", tone: "pink" },
            { lead: "70% and up:", text: "accepted, then a final human check.", tone: "blue" },
          ],
          body: [],
        },
        {
          start: 21.3,
          title: "The owner fixes only what is flagged",
          body: ["2 fields instead of 10.", "Everything else is already filled in."],
          strong: "2 fields",
        },
        {
          start: 28.4,
          title: "A final human check",
          body: ["The owner sees the full listing and confirms it matches the documents before anything goes live."],
        },
        {
          start: 33.0,
          title: "Ta-da. Asset posted.",
          body: ["From 15 to 30 minutes of typing to upload, check, publish."],
          strong: "upload, check, publish",
        },
      ] as {
        start: number;
        title: string;
        body: string[];
        strong?: string;
        legend?: { label: string; tone: Accent }[];
        checks?: string[];
        rule?: { lead: string; text: string; tone: Accent }[];
      }[],
    },
  },
  outcome: {
    eyebrow: "// 05_OUTCOME",
    railLabel: "05_OUTCOME",
    h2: "The result",
    stats: [
      { value: "90%", text: "of fields right" },
      { value: "15-30 min", text: "of typing became upload and confirm" },
      { value: "3 months", text: "from idea to finished" },
    ],
    line: "The co-founders called it a win for both sides: less work for owners, faster onboarding for vountain.",
    quote:
      "“What stood out most was her ability to take ownership with very little guidance. … She delivered it fully documented and ready to integrate.”",
    quoteBy: thomasCase,
    smallPrint: "For technical readers: Azure OpenAI with a retrieval step, TypeScript, Docker, Bitbucket CI/CD.",
    closing: "Does your team retype data from documents?",
  },
};

export const offerCompare = {
  hero: {
    railLabel: "00_OVERVIEW",
    bootCommand: "> MISSION_LOG.OPEN()",
    bootTagline: "---- case 02 / Offer Compare, event planning",
    title: "Offer Compare",
    summary: {
      lead: "Three messy venue offers in, one comparison a planner can trust out.",
      rest: "The AI reads the documents, plain rules check every value.",
    },
    tags: ["AI document extraction", "Process automation", "Event operations", "German and English documents"],
    videoName: "Offer Compare walkthrough",
  },
  problem: {
    railLabel: "01_PROBLEM",
    h2: "The problem",
    paragraphs: [
      "When a company plans an offsite, venues send offers in every format. One sends a formal German PDF. One sends a friendly email. One sends a price table in two languages.",
      "Each one counts money differently. Some prices are net, some are gross. Some offers hide the cancellation terms in tiny footer text. Some promise terms “in the attachment” and the attachment never comes.",
      "A planner has to read every offer, copy the numbers into a sheet, work out the VAT, check the room sizes, and write back to ask what is missing. It is slow work, and one wrong number can cost real money.",
    ],
  },
  input: {
    railLabel: "02_INPUT",
    h2: "What goes in",
    intro: "Three sample offers for the same event: 40 people, 2 days, 1 night, mid-March.",
    columns: ["Offer", "Format", "What makes it hard"],
    rows: [
      [
        "Lake hotel",
        "Formal German PDF",
        "Net prices plus two VAT rates, staged cancellation fees, breakout rooms not confirmed",
      ],
      [
        "Berlin loft",
        "Informal English email",
        "No hotel rooms, AV “on request”, minimum spend, cancellation terms “attached” but missing",
      ],
      [
        "Country estate",
        "Price table, German and English",
        "Net and gross mixed in one table, one line with no basis at all, a total that doesn't add up, main room too small, terms in tiny footer text",
      ],
    ],
    imageAlt:
      "The three sample offers side by side: a formal German hotel PDF, an informal English email and a mixed-language price table, each marked as fictional sample data.",
  },
  automation: {
    railLabel: "03_AUTOMATION",
    h2: "What is automated, and what stays human",
    columns: ["Step", "Before", "With Offer Compare"],
    rows: [
      {
        step: "Read each offer and pull out the facts",
        before: "Planner reads and copies by hand",
        kind: "auto",
        lead: "Automated.",
        rest: "The AI reads the document and returns 25 fields, each with the exact sentence it came from",
      },
      {
        step: "Check every number against the document",
        before: "Planner re-reads, or trusts their copy",
        kind: "auto",
        lead: "Automated.",
        rest: "Code checks that each quote is really in the document and that the number is in the quote",
      },
      {
        step: "Work out net, gross and VAT",
        before: "Planner calculates by hand",
        kind: "auto",
        lead: "Automated.",
        rest: "Code uses only the VAT rates the offer states. If the offer doesn't say, it is flagged, never guessed",
      },
      {
        step: "Compare the offers for this event",
        before: "Planner builds a spreadsheet",
        kind: "auto",
        lead: "Automated.",
        rest: "One total per venue for 40 people, 2 days, 1 night, with every assumption listed",
      },
      {
        step: "Spot problems: wrong totals, rooms too small, missing terms",
        before: "Easy to miss",
        kind: "auto",
        lead: "Automated.",
        rest: "Flagged in red or amber on the screen",
      },
      {
        step: "Write to the venue with open questions",
        before: "Planner writes each email",
        kind: "draft",
        lead: "Drafted automatically,",
        rest: "in the language of the offer",
      },
      {
        step: "Decide, correct, and send",
        before: "Planner",
        kind: "human",
        lead: "Stays human.",
        rest: "The planner accepts or corrects values (every change is logged) and sends the email themselves",
      },
    ] as { step: string; before: string; kind: "auto" | "draft" | "human"; lead: string; rest: string }[],
  },
  how: {
    railLabel: "04_HOW_IT_WORKS",
    h2: "How it works",
    steps: [
      {
        title: "Read.",
        text: "The AI reads each document and returns every field with an exact quote from the text. Missing is a valid answer, so it doesn't guess.",
      },
      {
        title: "Check.",
        text: "Plain code checks every value: the quote must be in the document, the number must be in the quote, dates must be real dates, the total must match its line items.",
      },
      {
        title: "Compare.",
        text: "Code works out a gross total for this event per venue. If something is missing, the total says “incomplete” and names what is missing, instead of quietly leaving it out.",
      },
      {
        title: "Show.",
        text: "One screen with a status for every value: confirmed (green), check (amber), missing (grey), conflict with the brief (red). Click any value to see the sentence it came from.",
      },
      {
        title: "Follow up.",
        text: "For each venue, the open questions become a polite draft email in German or English. A person edits and sends it.",
      },
    ],
    screenshotAlt:
      "Comparison table of three venue offers. Each value has a coloured status dot. An open popover shows the source sentence for “35 seats” and a red conflict: the brief needs 40 seats.",
    closeupAlt:
      "Close-up of the open popover for “35 seats”: the source sentence from the offer, a green check that the quote was found in the document, and a red conflict because the brief needs 40 seats.",
    openFull: "Open the full screenshot ↗",
  },
  caught: {
    railLabel: "05_CAUGHT",
    h2: "What it caught in the sample offers",
    items: [
      { where: "Country estate:", text: "the stated total is 480 EUR more than the sum of its own line items.", tone: "orange" },
      { where: "Country estate:", text: "the main room seats 35, but the event needs 40.", tone: "pink" },
      {
        where: "Country estate:",
        text: "the AV price doesn't say if it is net or gross, so it is kept out of the total and the venue is asked.",
        tone: "orange",
      },
      { where: "Country estate:", text: "the offer expires in 2 days, shown in red as the decision deadline.", tone: "pink" },
      { where: "Berlin loft:", text: "no cancellation terms. The cost of cancelling shows as “unknown, ask supplier”.", tone: "orange" },
      { where: "Berlin loft:", text: "no hotel rooms. The total is marked incomplete and says a separate hotel is needed.", tone: "orange" },
      { where: "Lake hotel:", text: "breakout rooms are not confirmed, so the draft email asks for them.", tone: "orange" },
    ] as { where: string; text: string; tone: Accent }[],
  },
  tested: {
    railLabel: "06_TESTED",
    h2: "Tested, not promised",
    intro: "I checked the system against correct values I wrote by hand for all three offers.",
    columns: ["What was measured", "Result"],
    rows: [
      ["Fields read correctly", "75 of 75"],
      ["Wrong values marked as confirmed", "0"],
      ["Truly missing fields returned as missing (not guessed)", "15 of 15"],
      ["Planted errors that still looked confirmed", "0 of 86"],
      ["Time to read all three offers", "about 1 minute"],
      ["Model cost for all three offers", "about 0.12 USD"],
    ],
    plantedLabel: "Planted errors:",
    planted:
      "a clean result doesn't prove the checks work. So I took the real results and planted 86 typical mistakes, one at a time: a price 10% off, net and gross swapped, a wrong VAT rate, a date one day off, a wrong room count, text from another offer. None of them was marked as confirmed.",
    limitsLabel: "Honest limits:",
    limits:
      "these are three sample offers I designed, not real supplier mail. During testing the AI once left out one line of a price table. The check that every printed line is covered caught it, and I made that check permanent. The real test is a few hundred real offers.",
    shortLabel: "Short version:",
    short: "The AI reads, the rules decide.",
  },
  time: {
    railLabel: "07_TIME_SAVED",
    h2: "Time saved",
    measuredLabel: "What is measured:",
    measured: "the system reads and checks three offers in about one minute, for about 0.12 USD.",
    notMeasuredLabel: "What is not measured yet:",
    notMeasured:
      "how long a planner spends on the same offers by hand. That depends on the team and the offers, so I don't put a number on it.",
    noLongerLabel: "What a planner no longer does by hand:",
    noLonger:
      "copy prices from PDFs and emails into a sheet, work out VAT and gross totals, check room sizes and dates against the brief, find missing terms, and write the first draft of every follow-up email. The planner still reviews, decides and sends.",
    // Do not turn this into an hours-saved claim. If Ariba provides measured
    // numbers later, add them as "Measured on N real offers".
    howLabel: "How I would measure it with real offers:",
    how: [
      "Time the manual process on 20 to 30 real offers: reading, copying, calculating, writing back.",
      "Run the same offers through the system and time the planner's review.",
      "Report minutes per offer before and after, plus how many values the planner had to correct.",
    ],
  },
  data: {
    railLabel: "08_DATA",
    h2: "Data handling",
    items: [
      "Only the document text goes to the AI model. Email addresses and phone numbers are masked before it is sent.",
      "No raw AI responses are stored. Contact people are kept as name and role only.",
      "Every reviewer change is logged with time, field, old value and new value.",
      "Nothing is sent to a venue automatically.",
      "For production, I would use an EU-hosted model.",
    ],
  },
  built: {
    railLabel: "09_BUILT_WITH",
    h2: "Built with",
    text: "Python, a large language model for reading (switchable between providers), plain rule checks in code, an automated test suite and evaluation script, and a simple web interface for planners.",
    tools: ["Python", "Claude API", "pydantic", "pdfplumber", "Streamlit", "pytest"],
  },
  next: {
    railLabel: "10_NEXT",
    h2: "What's next",
    items: [
      "Read scanned offers (OCR).",
      "More formats, such as Excel quotes and emails with several attachments.",
      "Learn from planner corrections: every correction becomes a new test case.",
      "Measure planner time saved on real offers.",
    ],
  },
  cta: {
    h2: "Have offers like these piling up?",
    text: "I'd like to test this on real ones. 15 minutes is enough to see if it fits.",
  },
};

export const briefpilot = {
  hero: {
    railLabel: "00_MISSION_LOG",
    bootCommand: "> MISSION_LOG.OPEN()",
    bootTagline: "---- case 03 / BriefPilot, document understanding",
    h1: { lead: "A German letter in. What it says,", accent: "what to pay, by when." } as SplitHeading,
    sub: "Take a photo of an official German letter. The system reads it, pulls out sender, deadline and amount, and makes it a task. Every value links to the exact words it came from.",
    terminalLabel: "~/briefpilot · bash",
    terminal: [
      { text: "$ read --document=letter.png", kind: "cmd" },
      { text: "  [✓] photo quality checked ....... ok", kind: "ok" },
      { text: "  [✓] document type ............... tax office 99%", kind: "ok" },
      { text: "  [✓] key values found ............ 6 fields", kind: "ok" },
      { text: "  [✓] values traced to the scan ... 5 of 6, 1 unverified", kind: "ok" },
      { text: "  [✓] plain English summary ....... no advice found", kind: "ok" },
      { text: "  [✓] task created ................ due 2026-12-10, urgent", kind: "ok" },
    ] as TerminalLine[],
    terminalDone: "$ ready.",
    // Shown while siteConfig.briefpilot.evalResult is empty.
    metrics: [
      { label: "TIME_PER_LETTER", value: "~15", unit: "SECONDS", dot: "blue" },
      { label: "VALUES_TRACED", value: "5 of 6", unit: "SAMPLE LETTER", dot: "purple" },
      { label: "LETTER_TYPES", value: "8", unit: "RECOGNISED", dot: "pink" },
      { label: "AUTO_DELETE", value: "24", unit: "HOURS", dot: "orange" },
    ] as Metric[],
    // Replace the middle two once evaluation numbers are in the config.
    evalLabels: { correct: "EVAL_CORRECT", madeUp: "MADE_UP_VALUES" },
    sample: "Try it with a sample letter",
    upload: "Upload your own",
  },
  stages: [
    { id: "discover", label: "01 Discover" },
    { id: "analyse", label: "02 Analyse" },
    { id: "specify", label: "03 Specify" },
    { id: "deliver", label: "04 Deliver" },
    { id: "outcome", label: "05 Outcome" },
    { id: "your-version", label: "06 Your version" },
  ],
  stagesLabel: "Case stages",
  discover: {
    eyebrow: "// 01_DISCOVER",
    railLabel: "01_DISCOVER",
    h2: "The problem",
    lead: "Official letters hide the important parts.",
    paragraphs: [
      "German official letters are written in formal, legal language. The deadline sits in the middle of a paragraph. The amount is often something that “may” be charged, not something that will be.",
      "Miss one of these details and there are real consequences. A late fee, a lost appeal, a cancelled permit. So people read slowly, translate, read again, and still are not sure.",
    ],
    recognise:
      "Your team has the same problem with different paper. Invoices, offers, contracts and forms arrive every day. Someone reads each one, finds the few numbers that matter, and types them into another system by hand.",
  },
  analyse: {
    eyebrow: "// 02_ANALYSE",
    railLabel: "02_ANALYSE",
    h2: "Before and after",
    toggleLabel: "Show process",
    beforeLabel: "Before",
    afterLabel: "After",
    before: {
      heading: "Before: one person, one letter, many steps",
      steps: [
        { title: "Read the letter slowly, line by line.", note: "", kind: "plain" },
        { title: "Translate the formal German, word by word.", note: "", kind: "bottleneck" },
        { title: "Search the paragraphs for the deadline.", note: "", kind: "bottleneck" },
        { title: "Find the amount and work out if it is certain.", note: "", kind: "bottleneck" },
        { title: "Guess what you are actually asked to do.", note: "", kind: "bottleneck" },
        { title: "Type the date and task into a calendar or tool.", note: "", kind: "plain" },
      ],
      summary: "",
    },
    after: {
      heading: "After: three steps, and the person stays in charge",
      steps: [
        { title: "Take a photo or upload a PDF. If it is too blurry, the app asks for a retake.", note: "", kind: "auto" },
        {
          title: "Check only the values marked as unsure. One click shows their exact words on the scan.",
          note: "",
          kind: "auto",
        },
        {
          title: "Confirm the task. It already has the deadline and is marked urgent if it is close.",
          note: "",
          kind: "auto",
        },
      ],
      summary: "",
    },
  },
  specify: {
    eyebrow: "// 03_SPECIFY",
    railLabel: "03_SPECIFY",
    h2: "The decisions that make it trustworthy",
    decisions: [
      {
        title: "Decision 1: How sure is the system, and about what?",
        rows: [
          { label: "Options considered", value: "one confidence score for the whole document, or one score for each value." },
          { label: "Chosen", value: "a score for each value, shown as high, medium or low.", strong: true },
          { label: "Why", value: "a document can be mostly right with one wrong number. A single score hides exactly that number." },
          { label: "Trade-off", value: "more information on screen. So the scores are colour coded and read in one glance." },
        ],
      },
      {
        title: "Decision 2: Can you see where each value came from?",
        rows: [
          { label: "Options considered", value: "trust the reading, show the raw text only, or link each value to its words." },
          {
            label: "Chosen",
            value: "every value is linked to the exact words on the original scan. Click a field and they light up.",
            strong: true,
          },
          { label: "Why", value: "you should not have to trust the machine. You should be able to check it in one glance." },
          {
            label: "Trade-off",
            value:
              "matching takes extra work. German writes “250,00” where the system stores “250.00”, so dates and amounts need careful matching.",
          },
        ],
      },
      {
        title: "Decision 3: What happens when a value cannot be traced?",
        featured: true,
        rows: [
          { label: "Options considered", value: "drop it, show it as certain, or keep it and lower its score." },
          {
            label: "Chosen",
            value: "keep it, cap its score at 40% and label it “unverified”. Missing values stay empty and are never guessed.",
            strong: true,
          },
          {
            label: "Why",
            value:
              "a value that cannot be traced may still be right. Hiding it loses information, but showing it as certain is dishonest.",
          },
          { label: "Trade-off", value: "a person sometimes checks a value by hand. That is the point: the system tells you which one." },
        ],
        note: "The same rule covers impossible values. A deadline before the letter date is flagged and scored even lower, at 20%. The system never quietly corrects it.",
      },
      {
        title: "Decision 4: Where does the tool stop?",
        rows: [
          { label: "Options considered", value: "answer “what should I do?” freely, or explain only what the letter says." },
          {
            label: "Chosen",
            value: "explain only, using nothing but the letter's own text. A notice on every result says it gives no legal advice.",
            strong: true,
          },
          {
            label: "Why",
            value: "German law limits who may give legal advice. A tool that oversteps misleads people when it matters most.",
          },
          { label: "Trade-off", value: "some people want advice. The tool points them to the sender or a qualified advisor instead." },
        ],
        note: "Two checks enforce this limit. The system is told not to advise, and then its actual text is checked for advice phrases. If one slips through, a warning is shown. Nothing is hidden or rewritten.",
      },
    ] as {
      title: string;
      featured?: boolean;
      rows: { label: string; value: string; strong?: boolean }[];
      note?: string;
    }[],
  },
  deliver: {
    eyebrow: "// 04_DELIVER",
    railLabel: "04_DELIVER",
    h2: "How it works",
    resultTitle: "The result screen, explained",
    hotspotHint: "Select a numbered dot, or read the list.",
    hotspotsLabel: "Parts of the result screen",
    openFull: "Open the full screenshot ↗",
    stepsTitle: "What happens after you upload",
    steps: [
      { lead: "Check the photo.", text: "Too few words, or words too unclear? You get a retake request with photo tips." },
      {
        lead: "Read every word.",
        text: "The image is straightened and sharpened. Then every word is read with its position on the page.",
      },
      { lead: "Sort the document.", text: "The system names one of 8 letter types and shows how sure it is." },
      {
        lead: "Pull out what matters.",
        text: "Sender, letter date, deadline, amount, legal references and required actions.",
      },
      {
        lead: "Check each value.",
        text: "Each one is traced to its words. Simple rules catch impossible dates and negative amounts.",
      },
      {
        lead: "Explain and plan.",
        text: "A short plain English summary, checked for advice, plus a task list sorted by deadline.",
      },
    ],
    videoTitle: "Watch it read a sample tax office letter",
    videoName: "BriefPilot reading a sample tax office letter",
  },
  outcome: {
    eyebrow: "// 05_OUTCOME",
    railLabel: "05_OUTCOME",
    h2: "What was proven",
    // Accuracy is built from siteConfig.briefpilot.evalResult and only shown once it is filled in.
    accuracy: {
      label: "Accuracy",
      text: "The test set scores every field in five ways: correct, correctly empty, missed, wrong, or made up.",
    },
    stats: [
      { label: "Speed", text: "about 15 seconds from upload to result for a one-page sample letter." },
      {
        label: "Traceability",
        text: "on the sample tax office letter, 5 of 6 values were traced to their exact words. The sixth was clearly marked unverified.",
      },
      {
        label: "Deletion",
        text: "one click deletes the document, and the app checks it is really gone. Everything else is removed within 24 hours. No account is needed.",
      },
      { label: "Bad photos", text: "an unreadable photo gets a retake request, not a page of wrong text." },
      {
        label: "Manipulation",
        text: "text inside a document is treated as content, never as instructions. The output is checked again before you see it.",
      },
    ],
    built: "Built from scratch, alone, in four sprints.",
  },
  yourVersion: {
    eyebrow: "// 06_YOUR_VERSION",
    railLabel: "06_YOUR_VERSION",
    h2: "Swap the letter for your documents.",
    line: "The screen stays the same. Only the document changes.",
    rowLabels: { pulled: "Pulled out", flagged: "Flagged for a person", task: "Becomes a task", saved: "Time saved" },
    worlds: [
      {
        title: "Supplier invoices",
        accent: "blue",
        pulled: "sender, amount, due date, VAT.",
        flagged: "totals that do not add up, or values the system cannot trace.",
        task: "a payment task with the due date.",
        saved: "nobody retypes invoice details, and only unclear totals need a second look.",
      },
      {
        title: "Offers and quotes",
        accent: "pink",
        pulled: "price, validity date, conditions.",
        flagged: "terms that conflict or cannot be traced.",
        task: "a comparison, ready before the offer expires.",
        saved: "no more reading every offer side by side to find the numbers.",
      },
      {
        title: "Contracts and renewals",
        accent: "purple",
        pulled: "notice period, renewal date, cancellation terms.",
        flagged: "clauses that are ambiguous.",
        task: "a reminder well before the notice deadline.",
        saved: "no missed renewals, and no rereading whole contracts to find one date.",
      },
      {
        title: "Applications and onboarding forms",
        accent: "orange",
        pulled: "names, dates, ID numbers.",
        flagged: "fields that are missing or unclear.",
        task: "a new record created in your system.",
        saved: "no copying from forms into your tools, field by field.",
      },
    ] as { title: string; accent: Accent; pulled: string; flagged: string; task: string; saved: string }[],
    example: {
      label: "Example",
      title: "What manual reading costs",
      paragraphs: [
        "This is an example to apply to your own team, not a client figure.",
        "Two people each spend 5 hours a week reading and retyping documents. At €40 an hour, that is €18,400 a year.",
        "That is 2 people × 5 hours × €40 × 46 working weeks.",
        "Want your own number? Try the cost calculator on the home page.",
      ],
      link: { label: "try_the_calculator →", href: "/#cost" },
    },
    rulesTitle: "How I build every automation",
    rules:
      "Every automation I build uses the same three rules: show where each value came from, flag what is unsure, and let a person confirm.",
    closing: "Want this for your documents?",
  },
  smallPrint:
    "For technical readers: Next.js and TypeScript front end. Python, FastAPI and Pydantic back end. Tesseract OCR with word positions, OpenCV image cleanup and pypdfium2 for PDFs. Google Gemini by default, Anthropic Claude Sonnet 5.5 as an option. In-memory storage with a 24-hour purge. pytest, Playwright and GitHub Actions, with 248 automated backend tests.",
};

export const about = {
  eyebrow: "// ORIGIN_STORY",
  railLabel: "00_ORIGIN",
  h1: "Why one person can do all three",
  paragraphs: [
    "I'm Ariba. I started as a freelance developer, building web and mobile apps for clients in the UK, the Gulf and Pakistan.",
    "Then I moved to the other side of the table. As a business analyst I wrote the plans, and as a project manager I ran 15+ client projects for clients across the US, UK, Europe, Australia and the Gulf. I learned why projects fail: not because of the code, but because something gets lost between the people who understand the problem and the people who build the fix.",
    "So I started building the fixes myself. Today I take a process from the first conversation to a working system, without handing it to anyone else.",
    "I live in Siegen, Germany, and work with teams across Europe.",
  ],
  constellation: ["developer", "analyst", "project manager", "builder"],
  quote:
    "“[She] genuinely cares for your project, and does her best to figure out the best way to bring value to clients. … Her responsible and structured use of AI is something she taught me a lot of.”",
  quoteBy: { name: "Muhammad Usama Rashid", role: "AI Program Owner, CoPilot Innovations" },
  ctaRailLabel: "01_NEXT",
};

/** Shared visual-placeholder label (brief §8). */
export const assetSlot = { loading: "// visual loading from orbit" };
