/**
 * English version of `services-content.ts` (/en/leistungen/<slug>/): same seven services, same order,
 * same facts. `related` keeps the German blog slugs — the site maps them.
 */
import type { ServiceContent, ServiceExtras } from "@/lib/services-content";

export const SERVICE_PAGES_EN: ServiceContent[] = [
  {
    slug: "annual-accounts-bookkeeping",
    title: "Annual Financial Statements and Bookkeeping",
    titleAccent: "Financial Statements and Bookkeeping",
    claim: "Tax-optimised, using digital interfaces.",
    description:
      "Annual financial statements and bookkeeping — tax-optimised, on time and digital via DATEV interfaces. Payroll accounting available on request.",
    overviewTitle: ["Figures you can", "rely on"],
    icon: "/images/services/icon-jahresabschluss.svg",
    image: { src: "/images/services/erstellung-jahresabschluesse-finanzbuchfuehrungen.jpg", alt: "Adviser reviewing documents with a calculator and laptop" },
    intro: [
      "Annual financial statements are more than an obligation: they form the basis of your tax returns, your discussions with banks and your next decisions. We prepare them with tax optimisation in mind — making targeted use of recognition and valuation options in your favour.",
      "Your ongoing bookkeeping runs digitally via DATEV: bank accounts, cash register and invoicing software are connected by interface, so your figures are available promptly. On request, we also take care of your payroll accounting.",
    ],
  },
  {
    slug: "holding-structures",
    title: "Holding Structure Planning",
    titleAccent: "Structure Planning",
    claim: "Building tax-efficient corporate structures and securing them for the long term.",
    description:
      "Holding GmbH, share-for-share exchange and choice of legal form: we develop corporate structures that receive profits in the most tax-efficient way and protect your assets.",
    overviewTitle: ["The right structure", "for your assets"],
    icon: "/images/services/icon-holding.svg",
    image: { src: "/images/services/planung-holdingmodelle.jpg", alt: "Four managing directors discussing financial reports" },
    intro: [
      "The right structure determines how much of your company’s profit ultimately reaches you. A holding GmbH allows dividends and capital gains to be received on favourable tax terms and protects the assets of the operating business.",
      "Based on your figures and goals, we compare the tax burden of the possible legal forms and implement the right structure together with you — from the initial concept to coordination with the tax office.",
    ],
  },
  {
    slug: "tax-planning-corporations",
    title: "Tax Planning for Corporations",
    titleAccent: "Corporations",
    claim: "Ongoing optimisation and strategic advice for corporations.",
    description:
      "Business tax returns, tax-saving structures and tax audits: ongoing tax optimisation for GmbHs and shareholder-managing directors.",
    overviewTitle: ["Lower taxes —", "systematically"],
    icon: "/images/services/icon-steuergestaltung.svg",
    image: { src: "/images/services/steuergestaltung-kapitalgesellschaften.jpg", alt: "Adviser and managing director analysing charts" },
    intro: [
      "We want to work for you with the future in mind: based on historical data and against the background of economic developments, we design a tax concept tailored to your GmbH that permanently reduces the tax burden on the company and its shareholders.",
      "This covers the ongoing business tax returns as well as structuring managing director remuneration and employee benefits, and support during tax audits.",
    ],
  },
  {
    slug: "business-succession",
    title: "Business Succession",
    titleAccent: "Succession",
    claim: "Minimising gift and inheritance tax in a targeted way.",
    description:
      "Business succession with a plan: valuation, transfer and inheritance and gift tax structuring — so your life’s work stays in good hands.",
    overviewTitle: ["Your life’s work", "in good hands"],
    icon: "/images/services/icon-nachfolge.svg",
    image: { src: "/images/services/unternehmensnachfolge.jpg", alt: "Older business-owner couple in conversation with an adviser" },
    intro: [
      "Business succession takes time and a structure that works both for tax purposes and for the family. We support you from the initial review through to the transfer — within the family or to an external successor.",
      "In doing so, we combine the business valuation with inheritance and gift tax structuring and the right corporate structure — up to setting up a family pool, through which assets are pooled and transferred tax-efficiently.",
    ],
  },
  {
    slug: "tax-advice-private-individuals",
    title: "Tax Advice for Private Individuals",
    titleAccent: "Private Individuals",
    claim: "For entrepreneurs, property owners and executives who want to make full use of existing tax law.",
    description:
      "Income tax for entrepreneurs, property owners and executives: tax returns, review of tax assessments and property advice — so you make full use of existing tax law.",
    overviewTitle: ["Your taxes,", "fully optimised"],
    icon: "/images/services/icon-privat.svg",
    image: { src: "/images/services/steuerberatung-privatpersonen.jpg", alt: "Couple signing documents during a consultation" },
    intro: [
      "For entrepreneurs, property owners and executives, the income tax return is rarely routine: salary, dividends, investment income and rental income all interact. We prepare your return, handle communication with the tax office and make full use of existing tax law on your behalf.",
      "For property, we provide tax support for acquisition, renovation and letting — from enhanced depreciation to the question of when you risk being classed as a commercial property dealer.",
    ],
  },
  {
    slug: "digital-process-optimisation",
    title: "Digital Process Optimisation",
    titleAccent: "Process Optimisation",
    claim: "Advice in all areas of digitalisation, using modern AI technology.",
    description:
      "DATEV Unternehmen online, AI-assisted document processing and digital consultations: we digitalise your accounting — for faster figures and less paper.",
    overviewTitle: ["Less paper,", "faster figures"],
    icon: "/images/services/icon-digital.svg",
    image: { src: "/images/services/digitale-prozessoptimierung.jpg", alt: "Employee at a desk with a smartphone, laptop and receipts" },
    intro: [
      "Digitalisation is our standard — and your opportunity. With DATEV Unternehmen online, you exchange documents and data for bookkeeping and payroll with us via the DATEV cloud; we handle the accounting and provide you with the reports.",
      "Where it makes sense, we use AI-assisted tools — for example for automatic document recognition and posting suggestions. On request, we hold consultations by video conference, exclusively via platforms with end-to-end encryption.",
    ],
  },
  {
    slug: "business-consulting",
    title: "Business Management Consulting",
    titleAccent: "Consulting",
    claim: "Analysis and optimisation of the cost structure, cost and performance accounting, profitability, cost and financial planning.",
    description:
      "Analysis of the cost structure, cost and performance accounting, and profitability, cost and financial planning — for sound business decisions based on your figures.",
    overviewTitle: ["Decisions", "based on figures"],
    icon: "/images/services/icon-betriebswirtschaft.svg",
    image: { src: "/images/services/betriebswirtschaftliche-beratung.jpg", alt: "Financial controller in front of a screen showing charts" },
    intro: [
      "For us, tax advice does not end with the tax return. From your bookkeeping and annual financial statements, we know where your business stands financially — and we use these figures to support you in your decisions.",
      "We analyse your cost structure, set up cost and performance accounting and prepare profitability, cost and financial plans — as a basis for investments, discussions with banks and strategic planning.",
    ],
  },
];

