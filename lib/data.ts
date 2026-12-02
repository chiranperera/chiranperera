/* Studio Site — project data. Each project owns an accent.
   hero img: a CSS background value, or null → use a labelled placeholder.
   FACTS ONLY: every number here was checked against its source on
   2 Dec 2026 (Sarisara git + docs, the live public site, the public
   99designs profile). Never add a claim without a source. */

/* A leader-line annotation on a tile: a marker dot at the anchor point (x,y)
   with a thin line to a label placed in a clear area (lx,ly) so it never
   covers content. All coords are % so they track any size. */
export type TileNote = { x: string; y: string; text: string; lx?: string; ly?: string };
/* cropY: window a full-page image — background-size 100%, position-y = cropY. */
export type GalleryItem = { src: string; label: string; portrait?: boolean; pos?: string; capPad?: string; cropY?: string; note?: TileNote };

/* A desktop + mobile screenshot shown side by side as one captioned unit.
   cropYDesktop/cropYMobile window a full-page image into each panel. */
export type DevicePair = { label: string; desktop: string; mobile: string; cropYDesktop?: string; cropYMobile?: string };

/* An alternating image/text "selling point" row (used on rich case studies). */
export type FeatureRow = {
  eyebrow: string;
  title: string;
  body: string;
  points?: string[];
  /* media omitted → the row renders text-only (used when a feature has no
     honest screenshot, e.g. a channel that isn't live yet). */
  media?: { label: string; src?: string; pos?: string; capPad?: string; cropY?: string; note?: TileNote };
};

/* A business pain point the client faced before the project (Overview). */
export type Pain = { problem: string; result: string };

/* Closing value pitch (e.g. "why a solar business should build this"). */
export type Pitch = {
  eyebrow: string;
  title: string;
  body: string[];
  points: string[];
};

/* ---- Process case study (Sarisara): one numbered step per stage of the
   work, each with its own copy, optional findings table, cards, list and
   real screenshots. Rendered by CaseStudy when `steps` is present. ---- */
export type StepFigure = { src: string; label: string; ratio?: "wide" | "phone" | "board" };
export type StepCard = { title: string; lines: string[] };
export type Step = {
  key: string;            // anchor + tab key
  tab: string;            // short tab label
  title: string;          // section heading (\n allowed)
  lead?: string;          // one-line answer, shown first
  body?: string[];
  findings?: { heard: string; changed: string }[];   // research → decision table
  cards?: StepCard[];     // role / stakeholder cards
  flow?: string[];        // numbered flow
  points?: string[];      // bullet list
  pains?: Pain[];
  note?: string;          // an honest limitation, shown in a muted box
  stats?: [string, string, string][];
  figures?: StepFigure[];
};

export type Project = {
  slug: string;
  num: string;
  title: string;
  cats: string[];
  year: string;
  accent: string;
  summary: string;
  role: string;
  client: string;
  clientLabel?: string;     // meta-bar key when the work isn't a client job (default "Client")
  timeline: string;
  stack: string[];
  img: string | null;       // work-card image
  cardPos?: string;         // work-card crop position (default "center"; e.g. "center 8%")
  heroImg?: string;         // case-study hero banner (falls back to img)
  heroImgMobile?: string;   // portrait hero crop for narrow screens
  liveUrl?: string;
  liveLabel?: string;       // label for the live link (default: the URL)
  status?: string;          // shown in the Live slot when there is no URL yet
  demo?: boolean;           // self-initiated concept work, not a client engagement
  buildNote?: string;       // Build section intro; falls back to the generic line
  designNote?: string;      // Design section intro (e.g. design-system summary)
  overview: string[];
  pains?: Pain[];           // Overview: the business problems before the project
  research: string;         // Research: the industry-standard / the gap
  researchOurs?: string;    // Research: the novel, effective solution we provided
  ai: string;
  aiHeadline?: string;
  features?: FeatureRow[];
  pitch?: Pitch;
  steps?: Step[];           // process case study (replaces the classic sections)
  stats: [string, string, string][];
  media?: {
    identity?: string;
    type?: string;
    homeDesktop?: string;
    homeMobile?: string;
    components?: string;
    design?: GalleryItem[];
    devicePair?: DevicePair;
    gallery?: GalleryItem[];
  };
};

