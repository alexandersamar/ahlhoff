/**
 * English blog / news articles — the translation of `ARTICLES` in `blog.ts`.
 * Same order as `ARTICLES` (German ↔ English articles are mapped by array index); `category` keeps the
 * German value (the UI translates the label); dates, image paths and numbers are unchanged.
 */

import type { Article } from "@/lib/blog";

export const ARTICLES_EN: Article[] = [
  // de: handwerker-haushaltshilfe-steuern-sparen
  {
    slug: "tradespeople-household-services-save-tax",
    title: "Tradespeople and household help: how to save tax",
    category: "Privatpersonen",
    date: "2026-10-08",
    readingTime: 7,
    summary: [
      "20 % of the labour costs are deducted directly from your tax — not just from your income.",
      "Up to €1,200 for tradespeople and up to €4,000 for household services per year.",
      "Requirement: an invoice and payment by bank transfer — cash payments do not count.",
    ],
    excerpt:
      "Painting, gardening, a cleaner: many costs relating to your house or flat reduce your tax directly. We show what counts and what to look out for.",
    image: { src: "/images/blog/handwerker-haushaltshilfe-steuern-sparen.jpg", alt: "Tradesman painting a wall in a flat" },
    body: [
      {
        type: "p",
        text: "If you bring tradespeople or service providers into your household, you can claim part of the costs for tax purposes — and particularly effectively so: the tax reduction under § 35a EStG (German Income Tax Act) is deducted not from your income but directly from the income tax assessed. €1,000 of eligible costs therefore means €200 less tax, regardless of your personal tax rate.",
      },
      {
        type: "p",
        text: "Even so, many households give away money every year because invoices are missing, payment was made in cash or items in the service charge statement are overlooked. A few simple rules help to avoid this.",
      },
      { type: "h2", text: "What you can deduct" },
      {
        type: "p",
        text: "The law distinguishes between three areas, each with its own maximum amount. You can use all three side by side — in the best case, this allows a tax reduction of up to €5,710 per year.",
      },
      {
        type: "ul",
        items: [
          "Tradespeople’s services: 20 % of the labour costs, up to €1,200 a year — for example for painters, electricians, heating maintenance or the chimney sweep.",
          "Household-related services: 20 % of the costs, up to €4,000 a year — for example for cleaning, gardening, winter services or pet care.",
          "Mini-job in a private household: 20 % of the costs, up to €510 a year.",
        ],
      },
      { type: "h3", text: "Typical tradespeople’s services" },
      {
        type: "media",
        image: { src: "/images/blog/handwerker-haushaltshilfe-steuern-sparen-detail.jpg", alt: "Technician servicing a heating system" },
        items: [
          "Renovating walls, ceilings and floors",
          "Repair and maintenance of heating, plumbing and electrics",
          "Replacing windows and doors",
          "Roofing, façade and paving work",
          "Chimney sweeps and leak tests",
        ],
        text: "Work on an existing household is eligible. Pure new-build measures — such as building a new house — are not covered.",
      },
      { type: "h2", text: "What matters" },
      {
        type: "p",
        text: "Only labour, travel and machinery costs are eligible — materials and spare parts are not. Have these shares shown separately on the invoice. And: the tax office only recognises payments made by bank transfer to the provider’s account.",
      },
      {
        type: "ol",
        items: [
          "Request an invoice that shows the labour costs separately.",
          "Always pay by bank transfer, never in cash — not even for small amounts.",
          "The service must be provided in your own household; the garden, driveway and pavement count as part of it.",
          "No double funding: anything claimed as income-related expenses, business expenses or through a funding programme is excluded here.",
          "Keep invoices and bank statements — the tax office may request them.",
        ],
      },
      {
        type: "info",
        title: "Practical tip",
        text: "Where possible, spread larger jobs over two calendar years. The year of payment is what counts — this way you can use the maximum amount of €1,200 twice.",
      },
      { type: "h2", text: "For tenants and flat owners, too" },
      {
        type: "p",
        text: "The tax reduction is not only for homeowners. Tenants and flat owners can claim their share of eligible costs from the service charge or owners’ association statement — for example for the caretaker, stairwell cleaning, gardening or the maintenance of the heating system.",
      },
      {
        type: "quote",
        text: "Many tenants forget this: the caretaker, stairwell cleaning and gardening from the service charge statement count too.",
      },
      {
        type: "p",
        text: "If the statement does not show the shares separately, a certificate from the landlord or property management will help. Many management companies now issue it automatically.",
      },
      { type: "h2", text: "Energy-efficient renovation as an alternative" },
      {
        type: "p",
        text: "If you carry out energy-efficient renovation in owner-occupied property — such as insulation, new windows or optimising the heating — you can choose the relief under § 35c EStG instead of § 35a: there, 20 % of the costs are deducted from your tax over three years, including materials. Only one form of relief ever applies to the same measure.",
      },
      {
        type: "p",
        text: "Which option is more worthwhile depends on the amount of the costs and your other tradespeople’s invoices. Simply send us your invoices along with your other documents — we will check what can be used for tax purposes.",
      },
    ],
  },
  // de: e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten
  {
    slug: "e-invoicing-mandate-what-businesses-should-do-now",
    title: "E-invoicing: what businesses should do now",
    category: "Digitalisierung",
    date: "2026-09-18",
    readingTime: 7,
    summary: [
      "Receiving e-invoices has been mandatory since 2025 — for all businesses.",
      "Obligation to issue them from 2027 if prior-year turnover exceeds €800,000, from 2028 for everyone.",
      "A PDF file is not an e-invoice: XRechnung or ZUGFeRD is required.",
    ],
    excerpt:
      "Since 2025 businesses have had to be able to receive e-invoices, and from 2027 the obligation to issue them is being phased in. We show how to prepare in good time.",
    image: { src: "/images/blog/e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten.jpg", alt: "Laptop and invoice documents on a desk" },
    body: [
      {
        type: "p",
        text: "With the Wachstumschancengesetz (Growth Opportunities Act), electronic invoicing became mandatory for domestic B2B transactions. A PDF file sent by e-mail no longer counts as an e-invoice — what is meant are structured formats such as XRechnung or ZUGFeRD that can be read by machines.",
      },
      {
        type: "p",
        text: "For many businesses this initially sounds like extra work. In fact, the switch is a good opportunity to simplify the entire invoicing process — from receipt to booking.",
      },
      { type: "h2", text: "The deadlines at a glance" },
      {
        type: "ol",
        items: [
          "Since 1 January 2025: all businesses must be able to receive and process e-invoices.",
          "Until the end of 2026: paper and PDF invoices may still be sent.",
          "From 1 January 2027: businesses with prior-year turnover above €800,000 must issue e-invoices.",
          "From 1 January 2028: the obligation to issue e-invoices applies to all businesses in the B2B sector.",
        ],
      },
      {
        type: "info",
        title: "Good to know",
        text: "Small-amount invoices up to €250 and travel tickets are exempt. Invoices to private customers are not affected by the obligation either.",
      },
      { type: "h2", text: "XRechnung or ZUGFeRD?" },
      {
        type: "p",
        text: "Both formats meet the legal requirements. XRechnung is a pure XML file that is mainly read by machines. ZUGFeRD combines a readable PDF with embedded XML data — for many SMEs the more convenient way in, because recipients can still view the invoice as usual.",
      },
      { type: "h3", text: "What makes a valid e-invoice" },
      {
        type: "media",
        image: { src: "/images/blog/e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten-detail.jpg", alt: "Employee entering invoice data into a computer" },
        items: [
          "Structured format in line with the European standard EN 16931",
          "All mandatory invoice details under § 14 UStG (German VAT Act)",
          "Unaltered, machine-readable archiving",
          "Electronic transmission, e.g. by e-mail or via a portal",
        ],
        text: "A scanned paper invoice or a PDF without XML data does not meet these requirements.",
      },
      { type: "h2", text: "What you should check now" },
      {
        type: "p",
        text: "Receiving is often solved more quickly than expected — what matters is that invoices are archived in an audit-proof way and transferred cleanly into the bookkeeping. For issuing, it is worth taking a look at your invoicing software: many solutions already support the formats or can be extended with an update.",
      },
      {
        type: "ul",
        items: [
          "Can your software create and import XRechnung and ZUGFeRD?",
          "Who in the business receives, checks and approves invoices?",
          "To which e-mail address should suppliers send e-invoices?",
          "How is the data passed on to the bookkeeping — ideally without switching media?",
        ],
      },
      {
        type: "quote",
        text: "E-invoicing is not purely an IT question — it changes who in the business handles which invoice and when.",
      },
      { type: "h2", text: "Don’t forget archiving" },
      {
        type: "p",
        text: "What counts for the tax office is the structured data record, not a print view. E-invoices must therefore be retained unalterably in their original format — accounting vouchers are subject to a retention period of eight years. A printout or a saved PDF is not sufficient.",
      },
      { type: "h2", text: "The opportunity behind it" },
      {
        type: "p",
        text: "Introduced properly, e-invoicing saves time: documents land automatically in DATEV Unternehmen online, booking suggestions are created without retyping, and the month-end close becomes faster. We support you through the switch — from the process check to the connection to your bookkeeping.",
      },
    ],
  },
  // de: holding-gmbh-wann-lohnt-sie-sich
  {
    slug: "holding-company-when-is-it-worth-it",
    title: "Holding GmbH: when is the structure worth it?",
    category: "Gestaltung",
    date: "2026-08-27",
    readingTime: 8,
    summary: [
      "Profit distributions to the holding company are 95 % tax-free.",
      "This means profits can be used for new investments almost untaxed.",
      "The structure has ongoing costs — it only pays off above a certain size.",
    ],
    excerpt:
      "Accumulating profits almost tax-free, separating risks, preparing the succession: a holding company offers a lot — but not for every business. An overview.",
    image: { src: "/images/blog/holding-gmbh-wann-lohnt-sie-sich.jpg", alt: "Shareholders in a meeting at the office" },
    body: [
      {
        type: "p",
        text: "In a holding structure, the shares in the operating GmbH are not held by the entrepreneur personally but by an intermediate company — the holding company. What initially sounds like additional bureaucracy can bring considerable tax advantages.",
      },
      {
        type: "p",
        text: "Whether the effort is worthwhile, however, depends on the level of profits, the plans for the coming years and the personal situation. Here are the most important points.",
      },
      { type: "h2", text: "The tax essentials" },
      {
        type: "p",
        text: "If the operating GmbH distributes profits to a holding GmbH, these are 95 % tax-free under § 8b KStG (German Corporation Tax Act). Effectively, only around 1.5 % tax is payable — instead of over 25 % capital gains tax if the shareholder receives the money privately.",
      },
      {
        type: "info",
        title: "Worked example",
        text: "€100,000 profit distribution: privately, a good €73,000 remains after flat-rate withholding tax and solidarity surcharge. In the holding company, over €98,000 is available for new investments after around €1,500 in tax.",
      },
      {
        type: "p",
        text: "For trade tax, the participation exemption (Schachtelprivileg) applies: if the holding company has held at least 15 % of the shares since the beginning of the year, the distributions remain largely tax-free here as well.",
      },
      { type: "h2", text: "When a holding company is worth it" },
      {
        type: "media",
        image: { src: "/images/blog/holding-gmbh-wann-lohnt-sie-sich-detail.jpg", alt: "Handshake after a contract meeting" },
        items: [
          "The GmbH regularly generates profits that are not needed privately",
          "A later sale of the operating GmbH is conceivable",
          "Further shareholdings or real estate are to be built up",
          "Liability risks are to be separated from accumulated assets",
          "The business succession is to be prepared",
        ],
      },
      {
        type: "p",
        text: "The advantage also shows on a sale: if the holding company sells its shareholding, the gain is likewise 95 % tax-free. The proceeds can flow in full into a new project.",
      },
      { type: "h2", text: "What to look out for" },
      {
        type: "p",
        text: "A holding company means additional costs: formation, notary, commercial register, separate bookkeeping and a second set of annual financial statements. In addition, the structure should be in place well before a planned sale — when existing shares are contributed, a seven-year lock-up period applies.",
      },
      {
        type: "ol",
        items: [
          "Assess expected profits realistically — is the ongoing effort worth it?",
          "Plan private liquidity: what is held in the holding company is not immediately available privately.",
          "Choose the right time, ideally long before a sale.",
          "Align the articles of association and management of both companies.",
        ],
      },
      {
        type: "quote",
        text: "A holding company is not an off-the-shelf tax-saving model but a structure for the next ten years.",
      },
      { type: "h2", text: "Our approach" },
      {
        type: "p",
        text: "We work through your situation in concrete figures: current profits, planned investments, private withdrawals and possible exit scenarios. Only when the numbers are clear do we recommend setting it up — and implement it together with the notary and lawyer.",
      },
    ],
  },
  // de: steuererklaerung-diese-unterlagen-brauchen-wir
  {
    slug: "tax-return-documents-we-need-from-you",
    title: "Tax return: the documents we need from you",
    category: "Privatpersonen",
    date: "2026-07-15",
    readingTime: 6,
    summary: [
      "Complete documents speed up the return and the refund.",
      "With a tax adviser, considerably longer filing deadlines apply.",
      "Submitting receipts digitally saves trips — and nothing gets lost.",
    ],
    excerpt:
      "The more complete the documents, the faster the return — and often the higher the refund. Our checklist for your income tax return.",
    image: { src: "/images/blog/steuererklaerung-diese-unterlagen-brauchen-wir.jpg", alt: "Two people reviewing documents for their tax return" },
    body: [
      {
        type: "p",
        text: "A good tax return does not begin with filling in the forms but with the preparation. If you collect your documents throughout the year and submit them in full, you avoid follow-up questions — and don’t miss out on deductions.",
      },
      {
        type: "p",
        text: "A lot of data, such as the annual payroll tax certificate or health and pension insurance contributions, is already available to the tax office electronically. We retrieve it for you. Everything beyond that, we need from you.",
      },
      { type: "h2", text: "The basics" },
      {
        type: "ul",
        items: [
          "Tax ID, bank details and changes in your personal situation (marriage, children, moving house)",
          "Last tax assessment",
          "Payroll tax certificate(s) and certificates for wage replacement benefits such as parental or sickness benefit",
          "Pension notices and certificates of investment income",
        ],
      },
      { type: "h2", text: "Income-related expenses and other costs" },
      {
        type: "p",
        text: "This is usually where the greatest potential lies. The employee lump-sum allowance of €1,230 is taken into account automatically — anything above that reduces your tax further.",
      },
      {
        type: "media",
        image: { src: "/images/blog/steuererklaerung-diese-unterlagen-brauchen-wir-detail.jpg", alt: "Hands with a calculator and receipts at a desk" },
        items: [
          "Commuting to work (working days and distance)",
          "Home office days — up to €1,260 a year",
          "Work equipment, training and specialist literature",
          "Job application and relocation costs",
          "Bank account fees and trade union subscriptions",
        ],
      },
      {
        type: "info",
        title: "Practical tip",
        text: "At the start of the year, set up a folder — paper or digital — for your tax receipts. If you file receipts straight away, you won’t have to search for them in spring.",
      },
      { type: "h2", text: "Special expenses and extraordinary burdens" },
      {
        type: "ol",
        items: [
          "Donation receipts and membership fees for charitable organisations",
          "Childcare costs and school fees",
          "Medical costs, co-payments and care costs",
          "Invoices for tradespeople and household-related services",
          "Contributions to private insurance and retirement provision",
        ],
      },
      {
        type: "quote",
        text: "Better to submit one receipt too many than one too few — we sort out whatever doesn’t count.",
      },
      { type: "h2", text: "Deadlines and process" },
      {
        type: "p",
        text: "If you prepare your return yourself and are required to file one, you must submit it by 31 July of the following year. With a tax adviser, considerably longer deadlines apply. Even so, filing early pays off: refunds arrive sooner, and additional payments are easier to plan.",
      },
      {
        type: "p",
        text: "You can drop off your documents in person or upload them digitally via DATEV. After our review, you receive the return for approval — and later we also check the tax assessment.",
      },
    ],
  },
  // de: unternehmensnachfolge-frueh-planen
  {
    slug: "business-succession-plan-early",
    title: "Business succession: why you should plan early",
    category: "Unternehmen",
    date: "2026-06-04",
    readingTime: 8,
    summary: [
      "Tax-free allowances (e.g. €400,000 per child) are renewed every ten years.",
      "Relief rules for business assets come with time limits.",
      "Articles of association and will must fit together.",
    ],
    excerpt:
      "Tax-free allowances, relief rules and deadlines: if you prepare the handover of your business in good time, you save tax and secure its future.",
    image: { src: "/images/blog/unternehmensnachfolge-frueh-planen.jpg", alt: "Father and son discussing the handover of the business" },
    body: [
      {
        type: "p",
        text: "Handing over a business is more than a tax question — but tax often decides whether it succeeds. Inheritance and gift tax can tie up considerable liquidity if the succession has not been prepared.",
      },
      {
        type: "p",
        text: "At the same time, there is hardly any area in which early planning achieves so much. Starting ten years in advance gives you far more options than having to act at short notice.",
      },
      { type: "h2", text: "Time is the most important lever" },
      {
        type: "p",
        text: "The personal tax-free allowances become available again every ten years. Starting early allows assets to be transferred tax-free in several steps.",
      },
      {
        type: "ul",
        items: [
          "Spouses and registered civil partners: €500,000",
          "Children: €400,000 per parent",
          "Grandchildren: €200,000",
          "Siblings, nieces, nephews and third parties: €20,000",
        ],
      },
      {
        type: "info",
        title: "Worked example",
        text: "Two parents with two children can transfer €1.6 million tax-free within ten years — and the same amount again once the period has expired.",
      },
      { type: "h2", text: "Transferring business assets correctly" },
      {
        type: "p",
        text: "For qualifying business assets, the law provides extensive relief. However, it is tied to conditions that must be met for years.",
      },
      {
        type: "ol",
        items: [
          "Standard relief: 85 % tax-free if the business is continued for five years and the payroll total is maintained.",
          "Optional relief: 100 % tax-free with a seven-year retention period and a stricter payroll rule.",
          "Non-operating assets — such as let property or securities — are generally not eligible.",
          "Articles of association and will must be aligned with each other.",
        ],
      },
      { type: "h2", text: "Preparing the successor" },
      {
        type: "media",
        image: { src: "/images/blog/unternehmensnachfolge-frueh-planen-detail.jpg", alt: "Handshake between an experienced and a young entrepreneur" },
        items: [
          "Involve the successor in decisions early on",
          "Hand over responsibility step by step",
          "Clarify the senior’s role after the handover",
          "Inform employees, customers and banks in good time",
        ],
        text: "A successful succession takes time — in tax terms and in human terms.",
      },
      {
        type: "quote",
        text: "The best succession plan is the one that is already finished when it is needed.",
      },
      { type: "h2", text: "Together with your advisers" },
      {
        type: "p",
        text: "We develop the tax structuring in close coordination with your lawyers and notaries — so that business, family and assets are equally protected. As a second-generation family business, we also know the questions of a handover from our own experience.",
      },
    ],
  },
  // de: datev-unternehmen-online-belege-digital
  {
    slug: "datev-unternehmen-online-digital-receipts",
    title: "DATEV Unternehmen online: receipts made simply digital",
    category: "Digitalisierung",
    date: "2026-04-22",
    readingTime: 6,
    summary: [
      "Photograph receipts with the app or upload them — instead of a shuttle folder.",
      "Bank data flows into the bookkeeping automatically.",
      "Current figures available online at any time.",
    ],
    excerpt:
      "No more shuttle folders, up-to-date figures and fewer queries: this is how digital collaboration with our firm works.",
    image: { src: "/images/blog/datev-unternehmen-online-belege-digital.jpg", alt: "Woman photographing a receipt with her smartphone" },
    body: [
      {
        type: "p",
        text: "The classic shuttle folder has had its day. With DATEV Unternehmen online you provide your receipts digitally — we book them directly, without paper having to be carried back and forth. You keep track of your figures at all times.",
      },
      {
        type: "p",
        text: "The switch is easier than many people think. In most cases it is completed within a few weeks — and the very next month-end close is noticeably faster.",
      },
      { type: "h2", text: "How it works" },
      {
        type: "ol",
        items: [
          "Photograph receipts with the DATEV Upload mobil app or upload them as files.",
          "Account transactions are imported automatically from your bank.",
          "We match receipts and payments and book them.",
          "You can view reports, open items and receipts online at any time.",
        ],
      },
      {
        type: "info",
        title: "Good to know",
        text: "Digitised receipts are accepted by the tax office if they are recorded in accordance with the GoBD (German principles for proper digital bookkeeping). The paper receipts may then usually be destroyed — we will clarify the exceptions with you.",
      },
      { type: "h2", text: "Your benefits" },
      {
        type: "media",
        image: { src: "/images/blog/datev-unternehmen-online-belege-digital-detail.jpg", alt: "Craftsman working on a laptop in his workshop" },
        items: [
          "No collecting, copying and handing over of folders",
          "Up-to-date figures instead of months-old reports",
          "Fewer queries, because receipts are attached directly to the booking",
          "Initiate payments directly from the system",
          "Audit-proof archiving included",
        ],
      },
      {
        type: "quote",
        text: "Digital bookkeeping doesn’t mean more work for you — it means fewer trips and faster answers.",
      },
      { type: "h2", text: "What you need to get started" },
      {
        type: "ul",
        items: [
          "Internet access and a smartphone for the receipt app",
          "Authorisation to retrieve your account transactions",
          "A fixed process for who in the business uploads receipts",
        ],
      },
      { type: "h2", text: "We set everything up" },
      {
        type: "p",
        text: "We take care of the set-up, train you and your team and support you during the first few months. Most clients don’t want to go back afterwards.",
      },
    ],
  },
  // de: sachbezuege-mitarbeiter-steuerfrei-belohnen
  {
    slug: "benefits-in-kind-reward-employees-tax-free",
    title: "Benefits in kind: rewarding employees tax-free",
    category: "Unternehmen",
    date: "2026-03-10",
    readingTime: 7,
    summary: [
      "Up to €50 a month as a benefit in kind — free of tax and social security contributions.",
      "Job tickets, health promotion and childcare offer further scope.",
      "The €50 limit is an exemption threshold: one cent over, and the whole amount is taxable.",
    ],
    excerpt:
      "€50 a month, job tickets, health promotion: with the right benefits, more net pay reaches your team — without higher payroll costs.",
    image: { src: "/images/blog/sachbezuege-mitarbeiter-steuerfrei-belohnen.jpg", alt: "Happy colleagues in the office" },
    body: [
      {
        type: "p",
        text: "Often only half of a pay rise actually reaches employees — taxes and social security contributions take the rest. Tax-free benefits in kind and allowances can change that: every euro arrives in full, and the employer saves the non-wage labour costs.",
      },
      {
        type: "p",
        text: "Especially in the competition for skilled workers, such benefits are becoming increasingly important. They show appreciation, retain employees and can easily be combined.",
      },
      { type: "h2", text: "The most important options" },
      {
        type: "ul",
        items: [
          "Benefits in kind up to €50 a month, e.g. as a voucher or prepaid card",
          "Job ticket and Deutschlandticket as a tax-free allowance",
          "Health promotion up to €600 per year and employee",
          "Small gifts for personal occasions up to €60",
          "Allowances for childcare for children not yet of school age",
        ],
      },
      {
        type: "info",
        title: "Worked example",
        text: "A €50 benefit in kind per month adds up to €600 net per year. To pay out the same amount as a pay rise, an employer would often have to spend more than twice as much, depending on the tax class.",
      },
      { type: "h2", text: "Vouchers and prepaid cards" },
      {
        type: "media",
        image: { src: "/images/blog/sachbezuege-mitarbeiter-steuerfrei-belohnen-detail.jpg", alt: "Employee cycling to work" },
        items: [
          "Only for goods or services, not for cash",
          "Limited to certain retailers, a region or product groups",
          "In addition to the salary already owed",
          "No subsequent conversion into money",
        ],
        text: "Regional city cards or cards for certain retailer networks generally meet these requirements.",
      },
      { type: "h2", text: "Further benefits" },
      {
        type: "ol",
        items: [
          "Company events: tax-free twice a year up to €110 per person.",
          "Childcare: allowances for nursery and childminders are tax-free in full.",
          "Company bicycle: providing one in addition to the salary is tax-free.",
          "Recreation allowance: up to €156 per year, taxed at a flat rate.",
        ],
      },
      {
        type: "quote",
        text: "Good benefits don’t cost more — they are just distributed more cleverly.",
      },
      { type: "h2", text: "Observe the formalities" },
      {
        type: "p",
        text: "The €50 limit is an exemption threshold: if it is exceeded by even one cent, the entire amount is taxable. Many benefits must also be granted in addition to the salary already owed. We review your benefit models and implement them properly in payroll.",
      },
    ],
  },
  // de: grundsteuer-bescheid-pruefen
  {
    slug: "property-tax-how-to-check-your-assessment",
    title: "Grundsteuer: how to check your property tax assessment",
    category: "Privatpersonen",
    date: "2026-02-17",
    readingTime: 6,
    summary: [
      "The new Grundsteuer (property tax) has applied since 2025 — in Berlin under the federal model.",
      "Errors usually arise in the property tax value assessment, not in the municipality’s notice.",
      "An objection is only possible within one month of notification.",
    ],
    excerpt:
      "The new property tax assessments have arrived — and not every one is correct. We show which details you should check and when an objection is worthwhile.",
    image: { src: "/images/blog/grundsteuer-bescheid-pruefen.jpg", alt: "Street with residential buildings in the evening light" },
    body: [
      {
        type: "p",
        text: "With the Grundsteuer (property tax) reform, all of the roughly 36 million plots of land in Germany were revalued. Since 1 January 2025 the tax has been levied on this basis. Many owners have been paying considerably more since then — sometimes rightly, sometimes because of an error in the return or in the assessment.",
      },
      { type: "h2", text: "Three notices, one tax" },
      {
        type: "p",
        text: "Property tax is determined in three stages. If you want to lodge an objection, you need to know which notice it is directed against — because later notices build on the earlier ones.",
      },
      {
        type: "ol",
        items: [
          "Property tax value assessment (Grundsteuerwertbescheid) from the tax office: determines the value of the property.",
          "Property tax base assessment (Grundsteuermessbescheid) from the tax office: multiplies the value by the basic tax rate.",
          "Property tax notice (Grundsteuerbescheid) from the municipality: applies the local multiplier and sets the payment.",
        ],
      },
      {
        type: "info",
        title: "Good to know",
        text: "An error in the plot area or in the standard land value can only be corrected via the property tax value assessment. An objection to the municipality’s notice does not help in this case.",
      },
      { type: "h2", text: "The details you should check" },
      {
        type: "media",
        image: { src: "/images/blog/grundsteuer-bescheid-pruefen-detail.jpg", alt: "Filling in a document next to a model house" },
        items: [
          "Plot area according to the land register or cadastre",
          "Living space and number of garages",
          "Year of construction and type of building",
          "Standard land value as at 1 January 2022",
        ],
        text: "Even small deviations in the area affect the tax for years.",
      },
      { type: "h2", text: "Objection: deadlines and form" },
      {
        type: "p",
        text: "The objection must reach the tax office in writing or electronically within one month of notification. The grounds can be submitted later. Important: the objection does not defer payment — a separate application for suspension of enforcement is required for that.",
      },
      {
        type: "quote",
        text: "Most of the errors we see are not in the calculation but in the area details from the owner’s own return.",
      },
      { type: "h2", text: "When an expert valuation is worthwhile" },
      {
        type: "p",
        text: "If the actual value of your property is significantly below the assessed property tax value, you can prove a lower value — usually with an expert valuation report. Whether this pays off depends on the difference and on the amount of tax. We check your assessments and tell you honestly whether an objection has a prospect of success.",
      },
    ],
  },
  // de: freiberufler-gmbh-oder-einzelpraxis
  {
    slug: "freelance-professionals-gmbh-or-sole-practice",
    title: "Freelance professionals: GmbH or sole practice?",
    category: "Gestaltung",
    date: "2026-01-28",
    readingTime: 7,
    summary: [
      "Freelance professionals pay no trade tax — a GmbH, on the other hand, always does.",
      "A GmbH pays off above all when profits remain in the company.",
      "Many chamber-regulated professions have their own rules on the legal form.",
    ],
    excerpt:
      "Doctors, architects, consultants: from what profit level does a GmbH pay off for freelance professionals — and what still speaks for a sole practice?",
    image: { src: "/images/blog/freiberufler-gmbh-oder-einzelpraxis.jpg", alt: "Architect working on plans in his office" },
    body: [
      {
        type: "p",
        text: "As a freelance professional (Freiberufler) you enjoy an advantage that many underestimate: your income is not subject to trade tax. If you set up a GmbH, that changes — a corporation is liable to trade tax by virtue of its legal form. Even so, the step can be worthwhile.",
      },
      { type: "h2", text: "How the taxation differs" },
      {
        type: "p",
        text: "In a sole practice you pay income tax on the entire profit, at the top rate of 42 % from around €68,000 of taxable income. In a GmbH, corporation tax, solidarity surcharge and trade tax are payable — in Berlin around 30 % in total. Only when you distribute profits is flat-rate withholding tax added.",
      },
      {
        type: "info",
        title: "Practical tip",
        text: "The decisive factor is how much you withdraw to live on. If a large part of the profit remains in the company, the GmbH’s lower tax rate works like an interest-free loan from the tax office.",
      },
      { type: "h2", text: "What speaks for a GmbH" },
      {
        type: "ul",
        items: [
          "Liability generally limited to the company’s assets",
          "Lower tax burden on retained profits",
          "Managing director’s salary and pension commitment as structuring tools",
          "Easier admission of partners and later succession",
        ],
      },
      { type: "h2", text: "What speaks against it" },
      {
        type: "ul",
        items: [
          "Trade tax and higher ongoing costs for bookkeeping and annual financial statements",
          "Obligation to prepare balance sheets and to disclose them",
          "Strict separation between private and business assets",
          "Licensing or chamber requirements for some professions",
        ],
      },
      {
        type: "media",
        image: { src: "/images/blog/freiberufler-gmbh-oder-einzelpraxis-detail.jpg", alt: "Doctor talking with a patient" },
        items: [
          "How high is your profit today — and in five years?",
          "How much do you withdraw each year for private purposes?",
          "Are you planning investments or partners?",
          "What requirements does your professional chamber set?",
        ],
        text: "We clarify these four questions in our first meeting.",
      },
      {
        type: "quote",
        text: "The legal form is not a decision for ever — but switching costs time and money. That is why we work through both routes beforehand.",
      },
      { type: "h2", text: "Our conclusion" },
      {
        type: "p",
        text: "There is no flat profit threshold. If you withdraw a lot, you are often better off with a sole practice; if you retain and invest profits, you benefit from a GmbH. We compare both options using your figures — including the costs of switching.",
      },
    ],
  },
  // de: gobd-ordnung-digitale-buchhaltung
  {
    slug: "gobd-order-in-digital-bookkeeping",
    title: "GoBD: keeping digital bookkeeping in order",
    category: "Digitalisierung",
    date: "2026-01-13",
    readingTime: 6,
    summary: [
      "The GoBD govern how books and receipts are kept and retained digitally.",
      "Accounting vouchers must be retained for eight years, books and financial statements for ten years.",
      "Process documentation is mandatory — for small businesses too.",
    ],
    excerpt:
      "Unalterable, traceable, complete: what the GoBD require of your bookkeeping and how to stay relaxed at the next tax audit.",
    image: { src: "/images/blog/gobd-ordnung-digitale-buchhaltung.jpg", alt: "Man searching for documents in an archive" },
    body: [
      {
        type: "p",
        text: "The principles for the proper keeping and retention of books, records and documents in electronic form — GoBD for short — apply to every business that processes its bookkeeping or receipts digitally. In other words, to almost all of them.",
      },
      { type: "h2", text: "The most important principles" },
      {
        type: "ol",
        items: [
          "Traceability: every business transaction can be followed from the receipt to the balance sheet.",
          "Completeness: all transactions are recorded without gaps.",
          "Timely recording: bookings are made promptly, cash receipts daily.",
          "Unalterability: changes remain visible, the original is preserved.",
        ],
      },
      {
        type: "info",
        title: "Good to know",
        text: "Since 2025 the retention period for accounting vouchers has been eight instead of ten years. For books, inventories and annual financial statements it remains ten years.",
      },
      { type: "h2", text: "The process documentation" },
      {
        type: "p",
        text: "It describes how receipts arrive in your business, how they are checked, recorded and archived — and who is responsible. If it is missing, the tax audit can call the propriety of the bookkeeping into question and estimate turnover.",
      },
      {
        type: "media",
        image: { src: "/images/blog/gobd-ordnung-digitale-buchhaltung-detail.jpg", alt: "Employee scanning documents in the office" },
        items: [
          "How do receipts reach the business?",
          "Who checks and approves them?",
          "How are paper receipts digitised?",
          "Where and for how long is the data stored?",
        ],
      },
      { type: "h2", text: "Replacement scanning" },
      {
        type: "p",
        text: "Paper receipts may be destroyed after scanning if the procedure is documented and the digital image matches the original. With DATEV Unternehmen online you meet these requirements largely automatically.",
      },
      {
        type: "quote",
        text: "Good process documentation is not a file for the tax office but a guide for your own team.",
      },
      { type: "h2", text: "We support you" },
      {
        type: "p",
        text: "Together with you, we create process documentation that fits your workflows, and set up digital receipt processing so that it runs in compliance with the GoBD.",
      },
    ],
  },
  // de: erbschaft-schenkung-freibetraege-nutzen
  {
    slug: "inheritance-and-gifts-using-tax-free-allowances",
    title: "Inheritance and gifts: making smart use of tax-free allowances",
    category: "Privatpersonen",
    date: "2025-12-09",
    readingTime: 7,
    summary: [
      "Children can receive €400,000 tax-free from each parent.",
      "The tax-free allowances are renewed every ten years.",
      "The owner-occupied family home can be transferred tax-free under certain conditions.",
    ],
    excerpt:
      "If you give early instead of only bequeathing, you can use tax-free allowances several times. We explain the key rules and typical mistakes.",
    image: { src: "/images/blog/erbschaft-schenkung-freibetraege-nutzen.jpg", alt: "Grandparents spending time with their granddaughter" },
    body: [
      {
        type: "p",
        text: "Inheritance and gift tax follow the same rules and the same tax-free allowances. The difference lies in the timing: an inheritance occurs once, whereas gifts can be planned and repeated.",
      },
      { type: "h2", text: "The personal tax-free allowances" },
      {
        type: "ul",
        items: [
          "Spouses and registered civil partners: €500,000",
          "Children and stepchildren: €400,000",
          "Grandchildren: €200,000",
          "Siblings, nieces, nephews and other persons: €20,000",
        ],
      },
      {
        type: "info",
        title: "Practical tip",
        text: "The tax-free allowances apply separately to each donor and are renewed after ten years. Within twenty years, parents can thus transfer up to €1.6 million tax-free to their child.",
      },
      { type: "h2", text: "The ten-year rule" },
      {
        type: "p",
        text: "All gifts from the same person within ten years are added together. Starting early therefore allows you to use the allowance several times. The decisive date is the date of execution — for real estate, usually the entry in the land register.",
      },
      { type: "h2", text: "The family home" },
      {
        type: "media",
        image: { src: "/images/blog/erbschaft-schenkung-freibetraege-nutzen-detail.jpg", alt: "Signing a contract" },
        items: [
          "Transferable tax-free between spouses during their lifetime",
          "On inheritance, tax-free to children up to 200 m² of living space",
          "Requirement: owner-occupation for ten years",
        ],
        text: "Moving out early means losing the exemption retroactively — unless there are compelling reasons.",
      },
      { type: "h2", text: "Typical mistakes" },
      {
        type: "ul",
        items: [
          "Gifts are not reported to the tax office within three months.",
          "A usufruct (Nießbrauch) is not agreed or is valued incorrectly.",
          "The contract lacks a right of revocation.",
        ],
      },
      {
        type: "quote",
        text: "The best succession planning does not begin with the will but with an overview of all your assets.",
      },
      {
        type: "p",
        text: "Together with you, we draw up a plan that looks at tax-free allowances, real estate and business assets together — and coordinate it with your notary where necessary.",
      },
    ],
  },
  // de: jahresabschluss-fristen-unterlagen
  {
    slug: "annual-financial-statements-deadlines-documents",
    title: "Annual financial statements: deadlines and documents at a glance",
    category: "Unternehmen",
    date: "2025-11-18",
    readingTime: 5,
    summary: [
      "Small corporations have six months to prepare them.",
      "Disclosure is required no later than twelve months after the end of the financial year.",
      "Good preparation significantly reduces effort and costs.",
    ],
    excerpt:
      "Stocktaking, open items, contracts: what we need for your annual financial statements and which deadlines apply to your business.",
    image: { src: "/images/blog/jahresabschluss-fristen-unterlagen.jpg", alt: "Accountant working on documents for the annual financial statements" },
    body: [
      {
        type: "p",
        text: "The annual financial statements are more than an obligation: they show where your business stands and form the basis for discussions with banks and investors. The better the preparation, the sooner the figures are available.",
      },
      { type: "h2", text: "The most important deadlines" },
      {
        type: "ol",
        items: [
          "Preparation: large and medium-sized corporations three months, small ones up to six months after the reporting date.",
          "Adoption by the shareholders: for a GmbH within eight or eleven months respectively.",
          "Disclosure in the Unternehmensregister (company register): no later than twelve months after the reporting date.",
        ],
      },
      {
        type: "info",
        title: "Good to know",
        text: "Failing to disclose can lead to administrative fine proceedings. Micro-entities can deposit their balance sheet instead of publishing it.",
      },
      { type: "h2", text: "The documents we need" },
      {
        type: "media",
        image: { src: "/images/blog/jahresabschluss-fristen-unterlagen-detail.jpg", alt: "Stocktaking in a warehouse with a scanner and tablet" },
        items: [
          "Inventory lists as at the reporting date",
          "Bank statements and balance confirmations",
          "Lists of open receivables and payables",
          "New or amended contracts, loans and leases",
        ],
      },
      { type: "h2", text: "How to save time" },
      {
        type: "ul",
        items: [
          "Submit receipts digitally on an ongoing basis instead of at year-end",
          "Reconcile open items monthly",
          "Report asset additions with invoice and useful life",
          "Discuss provisions early",
        ],
      },
      {
        type: "quote",
        text: "Annual financial statements available in spring are a tool for decisions — in autumn they are merely a duty fulfilled.",
      },
      {
        type: "p",
        text: "We agree a timetable with you and send you a checklist tailored to your business.",
      },
    ],
  },
  // de: firmenwagen-ein-prozent-oder-fahrtenbuch
  {
    slug: "company-car-one-percent-rule-or-logbook",
    title: "Company car: 1 % rule or logbook?",
    category: "Unternehmen",
    date: "2025-10-21",
    readingTime: 6,
    summary: [
      "Under the 1 % rule, the gross list price counts, not the purchase price.",
      "Considerably lower rates apply to electric cars and hybrids.",
      "A logbook pays off with few private journeys — if it is kept properly.",
    ],
    excerpt:
      "How is private use of a company car taxed? We compare the flat-rate and the exact method and show when a logbook pays off.",
    image: { src: "/images/blog/firmenwagen-ein-prozent-oder-fahrtenbuch.jpg", alt: "Businessman next to a company car" },
    body: [
      {
        type: "p",
        text: "If you also use a company car privately, you have to pay tax on this benefit — as an employee via payroll, as an entrepreneur via a withdrawal. There are two ways to do this: the flat-rate 1 % rule and the logbook.",
      },
      { type: "h2", text: "The 1 % rule" },
      {
        type: "p",
        text: "Each month, 1 % of the domestic gross list price at the time of first registration is applied, plus 0.03 % per kilometre of distance between home and first place of work. Optional extras count, whereas a discount on purchase does not.",
      },
      {
        type: "info",
        title: "Good to know",
        text: "For fully electric cars, only a quarter of the list price is applied under certain conditions, for plug-in hybrids half. This often makes the difference from a combustion-engine car greater than any other adjustment.",
      },
      { type: "h2", text: "The logbook" },
      {
        type: "media",
        image: { src: "/images/blog/firmenwagen-ein-prozent-oder-fahrtenbuch-detail.jpg", alt: "Electric car charging at a wallbox" },
        items: [
          "Date, mileage and destination of every journey",
          "Purpose of the trip and business partners visited",
          "Timely and complete entries",
          "No subsequent changes without a log",
        ],
        text: "The tax office does not accept Excel spreadsheets — electronic logbooks must document changes.",
      },
      { type: "h2", text: "Which pays off?" },
      {
        type: "p",
        text: "A logbook is worthwhile above all for expensive or already fully depreciated vehicles and few private journeys. If you drive a lot privately or want to avoid the effort, you are usually better served by the 1 % rule.",
      },
      {
        type: "quote",
        text: "A logbook rejected in a tax audit automatically leads to the 1 % rule — often retroactively for several years.",
      },
      {
        type: "p",
        text: "We calculate both methods for your vehicle and check whether switching at the start of the year is worthwhile.",
      },
    ],
  },
  // de: investitionsabzugsbetrag-steuern-sparen
  {
    slug: "investment-deduction-save-tax-before-you-buy",
    title: "Investment deduction: saving tax before you buy",
    category: "Gestaltung",
    date: "2025-09-30",
    readingTime: 5,
    summary: [
      "Up to 50 % of planned acquisition costs can be deducted in advance.",
      "Requirement: profit of up to €200,000 in the year the deduction is claimed.",
      "The investment must be made within three years.",
    ],
    excerpt:
      "With the investment deduction, small and medium-sized businesses can reduce their tax years before a purchase. This is how it works.",
    image: { src: "/images/blog/investitionsabzugsbetrag-steuern-sparen.jpg", alt: "Managing director and employee in production" },
    body: [
      {
        type: "p",
        text: "Are you planning a major purchase in the next few years — a machine, vehicles or IT? Then you can claim part of the costs for tax purposes today. This is made possible by the Investitionsabzugsbetrag (investment deduction) under § 7g EStG.",
      },
      { type: "h2", text: "How it works" },
      {
        type: "ol",
        items: [
          "You deduct up to 50 % of the expected acquisition costs from your profit.",
          "Within three years, you acquire the asset.",
          "The deduction is added back to profit and at the same time reduces the acquisition costs.",
        ],
      },
      {
        type: "info",
        title: "Practical tip",
        text: "In addition, special depreciation of up to 20 % is possible in the year of acquisition. Together, both instruments shift a large part of the tax burden into the future.",
      },
      { type: "h2", text: "The requirements" },
      {
        type: "media",
        image: { src: "/images/blog/investitionsabzugsbetrag-steuern-sparen-detail.jpg", alt: "Businesswoman planning investments on a laptop" },
        items: [
          "Profit of no more than €200,000 in the deduction year",
          "Movable fixed asset",
          "At least 90 % business use",
          "Remains in the business until the end of the following year",
        ],
      },
      { type: "h2", text: "If the investment does not happen" },
      {
        type: "p",
        text: "If no investment is made, the deduction is reversed in the original year — with interest on the additional tax payment. So plan realistically.",
      },
      {
        type: "quote",
        text: "The investment deduction is not a tax gift but a liquidity advantage — and it should be used in a targeted way.",
      },
      {
        type: "p",
        text: "We discuss your investment plans before the annual financial statements and use the deduction where it benefits you most.",
      },
    ],
  },
];