export const SERVICE_EXTRAS_EN: Record<string, ServiceExtras> = {
  "annual-accounts-bookkeeping": {
    occasions: [
      {
        title: "You are founding a GmbH or UG",
        text: "From the first financial year, accounting, disclosure and E-Bilanz obligations apply — we set up your bookkeeping and financial statements correctly from the start.",
      },
      {
        title: "Your business is growing",
        text: "As turnover rises, bookkeeping becomes more extensive. We take it over so that you can concentrate on your business.",
      },
      {
        title: "You need reliable figures",
        text: "For bank meetings, investments or shareholder decisions, we provide up-to-date reports and annual financial statements with explanations.",
      },
      {
        title: "You are changing tax adviser",
        text: "We take over your data from DATEV and continue your bookkeeping without a gap — and catch up on any outstanding financial statements.",
      },
    ],
    scope: [
      {
        title: "Annual financial statements",
        icon: "/images/services/icon-jahresabschluss.svg",
        items: [
          "Balance sheet, profit and loss account and, for corporations, notes",
          "Tax-optimised use of recognition and valuation options",
          "Electronic submission of the financial statements (E-Bilanz) to the tax office",
          "Disclosure in the company register (Unternehmensregister)",
          "Year-end review meeting with prior-year comparison",
        ],
      },
      {
        title: "Ongoing bookkeeping",
        icon: "/images/services/icon-finanzbuchfuehrung.svg",
        items: [
          "Monthly bookkeeping, digitally via DATEV",
          "Bank, cash register and invoicing software connected by interface",
          "Monthly management report (BWA)",
          "VAT advance returns",
          "GoBD-compliant, audit-proof archiving",
        ],
      },
      {
        title: "Payroll accounting (on request)",
        icon: "/images/services/icon-lohn.svg",
        items: [
          "Monthly payslips and payroll journal",
          "Reports to tax offices and health insurance funds",
          "Distribution of payslips to your employees",
          "Support during payroll tax and social security audits",
        ],
      },
    ],
    stepsTitle: ["From receipt", "to financial statements"],
    stepsIntro: "From the first meeting to the year-end review — clearly organised.",
    steps: [
      { title: "Initial meeting and review", text: "We clarify your legal form, the scope of bookkeeping and your deadlines." },
      { title: "Digital connection", text: "Bank accounts, cash register and invoicing software are connected via DATEV; you submit your receipts digitally." },
      { title: "Ongoing bookkeeping", text: "Posted monthly, with management reports (BWA) and VAT advance returns." },
      { title: "Financial statements and E-Bilanz", text: "Preparation, tax optimisation and submission to the tax office." },
      { title: "Year-end review", text: "We explain your figures and discuss planning opportunities for the new year." },
    ],
    faq: [
      {
        question: "How much does preparing the annual financial statements cost?",
        answer:
          "Our fees are based on the German Tax Consultants’ Fee Ordinance (StBVV) and depend mainly on total assets and turnover. After the initial meeting, you receive a written quote — for ongoing bookkeeping, as a monthly flat fee if you wish.",
      },
      {
        question: "How do my receipts reach you?",
        answer:
          "The easiest way is digitally via DATEV Unternehmen online — by upload, scanner or automatically from your bank account. If you prefer working with paper, you can still bring or send us your documents.",
      },
      {
        question: "Which documents do you need for the annual financial statements?",
        answer:
          "Bank statements, incoming and outgoing invoices, cash book, inventory or stock lists, loan and leasing agreements, and details of outstanding receivables and liabilities. We will give you a checklist.",
      },
      {
        question: "Do I have to prepare a balance sheet as a sole trader?",
        answer:
          "Only above certain thresholds — since 2024, from €800,000 in turnover or €80,000 in profit per year. Below these, a cash-basis income statement (Einnahmen-Überschuss-Rechnung) is usually sufficient, which we can also prepare for you.",
      },
      {
        question: "Can you also prepare overdue annual financial statements?",
        answer:
          "Yes. We catch up on missing financial statements and agree the approach with the tax office — the sooner, the better, as late disclosure can result in administrative fines.",
      },
      {
        question: "Do you also handle payroll?",
        answer:
          "Yes — from monthly payroll and reports to social security and the tax office to advice on tax-free additional benefits for your team.",
      },
    ],
    related: ["jahresabschluss-fristen-unterlagen", "gobd-ordnung-digitale-buchhaltung", "datev-unternehmen-online-belege-digital"],
  },
  "holding-structures": {
    occasions: [
      {
        title: "Your GmbH makes profits you don’t need privately",
        text: "With a holding company, dividends remain largely tax-free within the group and are available for investment.",
      },
      {
        title: "You are planning a sale or exit",
        text: "Gains from the sale of GmbH shares are 95% tax-free at holding level — the structure should be in place in good time.",
      },
      {
        title: "You hold several participations",
        text: "A holding company bundles participations, separates risks and simplifies financing and administration.",
      },
      {
        title: "You are preparing for succession",
        text: "A holding company makes it possible to transfer shares in a targeted way and keep assets within the family.",
      },
    ],
    scope: [
      {
        title: "Holding structuring",
        icon: "/images/specializations/icon-holding.svg",
        items: [
          "Design and set-up of the holding GmbH",
          "Drafting of profit transfer and domination agreements",
          "Retrospective holding via share-for-share exchange",
          "Preparation for succession or exit scenarios",
          "Ongoing support for all companies from a single source",
        ],
      },
      {
        title: "Legal form & reorganisation",
        icon: "/images/specializations/icon-einbringung.svg",
        items: [
          "Comparison of the tax burden by legal form",
          "Contribution of a sole proprietorship to a GmbH (§ 20 UmwStG)",
          "Conversions, mergers and spin-offs",
          "Drafting of articles of association from a tax perspective",
        ],
      },
    ],
    stepsTitle: ["From idea", "to holding"],
    stepsIntro: "Carefully planned, implemented tax-neutrally.",
    steps: [
      {
        title: "Initial meeting and objectives",
        text: "We discuss your goals: reinvestment, sale, succession or asset protection.",
      },
      {
        title: "Tax burden comparison",
        text: "We calculate the options using your figures — including the running costs of an additional company.",
      },
      {
        title: "Concept and coordination",
        text: "We agree the structure with you, your notary and, where necessary, the tax office.",
      },
      {
        title: "Implementation",
        text: "Formation of the holding and contribution or share-for-share exchange — with lock-up periods in mind.",
      },
      {
        title: "Ongoing support",
        text: "Bookkeeping, annual financial statements and tax returns for all companies from a single source.",
      },
    ],
    faq: [
      {
        question: "How much does it cost to set up a holding company?",
        answer: "We charge for our advice in accordance with the German Tax Consultants’ Fee Ordinance (StBVV) or as agreed; in addition, there are notary and registration fees and the share capital of the new GmbH. After the initial meeting, you receive a written quote.",
      },
      {
        question: "When is a holding company worthwhile?",
        answer: "Typically when your GmbH consistently makes profits you don’t need privately, or when participations, investments or a later sale are planned. We work out the figures for your specific case.",
      },
      {
        question: "Can I transfer an existing GmbH into a holding structure retrospectively?",
        answer: "Yes, usually tax-neutrally through a contribution or a share-for-share exchange. Lock-up periods and valuation issues must be carefully observed.",
      },
      {
        question: "Are there lock-up periods?",
        answer: "Yes. If shares are contributed by way of a share-for-share exchange, a lock-up period of seven years usually applies; a sale within this period can trigger tax retrospectively. That is why we plan the structure with your goals in mind.",
      },
      {
        question: "What running costs are involved?",
        answer: "An additional company means separate bookkeeping, annual financial statements and tax returns. We weigh these costs against the tax advantage before you decide.",
      },
      {
        question: "Do I need a notary for the holding company?",
        answer: "Yes. The formation of a GmbH and the transfer of GmbH shares must be notarised. We work with your notary or recommend experienced partners.",
      },
    ],
    related: [
      "holding-gmbh-wann-lohnt-sie-sich",
      "freiberufler-gmbh-oder-einzelpraxis",
      "unternehmensnachfolge-frueh-planen",
    ],
  },
  "tax-planning-corporations": {
    occasions: [
      {
        title: "Your GmbH is profitable",
        text: "We continually review how profits can be used tax-efficiently — as salary, dividends or investment.",
      },
      {
        title: "You are a shareholder-managing director",
        text: "Salary, bonus and pension commitment must be at arm’s length, otherwise there is a risk of a hidden profit distribution.",
      },
      {
        title: "A tax audit is coming up",
        text: "We prepare the audit, accompany the discussions and represent you in objection proceedings.",
      },
      {
        title: "You want to reward your team tax-efficiently",
        text: "We structure benefits in kind, allowances and other benefits so that more ends up in your employees’ net pay.",
      },
    ],
    scope: [
      {
        title: "Ongoing advice",
        icon: "/images/services/icon-steuergestaltung.svg",
        items: [
          "Preparation of business tax returns",
          "Design of tax-saving structures",
          "Tax-optimised employee benefits (§ 37b EStG, benefits in kind)",
          "International tax law",
        ],
      },
      {
        title: "Audits & proceedings",
        icon: "/images/services/icon-pruefung.svg",
        items: [
          "Support during tax audits",
          "Review of tax assessments and objections",
          "Litigation before the tax courts",
          "Coordination with the tax office",
        ],
      },
    ],
    stepsTitle: ["Ongoing advice,", "not a one-off"],
    stepsIntro: "Tax planning is not a project but an ongoing process.",
    steps: [
      {
        title: "Review",
        text: "We analyse the financial statements, contracts and remuneration of your GmbH and its shareholders.",
      },
      {
        title: "Planning concept",
        text: "We show where the tax burden can be reduced — with figures for your case.",
      },
      {
        title: "Implementation",
        text: "We adjust contracts, remuneration and benefits together with you.",
      },
      {
        title: "Ongoing returns",
        text: "We prepare corporation tax, trade tax and VAT returns on time.",
      },
      {
        title: "Annual review",
        text: "At least once a year, we check whether the structure still fits your situation and the current legal position.",
      },
    ],
    faq: [
      {
        question: "How much does ongoing tax support for a GmbH cost?",
        answer: "Fees are based on the German Tax Consultants’ Fee Ordinance (StBVV) and the scope of work — for example turnover, total assets and the number of returns. After the initial meeting, you receive a written quote; ongoing services can be agreed as a flat fee if you wish.",
      },
      {
        question: "How high should my managing director salary be?",
        answer: "It must be at arm’s length, otherwise there is a risk of a hidden profit distribution. We find the balance between salary, bonus, pension commitments and dividends that results in the lowest overall tax.",
      },
      {
        question: "What is a hidden profit distribution?",
        answer: "Remuneration or a benefit granted to shareholders that does not pass an arm’s length test — such as an excessive salary or an interest-free loan. The tax office treats it like a dividend. We draft contracts so that this does not happen.",
      },
      {
        question: "Do you support us during a tax audit?",
        answer: "Yes. We prepare for the audit with you, attend meetings with the auditor and represent you in objection proceedings.",
      },
      {
        question: "Do you also review the GmbH’s tax assessments?",
        answer: "Yes. We check every assessment against the return and file an objection in good time if there are discrepancies.",
      },
      {
        question: "How often do we discuss planning opportunities?",
        answer: "At least once a year as part of the year-end review — and whenever something significant changes for you or in tax law.",
      },
    ],
    related: [
      "sachbezuege-mitarbeiter-steuerfrei-belohnen",
      "firmenwagen-ein-prozent-oder-fahrtenbuch",
      "investitionsabzugsbetrag-steuern-sparen",
    ],
  },
  "business-succession": {
    occasions: [
      {
        title: "You want to hand over your business within the family",
        text: "We plan the gift or inheritance so that tax-free allowances and relief rules are used to best effect.",
      },
      {
        title: "You are looking for an external successor",
        text: "With a sound valuation and the right structure, you go into the sale well prepared.",
      },
      {
        title: "You want to transfer assets early",
        text: "Tax-free allowances become available again every ten years — starting early means you can use them several times.",
      },
      {
        title: "You want to pool family assets",
        text: "A family pool allows assets to be managed jointly and transferred tax-efficiently step by step.",
      },
    ],
    scope: [
      {
        title: "Succession & transfer",
        icon: "/images/specializations/icon-6.svg",
        items: [
          "Inheritance and gift tax",
          "Transfer of shares subject to a reserved usufruct",
          "Drafting of articles of association for various legal forms",
          "Use of inheritance and gift tax reliefs",
        ],
      },
      {
        title: "Business management support",
        icon: "/images/services/icon-betriebswirtschaft.svg",
        items: [
          "Business valuation",
          "Family pool: pooling assets and transferring them tax-efficiently",
          "Profitability and liquidity planning",
          "Restructuring before the handover",
        ],
      },
    ],
    stepsTitle: ["Succession", "with a plan"],
    stepsIntro: "Start early, hand over step by step.",
    steps: [
      {
        title: "Initial meeting and objectives",
        text: "Who should take over, when and on what terms? We clarify your goals.",
      },
      {
        title: "Business valuation",
        text: "From the annual financial statements and planning, we determine a reliable business value.",
      },
      {
        title: "Tax concept",
        text: "We compare gift, inheritance and sale and make use of tax-free allowances and reliefs.",
      },
      {
        title: "Implementation with notary and lawyer",
        text: "We coordinate contracts and transfers closely with your legal advisers.",
      },
      {
        title: "Support after the handover",
        text: "We keep track of deadlines such as retention periods and continue to support both the transferor and the successor.",
      },
    ],
    faq: [
      {
        question: "How much does business succession advice cost?",
        answer: "That depends on the scope — from an initial analysis to full support. We charge in accordance with the German Tax Consultants’ Fee Ordinance (StBVV) or a fee agreement and give you a written quote after the initial meeting.",
      },
      {
        question: "When should I start planning my succession?",
        answer: "Ideally five to ten years before the planned handover. Tax-free allowances become available again every ten years, and many relief rules require certain periods to be observed.",
      },
      {
        question: "How is the value of my business determined?",
        answer: "We prepare a sound business valuation using recognised methods — as a basis for negotiations, for inheritance and gift tax and for a fair solution within the family.",
      },
      {
        question: "What is a family pool?",
        answer: "A company — usually an asset-managing GbR or KG — into which assets are contributed and in which family members hold interests. This allows assets to be managed jointly and transferred step by step, often subject to a reserved usufruct.",
      },
      {
        question: "What happens if I don’t make succession arrangements?",
        answer: "Then statutory succession applies. This can lead to unwanted shareholdings, family disputes and a higher tax burden — especially if relief rules for business assets remain unused.",
      },
      {
        question: "Do you work with notaries and lawyers?",
        answer: "Yes. We coordinate the articles of association, will and tax structuring closely with your legal advisers — or recommend experienced partners.",
      },
    ],
    related: [
      "unternehmensnachfolge-frueh-planen",
      "erbschaft-schenkung-freibetraege-nutzen",
      "holding-gmbh-wann-lohnt-sie-sich",
    ],
  },
  "tax-advice-private-individuals": {
    occasions: [
      {
        title: "You have several types of income",
        text: "Salary, dividends, investment income and rental income all interact — we keep an eye on how they work together.",
      },
      {
        title: "You own or are buying property",
        text: "For acquisition, renovation and letting, we make use of depreciation and avoid pitfalls.",
      },
      {
        title: "You are an executive with a high income",
        text: "We claim income-related expenses, special expenses and pension and insurance contributions in full.",
      },
      {
        title: "Your tax assessment is wrong",
        text: "We review it and file an objection in good time if there are discrepancies.",
      },
    ],
    scope: [
      {
        title: "Tax return & assessment",
        icon: "/images/services/icon-privat.svg",
        items: [
          "Income tax return including all schedules",
          "Investment income and the more-favourable-treatment test (Günstigerprüfung)",
          "Review of the tax assessment, objection in case of discrepancies",
          "Adjustment of tax prepayments",
        ],
      },
      {
        title: "Property",
        icon: "/images/specializations/icon-7.svg",
        items: [
          "Enhanced depreciation (§§ 7h, 7i, 7b EStG)",
          "Acquisition vs. production costs for renovations",
          "Avoiding classification as a commercial property dealer",
          "Letting and leasing, maintenance expenses",
        ],
      },
    ],
    stepsTitle: ["Your return,", "minimal effort"],
    stepsIntro: "We take care of it — you just provide the documents.",
    steps: [
      {
        title: "Initial meeting",
        text: "We clarify your types of income, properties and any special circumstances.",
      },
      {
        title: "Checklist and documents",
        text: "You receive a personal checklist and submit your documents digitally or on paper.",
      },
      {
        title: "Preparation of the return",
        text: "We prepare your income tax return with all schedules.",
      },
      {
        title: "Review before submission",
        text: "We go through all points with you and tell you the expected tax burden.",
      },
      {
        title: "Assessment review",
        text: "We check every assessment against the return — and file an objection if there are discrepancies.",
      },
    ],
    faq: [
      {
        question: "How much does a tax adviser charge for an income tax return?",
        answer: "Fees are based on the German Tax Consultants’ Fee Ordinance (StBVV) and depend mainly on the level of your income and the number of schedules. After the initial meeting, you receive a written quote.",
      },
      {
        question: "Is a tax adviser worthwhile for my income tax return?",
        answer: "Especially with several types of income — such as salary, shareholdings and rental income — we regularly find deductions and structuring options that far exceed the cost of our advice.",
      },
      {
        question: "When does my tax return have to be filed?",
        answer: "If you prepare your return yourself, you generally have until 31 July of the following year. With a tax adviser, a longer deadline applies — we plan it with you.",
      },
      {
        question: "Which documents do you need from me?",
        answer: "Depending on your situation, payroll tax certificates, receipts for income-related and special expenses, rental documents and investment income statements. We will give you a personal checklist.",
      },
      {
        question: "What is a commercial property dealer?",
        answer: "Anyone who buys and resells more than three properties within roughly five years may be classed as a commercial dealer — with trade tax and income tax on the profits. We review your plans in advance.",
      },
      {
        question: "Do you also review my tax assessment?",
        answer: "Yes. Every assessment is checked against the return; if there are discrepancies, we file an objection on your behalf.",
      },
    ],
    related: [
      "steuererklaerung-diese-unterlagen-brauchen-wir",
      "handwerker-haushaltshilfe-steuern-sparen",
      "grundsteuer-bescheid-pruefen",
    ],
  },
  "digital-process-optimisation": {
    occasions: [
      {
        title: "You still work with paper folders",
        text: "We switch your document capture to digital — the originals stay with you.",
      },
      {
        title: "You want to see your figures sooner",
        text: "With connected bank accounts and digital receipts, reports are available promptly.",
      },
      {
        title: "E-invoicing is coming your way",
        text: "We set up the receipt and processing of electronic invoices together with you.",
      },
      {
        title: "You want to work together from anywhere",
        text: "Documents, coordination and consultations run digitally — across locations, too.",
      },
    ],
    scope: [
      {
        title: "Digital accounting",
        icon: "/images/services/icon-digital.svg",
        items: [
          "DATEV Unternehmen online",
          "Digital transmission of documents to our firm",
          "Introduction of digital document capture and interfaces",
          "AI-assisted document recognition and posting suggestions",
        ],
      },
      {
        title: "Digital collaboration",
        icon: "/images/services/icon-zusammenarbeit.svg",
        items: [
          "Consultations by video conference with end-to-end encryption",
          "Digital payroll processes and employee self-service",
          "Individual process analysis and implementation support",
          "Fast access to business and HR reports",
        ],
      },
    ],
    stepsTitle: ["Step by step", "to digital"],
    stepsIntro: "We plan the switch together — without interrupting your day-to-day business.",
    steps: [
      {
        title: "Process analysis",
        text: "We look at how receipts, invoices and payments are currently handled in your business.",
      },
      {
        title: "Set-up",
        text: "We set up DATEV Unternehmen online, the bank connection and interfaces to your invoicing software.",
      },
      {
        title: "Training",
        text: "We show your team the new workflows — in person or by video.",
      },
      {
        title: "Switchover",
        text: "Your accounting continues digitally, seamlessly picking up where it left off.",
      },
      {
        title: "Ongoing optimisation",
        text: "We regularly check where further steps can be automated.",
      },
    ],
    faq: [
      {
        question: "How much does switching to digital accounting cost?",
        answer: "We charge for the set-up based on time spent, and for ongoing bookkeeping in accordance with the German Tax Consultants’ Fee Ordinance (StBVV) or a flat fee; DATEV usage fees may also apply. In the initial meeting, we estimate the effort for your business.",
      },
      {
        question: "Do I need special software?",
        answer: "No. DATEV Unternehmen online runs in your browser. We set up your access and connect your bank accounts and — if you wish — your invoicing software.",
      },
      {
        question: "How secure is my data?",
        answer: "The data is stored in DATEV eG’s data centres in Germany, encrypted and archived in an audit-proof manner.",
      },
      {
        question: "Do I still have to keep paper receipts?",
        answer: "In principle, the statutory retention periods apply. If paper receipts are replaced by scanning according to a documented procedure, the originals may be destroyed in many cases — we check this for your documents.",
      },
      {
        question: "What role does AI play in your accounting?",
        answer: "AI-assisted tools recognise documents and suggest postings. We check every posting — responsibility remains with us.",
      },
      {
        question: "How long does the switch take?",
        answer: "Usually a few weeks. We train your team and adapt the workflows to your business step by step.",
      },
    ],
    related: [
      "datev-unternehmen-online-belege-digital",
      "e-rechnung-pflicht-was-unternehmen-jetzt-tun-sollten",
      "gobd-ordnung-digitale-buchhaltung",
    ],
  },
  "business-consulting": {
    occasions: [
      {
        title: "You are planning an investment",
        text: "Profitability and financial plans show whether and how the investment will pay off.",
      },
      {
        title: "Results are falling short of expectations",
        text: "We analyse your cost structure and contribution margins and show where you can take action.",
      },
      {
        title: "A bank meeting is coming up",
        text: "We prepare plans and reports so that they can serve as a basis for financing.",
      },
      {
        title: "Your business is growing",
        text: "With cost and performance accounting, you can see which areas are profitable.",
      },
    ],
    scope: [
      {
        title: "Analysis & cost accounting",
        icon: "/images/services/icon-betriebswirtschaft.svg",
        items: [
          "Analysis and optimisation of the cost structure",
          "Setting up cost and performance accounting",
          "Evaluation of key business figures",
          "Comparison with previous years and target figures",
        ],
      },
      {
        title: "Planning",
        icon: "/images/services/icon-planung.svg",
        items: [
          "Profitability planning",
          "Cost planning",
          "Financial and liquidity planning",
          "Documents for banks and investment decisions",
        ],
      },
    ],
    stepsTitle: ["From figures", "to decisions"],
    stepsIntro: "Structured analysis, realistic planning.",
    steps: [
      {
        title: "Initial meeting and question",
        text: "We clarify which decision is pending and which figures you need for it.",
      },
      {
        title: "Analysis",
        text: "From your bookkeeping and annual financial statements, we analyse your cost structure and key figures.",
      },
      {
        title: "Planning",
        text: "We prepare profitability, cost and financial plans — based on your assumptions.",
      },
      {
        title: "Discussion",
        text: "We explain the results and set out your options for action.",
      },
      {
        title: "Ongoing monitoring",
        text: "On request, we regularly compare plan and actual figures and adjust the planning.",
      },
    ],
    faq: [
      {
        question: "How much does business management consulting cost?",
        answer: "We charge for our advice based on time spent or in accordance with the German Tax Consultants’ Fee Ordinance (StBVV). After the initial meeting, you receive a written quote for your specific question.",
      },
      {
        question: "Who is business management consulting suitable for?",
        answer: "For businesses of any size that want to know their costs and plan their development — especially before investments, during growth or when results fall short of expectations.",
      },
      {
        question: "How does it differ from the BWA?",
        answer: "The management report (BWA) shows what has happened. In our consulting, we look ahead: we plan, compare scenarios and derive decisions.",
      },
      {
        question: "Which documents do you need?",
        answer: "Bookkeeping records and annual financial statements are usually sufficient. If we already handle your accounting, we have the figures to hand and can start right away.",
      },
      {
        question: "Do you also support us in bank meetings?",
        answer: "Yes. We prepare profitability and financial plans so that they serve as a basis for financing discussions.",
      },
      {
        question: "How often should the planning be updated?",
        answer: "At least once a year — and whenever key assumptions change, such as turnover, costs or financing.",
      },
    ],
    related: [
      "investitionsabzugsbetrag-steuern-sparen",
      "jahresabschluss-fristen-unterlagen",
      "freiberufler-gmbh-oder-einzelpraxis",
    ],
  },
};