/* ---- Public profiles a reviewer can use to confirm the work is mine. ---- */
export const LINKS = {
  ninetyNine: "https://99designs.com/profiles/chiranperera",
  ninetyNineAbout: "https://99designs.com/profiles/chiranperera/about",
  behance: "https://www.behance.net/chiran-perera",
  github: "https://github.com/chiranperera",
  sarisara: "https://sarisaralanka.com/",
  volt: "https://volt-solar-three.vercel.app/",
  /* Set on Vercel when ready — the site shows these only when they exist. */
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/chiranperera/",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
};

/* ---- 99designs — one combined entry (public profile, read 2 Dec 2026). ---- */
export const NINETY_NINE = {
  slug: "99designs",
  num: "03",
  title: "99designs",
  accent: "#FFFFFF",
  since: "8 June 2016",
  rating: "5.0",
  reviews: 21,
  contestsWon: 3,
  runnerUp: 12,
  oneToOne: 35,
  repeatClients: 2,
  categories: ["Logo design", "Web page design", "WordPress theme design", "Logo & social media pack", "Icon or button"],
  summary: "Client design work since 2016 — logos and brand identities, social media packs, web pages, WordPress themes and icons for small businesses, through design contests and one-to-one projects. Rated 5.0 from 21 client reviews.",
  /* Verbatim from the public profile, attributed exactly as shown there. */
  quotes: [
    { text: "Chiran was on point! The transition from idea to reality was smooth and quick. I imagined working on a logo would be time consuming, however he made it seem easy. Would work with him again in the future.", who: "rambit8", when: "reviewed almost 4 years ago" },
    { text: "we love the logo what Chiran Perera design for Us. it was pleasure to work with him. We will work with him about our Website soon. 5 stars for him.", who: "arcleaningservices51", when: "reviewed over 3 years ago" },
    { text: "Exceptional quality", who: "deliIx", when: "reviewed almost 4 years ago" },
  ],
  behanceNote: "13 projects · 1,129 views",
};

/* One list for every place the three pieces of work are shown. */
export type WorkItem = { slug: string; num: string; title: string; kicker: string; summary: string; tags: string[]; img?: string; badge?: string; external?: { href: string; label: string } };

const L = (f: string) => `url('/assets/sarisara/live/${f}.webp')`;

export const PROJECTS: Project[] = [
  {
    slug: "sarisara-lanka", num: "01", title: "Sarisara\nLanka",
    cats: ["UX research", "UX/UI", "Design system", "Build", "AI automation"], year: "Jan 2025 – present", accent: "#7700FF",
    summary: "A two-sided travel platform for Sri Lanka. Licensed local guides build real multi-day trips from hotels, home stays and local experts; travellers see one clear price and book. I did the whole job — research, UX, design system, development and launch — with Claude (Anthropic) as my AI build partner.",
    role: "Founder · UX research · UX/UI · Design system · Development", clientLabel: "Own venture", client: "Sarisara Lanka",
    timeline: "Jan 2025 – present · live 11 Nov 2026",
    stack: ["Claude Design · Figma", "WordPress child theme", "PHP · MySQL · JavaScript", "Playwright + axe-core", "Schema.org JSON-LD · llms.txt", "Claude (Anthropic)"],
    liveUrl: "https://sarisaralanka.com/", liveLabel: "sarisaralanka.com",
    img: L("home-desktop"),
    heroImg: "url('/assets/sarisara/hero-banner.webp')",
    heroImgMobile: "url('/assets/sarisara/hero-mobile.webp')",
    overview: [],
    research: "",
    ai: "",
    stats: [["3,086", "", "Commits, Sep 2025 → Dec 2026"], ["411", "", "Browser test files"], ["374", "", "Money-check scripts"], ["384", "", "Custom icons"]],
    steps: [
      {
        key: "problem", tab: "Problem", title: "The\nproblem.",
        lead: "Sri Lanka's best trips are delivered by small hotels, home stays, licensed guides and local experts — and almost none of them can be found, compared or trusted from abroad.",
        body: [
          "They sell over WhatsApp and through travel agencies. A traveller cannot tell a licensed guide from an unlicensed one, gets quotes in a dozen formats, and has to pay a stranger with no protection. A partner has no control over how an agency lists them, and waits to be paid.",
          "The idea began in January 2025 as a hotel-offers website. Planning it showed me that a hotel is only one part of a trip, so it grew into whole itineraries built from partners who manage their own listings. Official start: 23 March 2025. Live: 11 November 2026.",
        ],
        pains: [
          { problem: "The best providers were invisible", result: "Small hotels, guides and hosts had no real storefront, so travellers abroad never found them." },
          { problem: "Trips were stitched together by hand", result: "Many separate chats and bank transfers — no single price and no confirmation trail." },
          { problem: "Prices were hidden inside packages", result: "The traveller could not see what went to whom, and the partner could not set their own price." },
          { problem: "Money went wrong quietly", result: "When a price or payout is wrong, nothing turns red on screen. Nobody knows until a hotel asks where its money is." },
        ],
      },
      {
        key: "research", tab: "Research", title: "Research &\ninsight.",
        lead: "I talked to the people who deliver the trips before I designed a single screen — and research changed four of my early assumptions.",
        body: [
          "I interviewed licensed national guides, tour drivers and chauffeur guides from my own network, and held a long interview with a National Tourist Guide Lecturer who has 30 years in the trade (April 2026). I benchmarked published prices of local and international tour operators, and read the Sri Lanka Tourism Development Authority (SLTDA) registration rules.",
        ],
        findings: [
          { heard: "Guides get too many low-budget, badly matched trips and struggle to earn a living.", changed: "The licensed guide builds and prices the trip, from live partner listings." },
          { heard: "When hotel prices are shown line by line, travellers compare each one with Booking.com and drop the enquiry. (30-year guide lecturer)", changed: "Travellers see trip-level subtotals, never per-person line prices." },
          { heard: "Agencies list a partner's services for them; the partner cannot change price or dates.", changed: "Every partner manages their own listing, price and availability calendar." },
          { heard: "The price benchmark showed a new platform cannot win on price alone.", changed: "Win on transparency: one clear price, locked when the deposit is paid." },
        ],
        points: [
          "Assumption: travellers build their own trip → Research: the guide builds it, the traveller asks for changes.",
          "Assumption: a 50/50 deposit → Changed to a 20% deposit and an 80% balance due 60 days before arrival.",
          "Assumption: rented apartments and houses fit → Rejected. Only hotels, villas, Home Stay Units and Heritage Homes are accepted.",
        ],
        note: "Not done yet: formal usability sessions with outside users. Before launch I tested every flow myself in a real browser and with automated browser tests. Sessions with the first real partners and travellers are next.",
      },
      {
        key: "users", tab: "Users", title: "Who it\nserves.",
        lead: "Four groups use one system, and each one sees only what it needs.",
        cards: [
          { title: "Traveller", lines: ["Sees trip pages, their own enquiries and bookings", "Asks for changes, approves any replacement, pays, reviews", "Never sees partner payouts or partner contact details"] },
          { title: "Licensed guide", lines: ["Builds and edits itineraries from live listings", "Proposes a replacement when a partner cannot serve", "Cannot see another partner's itinerary or contacts"] },
          { title: "Service partners", lines: ["Hotels, home stays, tourist drivers, activity hosts, local experts", "Own their listing, price and calendar; confirm or decline each booking", "Never see the traveller's phone or email"] },
          { title: "Sarisara team", lines: ["Checks every partner's licence and papers before they go live", "Approves each monthly pay run and settles claims", "Follows any booking from start to finish on one page"] },
        ],
        figures: [{ src: L("partners-desktop"), label: "Public page for partners — Become a Sarisarian", ratio: "wide" }],
      },
      {
        key: "flow", tab: "Flow", title: "The booking\nflow.",
        lead: "One flow from the first enquiry to every partner paid — designed so the price the traveller sees is the price they pay, and the price the partner set is the price they receive.",
        flow: [
          "The traveller finds a trip and sends an enquiry. A private page opens with a chat and the itinerary.",
          "The guide customises the trip. Every save re-prices it on the server from each partner's calendar.",
          "The guide approves. The price is frozen and the traveller has 48 hours to pay.",
          "The traveller pays a 20% deposit. Services and dates lock.",
          "Every partner is asked to confirm. A reminder goes at 24 hours; after 48 hours that one service is replaced — only after the traveller approves.",
          "The 80% balance is due 60 days before arrival.",
          "After the trip there is a 14-day window for any claim.",
          "Partners are paid in one monthly pay run on the 25th, after an admin approves it, and press “Confirm receipt”.",
        ],
        figures: [{ src: "url('/assets/sarisara/feature-pipeline.webp')", label: "The money flow, drawn for partners", ratio: "board" }],
      },
      {
        key: "system", tab: "Design system", title: "The design\nsystem.",
        lead: "Before redesigning a single page I built the Sarisara Lanka Design System, so every screen — traveller, partner and admin — looks and behaves like one product.",
        points: [
          "One palette: violet #7700FF, green #30B300, gold #FFB700, navy #090920, red #FF0A1F. Contrast pairs documented to WCAG AA.",
          "Google Sans across the site; DM Sans only in emails and PDFs, because email apps cannot load Google Sans.",
          "384 custom icons in 25 groups, all on one 24 px grid with one 1.3 px stroke. No icon is ever drawn twice.",
          "One section card, pill buttons, and Sarisara's own date picker, dropdowns and message boxes — never the browser's defaults or pop-ups.",
          "Tabs, filters and steps change in place, without reloading the page.",
          "A “look before you build” rule: every new screen is checked against the reference pages first.",
          "The brand around it: the name, the logo, the voice (“Become Sri Lankan”), the editorial look of The Sarisara Journal, and social post templates for Facebook and Instagram in the same style.",
        ],
        figures: [
          { src: "url('/assets/sarisara/design-brand.webp')", label: "Design system board — first version, set in DM Sans", ratio: "board" },
          { src: "url('/assets/sarisara/design-icons.webp')", label: "Icon set — 384 icons, 25 groups", ratio: "board" },
        ],
      },
      {
        key: "builder", tab: "Builder", title: "The itinerary\nbuilder.",
        lead: "The guide's main tool: a day-by-day builder where every price comes from the partner's own calendar for the exact dates.",
        points: [
          "Add days, then hotels (room type and meal plan), activities, local experts and custom services.",
          "Each price is read on the server for those dates, per adult, child and infant. The browser never decides a price.",
          "Group size is set once, and every search shows only options that fit the group.",
          "Days can never gap or overlap. When they do, an “Auto Fix” button repairs the dates.",
          "Each day collapses to one line, so a 14-day trip stays readable.",
        ],
        figures: [{ src: L("builder-safe"), label: "Builder day card — partner prices hidden for privacy", ratio: "wide" }],
      },
      {
        key: "trip", tab: "Trip page", title: "The trip\npage.",
        lead: "What the traveller sees: the shape of the trip first, then one price for their dates and their group.",
        points: [
          "Photos, route, length and group size in the first screen.",
          "“At a glance” cards, then day by day, route, what is included, reviews and the guide.",
          "One price box — “Price for your dates and your group” — with subtotals, never per-person line prices.",
          "Sample trips carry a clear “Example” label so nobody books one by mistake.",
        ],
        figures: [
          { src: L("trip-desktop"), label: "Trip page — desktop", ratio: "wide" },
          { src: L("trip-mobile"), label: "Trip page — phone", ratio: "phone" },
          { src: L("place-mobile"), label: "Place page — phone", ratio: "phone" },
        ],
      },
      {
        key: "partners", tab: "Partners", title: "The partner\nside.",
        lead: "Partners run their own business on Sarisara, with as few steps as possible.",
        points: [
          "One Bookings section that works the same for every partner type.",
          "Confirm or decline a booking with one button.",
          "Their own price and availability calendar, with “change many days” for seasons.",
          "Earnings with a “Confirm receipt” step, so both sides agree the money arrived.",
          "A free public page for every partner. Partner phone numbers are never shown to travellers.",
        ],
        note: "The partner dashboard sits behind a login, so I show only the public pages that explain it to partners.",
        figures: [
          { src: L("guides-mobile"), label: "Page for licensed tour guides — phone", ratio: "phone" },
          { src: L("partners-mobile"), label: "Partner hub — phone", ratio: "phone" },
        ],
      },
      {
        key: "money", tab: "Money safety", title: "Money\nsafety.",
        lead: "When money goes wrong, nothing on the screen turns red. So I designed money safety as a feature, not an afterthought.",
        points: [
          "Every price is worked out on the server; a total sent from the browser is never trusted.",
          "The agreed price is locked at the deposit. All amounts are whole US dollars.",
          "A 14-day claim window, then one admin-approved pay run a month.",
          "A nightly check adds up the money from both sides of every booking.",
          "The cancellation policy page is generated from the live settings, so the words always match the rules.",
        ],
        body: [
          "On 3 September 2026 I ran the whole money-out chain for the first time: a test booking went from “trip finished” to every partner — hotel, guide, local expert and home stay — paid and confirming receipt. The run found 15 problems, and all 15 were fixed. In October 2026 I re-checked 157 written money and booking rules against the code.",
        ],
        figures: [{ src: L("policy-desktop"), label: "Cancellation policy, generated from live settings", ratio: "wide" }],
      },
      {
        key: "ai", tab: "AI", title: "AI and\nautomation.",
        lead: "AI and automation run inside the product, and AI was my build partner. In both, a person keeps the final say.",
        cards: [
          { title: "In the product", lines: [
            "Every public page carries an AI-readable fact card (Schema.org JSON-LD), plus a public llms.txt guide for AI assistants.",
            "An AI writer drafts card text from the listing's own facts and reports a missing fact instead of guessing. Prices, phone numbers and emails are blocked from every card in code.",
            "A partner help chat that also answers in Sinhala.",
            "An AI email helper answers simple questions as “the Sarisara Lanka team”. Anything about money, refunds, cancellations, complaints or legal matters waits for a person.",
            "Automated reminders for partner confirmations and balance payments, and bookkeeping (chart of accounts, trial balance, receipts) that can never stop a money action.",
          ] },
          { title: "In how I worked", lines: [
            "Claude (Anthropic) wrote most of the code, tests and documents under my direction: 3,054 of 3,086 commits carry a Claude co-author line (2 Dec 2026).",
            "I set the direction, made every product, money and policy decision, approved each design before it was built, and tested the result in a real browser.",
            "Every change follows one loop: reproduce the problem in a browser test, fix it, test again, check nothing else broke, then ship.",
            "More than 400 written documents record why each decision was made.",
          ] },
        ],
        figures: [{ src: "url('/assets/sarisara/feature-schema.webp')", label: "A trip page's AI-readable fact card (excerpt)", ratio: "board" }],
      },
      {
        key: "outcome", tab: "Outcome", title: "The\noutcome.",
        lead: "Sarisara Lanka has been live at sarisaralanka.com since 11 November 2026.",
        body: [
          "It is a new platform, so I do not have booking or partner numbers to show yet — and I will not invent them. What I can show is the work behind it, counted on 2 December 2026.",
        ],
        stats: [["3,086", "", "Commits, Sep 2025 → Dec 2026"], ["411", "", "Browser test files (Playwright)"], ["374", "", "Money-check scripts"], ["384", "", "Custom icons, 25 groups"]],
        points: [
          "Next: usability sessions with the first real partners and travellers.",
          "After that: the phone app for travellers, partners and the team.",
        ],
        figures: [
          { src: L("journal-desktop"), label: "The Sarisara Journal — live", ratio: "wide" },
          { src: L("home-mobile"), label: "Homepage — phone", ratio: "phone" },
        ],
      },
    ],
  },
  {
    slug: "volt-home-energy", num: "02", title: "VOLT Home\nEnergy",
    cats: ["Concept project", "UX/UI", "Web", "AI"], year: "2025", accent: "#E5FF03",
    summary: "Concept project (self-initiated): a home-battery brand and website with a prototype AI sizing assistant — designed and built from a blank page to explore how a high-trust, technical purchase can feel simple. Not client work.",
    role: "Concept · Strategy · Design · Build", clientLabel: "Project type", client: "Concept project (self-initiated)", timeline: "2025",
    demo: true,
    stack: ["HTML", "CSS", "Vanilla JS", "Lucide", "Vercel"],
    liveUrl: "https://volt-solar-three.vercel.app/", liveLabel: "Live demo",
    img: "url('/assets/volt/project-card-mobile-right.webp')",
    heroImg: "url('/assets/volt/project-card-project-page-banner.webp')",
    overview: [
      "This is a self-initiated concept project, not a client engagement. I designed and built VOLT Home Energy from a blank page — a direct-to-consumer brand for modular home batteries, hybrid inverters and solar. The brief was to make a category usually sold as engineering spec-sheets feel like a confident, modern consumer product, without watering down the technical detail buyers actually shop on.",
      "The interesting part was the tension: buyers compare LFP chemistry, continuous-kW figures and 20-millisecond switchover claims — and still want a brand they trust enough to bolt onto the wall. I did the whole job — research, brand language, design system, page architecture, copy, the sizing calculator and the assistant prototype — to do both at once.",
    ],
    pains: [
      { problem: "Questions wait for a callback", result: "In this category a buyer's question usually goes into a contact form and waits for a phone call — at the exact moment they are deciding." },
      { problem: "Sizing was a wall, not a doorway", result: "Working out which battery you need meant a form, a phone call and a week's wait. That friction killed momentum, and most visitors left before they ever saw a price." },
      { problem: "It read like a spec sheet, not a brand", result: "Like the rest of the category, the experience looked like engineering data — not a confident consumer product people trust enough to bolt onto their wall." },
    ],
    research: "Industry standard: every major player — Tesla Powerwall 3, FranklinWH, Enphase, Anker SOLIX, EcoFlow — leads with raw capacity and spec tables, backed by a contact form and a callback. The category competes on numbers; almost none make the decision feel effortless or answer a nervous first-time buyer in the moment they're hesitating.",
    researchOurs: "So I designed three things the category lacks: an on-page assistant that answers the nervous first-time questions, an appliance calculator that shows a system size in seconds, and a bill-based sizing flow. A 'start with one, stack as you grow' story turns a daunting purchase into a step-by-step one. All three are working prototypes in the live demo.",
    ai: "The signature feature is the VOLT Concierge — a sticky, on-page energy assistant that sizes a shopper's system from plain questions (\"will it power my home in an outage?\", \"how much can I save?\") without leaving the page. In the demo it is a scripted prototype: it runs in the browser on an authored conversation tree, makes no network calls, and says clearly that it is a demo. The point was to design and test the conversation, the hand-offs and the tone before any model is connected. I used Claude as a co-builder for research synthesis, copy drafts and component code against a strict design system.",
    aiHeadline: "Prototyping an assistant that sizes your system.",
    features: [
      {
        eyebrow: "Prototype · Conversation design",
        title: "An assistant that answers at the moment of doubt.",
        body: "The VOLT Concierge prototype answers the questions buyers actually ask — outage backup, savings, sizing — with quick-reply chips and free text, and hands over to booking an assessment. It is labelled as a demo inside the panel, so nobody mistakes it for a live service.",
        points: [
          "Conversation designed as a tree, then tested in the browser",
          "Quick-reply chips for the common paths, free text for the rest",
          "Private — runs in the browser, nothing is sent anywhere",
        ],
        media: { label: "VOLT AI Concierge", src: "url('/assets/volt/feature-concierge.webp')", pos: "right center", capPad: "8.6%" },
      },
      {
        eyebrow: "Interactive · Instant",
        title: "Tap your appliances. Size your battery.",
        body: "A visitor toggles their home's appliances and watches the recommended battery, solar and monthly cost update live — no form, no callback, just a confident system size in seconds. It turns the scariest part of the purchase, \"what do I actually need?\", into a 30-second self-serve answer.",
        points: [
          "Live battery + solar sizing as you toggle each load",
          "Shows the system, capacity and monthly cost on the spot",
          "Visitors self-qualify before they ever call",
        ],
        media: { label: "Home appliance calculator", src: "url('/assets/volt/feature-sizing.webp')" },
      },
      {
        eyebrow: "Prototype · Flow design",
        title: "Upload a bill. Get the right system.",
        body: "A three-step flow — your bill, your home, your quote — designed to replace the slow site-survey back-and-forth. In the demo the file never leaves the browser and the bill reading is simulated; the screen says that the AI reading belongs to a live version.",
        points: [
          "Three clear steps with visible progress",
          "Honest labelling of what is simulated",
          "A 'No bill?' path for people without one",
        ],
        media: { label: "Instant Sizer — bill upload", src: "url('/assets/volt/feature-leadcapture.webp')" },
      },
    ],
    stats: [["0", "", "Framework dependencies"], ["6", "", "Concept products"], ["3", "", "Working prototypes"], ["1", "", "Self-initiated concept"]],
    media: {
      // Direction & design grid — purpose-built design-system boards (Claude Design)
      design: [
        { src: "url('/assets/volt/design-identity.webp')", label: "Identity & hero" },
        { src: "url('/assets/volt/design-type.webp')", label: "Type specimen" },
        { src: "url('/assets/volt/design-components.webp')", label: "Component library" },
        { src: "url('/assets/volt/design-app.webp')", label: "App / mobile UI" },
      ],
      // homepage shown as one captioned device pair (desktop + mobile); the rest
      // of the screens live on the real site, linked from the Screens section.
      devicePair: { label: "Homepage — desktop & mobile", desktop: "url('/assets/volt/full-desktop.webp')", mobile: "url('/assets/volt/full-mobile.webp')" },
    },
  },
];

export const WORK: WorkItem[] = [
  {
    slug: "sarisara-lanka", num: "01", title: "Sarisara Lanka", kicker: "Spotlight case study · Jan 2025 – present",
    summary: "A live two-sided travel platform for Sri Lanka. I did the research, UX, design system, development and launch — with AI as my build partner.",
    tags: ["UX research", "UX/UI", "Design system", "Build", "AI"], img: "/assets/sarisara/live/home-desktop.webp",
    external: { href: LINKS.sarisara, label: "sarisaralanka.com" },
  },
  {
    slug: "volt-home-energy", num: "02", title: "VOLT Home Energy", kicker: "Concept project (self-initiated) · 2025",
    summary: "A home-battery brand with an on-page AI sizing assistant — designed and built from a blank page to show the pattern. Not client work.",
    tags: ["UX/UI", "Brand", "Prototype", "AI assistant"], img: "/assets/volt/project-card-project-page-banner.webp", badge: "Concept project",
    external: { href: LINKS.volt, label: "Live demo" },
  },
  {
    slug: "99designs", num: "03", title: "99designs", kicker: "Client design work · since 2016",
    summary: "Logos and brand identities, social media packs, web pages, WordPress themes and icons for small businesses. Rated 5.0 from 21 client reviews.",
    tags: ["Brand identity", "Logo", "Social media pack", "Web page", "WordPress theme", "Icons"],
    external: { href: LINKS.ninetyNineAbout, label: "Profile & reviews" },
  },
];

/* ---- How I work + skills. Written against what UX/UI expert roles ask for
   (e.g. micro1's public "UX/UI Expert" and "UI/UX Designer" listings:
   research, wireframes and prototypes, design systems, accessibility,
   usability evaluation and critique, AI fluency, clear written reasoning).
   Every line points at evidence a reviewer can open. ---- */
export const PROCESS: [string, string, string][] = [
  ["01", "Research", "Talk to the people who do the work. Interviews, price benchmarks, rules and regulations — then one written insight per decision."],
  ["02", "Define", "Roles, permissions, the data and the flow, written down before any screen. Who can see what, and who decides."],
  ["03", "Design", "Wireframes to high fidelity inside one design system. Every screen is approved before it is built."],
  ["04", "Prototype & test", "Working prototypes in the browser, then automated browser tests that reproduce a problem before it is fixed."],
  ["05", "Ship & evaluate", "Release, check the live result at desktop and phone width, and re-check the rules against what was built."],
];

export const SKILLS: { title: string; body: string; proof: string }[] = [
  { title: "UX research", body: "Interviews with licensed guides, drivers and a 30-year guide lecturer; competitor price benchmark; reading SLTDA regulations; turning findings into design decisions.", proof: "Sarisara · Research" },
  { title: "Wireframes, flows & prototypes", body: "User flows for four user groups, wireframes to high-fidelity screens, and working browser prototypes (a scripted AI assistant, a sizing calculator, a three-step flow).", proof: "Sarisara · Flow · VOLT" },
  { title: "Design systems", body: "A full system for Sarisara: tokens, components, rules and 384 custom icons in 25 groups on one 24 px grid.", proof: "Sarisara · Design system" },
  { title: "Accessibility", body: "WCAG AA contrast pairs documented; axe-core accessibility checks inside the browser tests; keyboard focus, skip links and reduced motion on this site.", proof: "Sarisara · this site" },
  { title: "Evaluation & design critique", body: "A 10-stage review of the whole booking journey, 157 written rules re-checked against what was built, and daily review of AI-written code and copy.", proof: "Sarisara · Money safety" },
  { title: "AI fluency", body: "Building with Claude (Anthropic) as a co-builder since 2025 — 3,054 of 3,086 commits — plus designing AI features with clear limits: what the AI may never do, and when a person decides.", proof: "Sarisara · AI" },
  { title: "Clear written reasoning", body: "More than 400 written documents record why each Sarisara decision was made — and the case study here is written to the same standard.", proof: "Sarisara · Research" },
  { title: "Brand, graphic & social design", body: "Logos and brand identities, social media packs, web pages and icons for small businesses on 99designs since 2016 (5.0 from 21 reviews). For Sarisara: the name, logo and voice, the editorial design of The Sarisara Journal, and social post templates.", proof: "99designs · Sarisara" },
];

export const TOOLS: [string, string][] = [
  ["Figma", "Design"], ["Claude Design", "Screens & systems"], ["Affinity", "Logo & vector"], ["HTML · CSS · JS", "Prototypes"],
  ["Next.js · React", "Front end"], ["WordPress · PHP", "Platforms"], ["Playwright · axe-core", "Testing"], ["Claude (Anthropic)", "AI partner"],
];

export const EXPERIENCE: { when: string; what: string; where: string; detail: string }[] = [
  { when: "Jan 2025 – present", what: "Founder · UX/UI designer · developer", where: "Sarisara Lanka", detail: "Researched, designed, built and launched a two-sided travel platform for Sri Lanka, plus its brand, editorial journal and social templates. Live since 11 November 2026." },
  { when: "Jun 2016 – present", what: "Freelance brand & web designer", where: "99designs", detail: "Logos and brand identities, social media packs, web pages, WordPress themes and icons for small businesses. 5.0 from 21 reviews; 35 one-to-one projects; 3 contests won, 12 times runner-up; 2 repeat clients." },
  { when: "2015 – 2022", what: "Web Production Officer", where: "HSBC", detail: "Primary role on the retail banking (RBWM) team, managing most of its websites; SharePoint website development; consultation for RBWM businesses during the move to the AEM platform; full-time video publishing; stakeholder management." },
  { when: "2012 – 2015", what: "Web Associate", where: "HSBC", detail: "Web content management across several sub-teams (GBM and RBWM): content management platforms, web standards and guidelines." },
];

/* From Chiran's own 2021 CV (docs/career/source/Chiran-Perera-Resume-WCM-2021.pdf)
   and his Coursera account (read 2 Dec 2026): the Google UX Design certificate
   is 5 of 8 courses — never write "certified". */
export const EDUCATION: { when: string; what: string; where: string; courses?: string[] }[] = [
  { when: "2009 – 2012", what: "BSc (Hons) in Information Technology", where: "Sri Lanka Institute of Information Technology (SLIIT)" },
  { when: "2007", what: "Diploma in ICT — Distinction", where: "IDM Nation's ICT Academy" },
  { when: "2021 –", what: "Google UX Design Professional Certificate (Coursera) — 5 of 8 courses completed", where: "Google", courses: [
    "Foundations of UX Design",
    "Start the UX Design Process: Empathize, Define and Ideate",
    "Build Wireframes and Low-Fidelity Prototypes",
    "Conduct UX Research and Test Early Concepts",
    "Create High-Fidelity Designs and Prototypes in Figma",
  ] },
];
