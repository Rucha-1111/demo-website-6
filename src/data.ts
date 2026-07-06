/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StatItem, AchievementItem, ServiceItem, TeamMember, InsightArticle } from "./types";

export const FIRM_STATS: StatItem[] = [
  {
    id: "exp",
    value: "28",
    numericValue: 28,
    suffix: "+",
    label: "Years of Excellence",
    sublabel: "Est. 1998, advising blue-chip enterprises and private capital",
    icon: "ShieldAlert", // Standardized to use Lucide React icons dynamically
  },
  {
    id: "assets",
    value: "14.5",
    numericValue: 14.5,
    suffix: "B+",
    label: "Capital Advised",
    sublabel: "Overseeing transaction values and portfolio tax planning structures",
    icon: "BadgeDollarSign",
  },
  {
    id: "clients",
    value: "450",
    numericValue: 450,
    suffix: "+",
    label: "Corporate Clients",
    sublabel: "Long-standing partnerships with listed companies & family offices",
    icon: "Building2",
  },
  {
    id: "compliance",
    value: "100",
    numericValue: 100,
    suffix: "%",
    label: "Audit Assurance",
    sublabel: "Clean opinion rate upheld in global regulatory compliance audits",
    icon: "CheckSquare",
  },
];

export const INDUSTRIES_SERVED = [
  { name: "Financial Services & Private Equity", code: "FS", icon: "TrendingUp", desc: "Complex cross-border fund compliance and leverage planning." },
  { name: "Tech & High-Growth Startups", code: "TECH", icon: "Cpu", desc: "R&D tax credits, intellectual property valuation, and pre-IPO auditing." },
  { name: "Real Estate & Infrastructure", code: "RE", icon: "Home", desc: "Capital gains optimization, REIT auditing, and structured financing advisory." },
  { name: "Manufacturing & Supply Chain", code: "MFG", icon: "Factory", desc: "Cost accounting, global transfer pricing, and VAT optimization." },
  { name: "Healthcare & Life Sciences", code: "HEALTH", icon: "Activity", desc: "Regulatory funding compliance, government grant auditing, and dynamic scaling plans." },
  { name: "Family Offices & Ultra High Net Worth", code: "UHNW", icon: "Briefcase", desc: "Sovereign asset protection, trust structures, and inter-generational estate planning." },
];

export const OFFICE_LOCATIONS = [
  { city: "London", country: "United Kingdom", address: "40 Bank Street, Canary Wharf, London E14 5NR", phone: "+44 (0) 20 7458 9000", email: "london@vanguardca.com", timezone: "GMT" },
  { city: "New York", country: "United States", address: "One World Trade Center, Suite 85, New York, NY 10007", phone: "+1 (212) 555-0190", email: "ny@vanguardca.com", timezone: "EST" },
  { city: "Singapore", country: "Singapore", address: "Marina Bay Financial Centre, Tower 3, Singapore 018982", phone: "+65 6808 2000", email: "sg@vanguardca.com", timezone: "SGT" },
  { city: "Zurich", country: "Switzerland", address: "Bahnhofstrasse 12, 8001 Zürich", phone: "+41 (0) 44 211 4000", email: "zurich@vanguardca.com", timezone: "CET" },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    year: "2025",
    title: "Global Tax Structuring Firm of the Year",
    description: "Awarded for pioneering low-risk, fully compliant cross-border corporate restructuring protocols.",
    organization: "International Tax Review",
  },
  {
    id: "ach-2",
    year: "2023",
    title: "Top 10 Forensic Audit Practice",
    description: "Recognized for unrivaled digital-ledger analysis and corporate litigation readiness.",
    organization: "Chambers & Partners Advisory Guide",
  },
  {
    id: "ach-3",
    year: "2021",
    title: "Sovereign Trust Advisory Excellence",
    description: "Honored for developing highly resilient legacy-preservation structures for multinational business founders.",
    organization: "Global Wealth & Succession Forum",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "srv-audit",
    title: "Statutory & Forensic Audit",
    category: "audit",
    shortDesc: "Independent examination of financial books delivering absolute credibility to shareholders, boards, and regulatory registries.",
    longDesc: "Our audit methodology is designed to provide robust, objective assurance. We combine advanced data-driven analysis of transaction ledgers with thorough process reviews, ensuring your disclosures meet all local and international reporting standards (IFRS/US GAAP).",
    features: [
      "Public & Private Company Statutory Auditing",
      "Forensic Accounting & Asset Recovery Investigations",
      "Internal Controls Assessment (SOX Compliance)",
      "Digital Ledger Transaction Sampling & Reconciliation"
    ],
    metrics: "100% SEC/FRC compliance, over 1,200 statutory reports validated."
  },
  {
    id: "srv-tax",
    title: "Strategic Corporate Taxation",
    category: "tax",
    shortDesc: "Forward-looking tax alignment minimizing cash leakages through legitimate, sovereign, and cross-border statutory relief.",
    longDesc: "Tax is a strategic variable. We help corporate entities navigate ever-changing local tax codes, international treaties, and transfer pricing mandates to construct resilient structures. We emphasize robust planning backed by comprehensive documentation to mitigate audit risks.",
    features: [
      "Cross-Border Transfer Pricing Agreements & Documentation",
      "Advanced R&D Tax Credit & Patent Box Filings",
      "Post-Acquisition Corporate Tax Harmonization",
      "UHNW Private Wealth & Trust Structuring"
    ],
    metrics: "Average 18% tax efficiency improvement within strict legal boundaries."
  },
  {
    id: "srv-advisory",
    title: "M&A Advisory & Valuation",
    category: "advisory",
    shortDesc: "End-to-end deal guidance from thorough buy-side/sell-side financial due diligence to scientific business valuations.",
    longDesc: "Whether pursuing high-stakes acquisitions or planning a strategic exit, our advisory team delivers granular financial insights. We dissect the balance sheet of target companies to uncover hidden liabilities, assess earnings quality, and compute dynamic enterprise valuations.",
    features: [
      "Buy-Side & Sell-Side Financial Due Diligence (FDD)",
      "Independent Fairness Opinions & Asset Valuations",
      "Synergy Validation & Post-Merger Financial Integration",
      "Capital Structuring & Debt-Covenant Optimization"
    ],
    metrics: "$8.4B in combined transactions successfully completed."
  },
  {
    id: "srv-compliance",
    title: "Corporate Regulatory Assurance",
    category: "compliance",
    shortDesc: "Total corporate secretarial, regulatory disclosure, and governance risk compliance across major global hubs.",
    longDesc: "Stay ahead of regulatory shifts. We handle entity formation, continuous statutory registry maintenance, AML/KYC alignments, and modern ESG governance frameworks. We serve as the vital link between your company and state registries.",
    features: [
      "Corporate Secretary Support across UK, US, SG, and EU",
      "Continuous Beneficial Ownership & KYC Alignment",
      "Governance & Risk Committee Setup & Advisory",
      "ESG Financial Reporting Standards Alignment"
    ],
    metrics: "Zero regulatory penalties or delays across 28 years of administrative support."
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-1",
    name: "Sir Alistair Sterling",
    role: "Senior Managing Partner",
    qualification: "FCA, MA (Oxon)",
    bio: "With over 25 years advising FTSE 100 boards, Alistair specializes in corporate restructuring and international tax policy. Formerly a Senior Committee member at the International Accounting Standards Board (IASB).",
    specialization: ["International Tax Structuring", "Corporate Governance", "Boardroom Advisory"],
    image: "alistair_sterling",
    email: "a.sterling@vanguardca.com",
    linkedin: "https://linkedin.com/in/vanguard-alistair-sterling-mock"
  },
  {
    id: "tm-2",
    name: "Dr. Beatrice Vance",
    role: "Head of Audit & Assurance",
    qualification: "FCA, PhD in Finance",
    bio: "Beatrice leads our forensic and statutory audit divisions. She brings deep expertise in algorithmic fraud detection, machine learning audit tools, and high-stakes dispute resolution for sovereign entities.",
    specialization: ["Statutory Audit", "Forensic Accounting", "IFRS Compliance"],
    image: "beatrice_vance",
    email: "b.vance@vanguardca.com",
    linkedin: "https://linkedin.com/in/vanguard-beatrice-vance-mock"
  },
  {
    id: "tm-3",
    name: "Marcus Chen",
    role: "Partner, M&A & Private Equity",
    qualification: "CA, CFA Charterholder",
    bio: "Marcus commands our deal advisory division out of our Singapore office. He excels at identifying leverage opportunities, deal-structure safety, and precise valuations for tech-focused enterprises.",
    specialization: ["M&A Due Diligence", "Enterprise Valuation", "Private Equity Structures"],
    image: "marcus_chen",
    email: "m.chen@vanguardca.com",
    linkedin: "https://linkedin.com/in/vanguard-marcus-chen-mock"
  },
  {
    id: "tm-4",
    name: "Sophia Rossi",
    role: "Director, Tax Compliance & Advisory",
    qualification: "CTA, MBA (INSEAD)",
    bio: "Sophia specializes in capital gains optimization, R&D tax incentives, and private wealth consulting for founders and family offices across Switzerland and the UK.",
    specialization: ["Private Wealth Structuring", "R&D Tax Credits", "Estate Tax Planning"],
    image: "sophia_rossi",
    email: "s.rossi@vanguardca.com",
    linkedin: "https://linkedin.com/in/vanguard-sophia-rossi-mock"
  }
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: "art-1",
    title: "Navigating Pillar Two: International Tax Policy Demands for 2026/2027",
    category: "tax",
    date: "June 28, 2026",
    readTime: "7 min read",
    summary: "As global implementation of the OECD 15% minimum corporate tax gains traction, multinational enterprises must reassess local incentives, transfer pricing structures, and reporting software compatibility.",
    content: "The global corporate landscape is undergoing its most profound transformation in decades. The OECD's Pillar Two initiative, which seeks to enforce a minimum effective tax rate of 15% on multinational enterprises with revenues exceeding €750 million, has moved from agreement to active statutory reality.\n\n### The Challenge of Local Incentives\nMany nations have historically relied on tax holidays or specialized deductions to attract capital. Under Pillar Two, if a local entity's effective tax rate falls below 15%, other jurisdictions are permitted to levy a 'Top-Up Tax.' This effectively neutralizes localized tax incentives.\n\n### Transition Strategy\nBoards must immediately address their documentation:\n1. **Data Readiness**: Gather country-by-country (CbC) reporting logs with granular financial data.\n2. **Safe Harbour Reviews**: Assess eligibility for transitional CbC reporting safe harbours to delay complex calculations.\n3. **Accounting System Reconciliation**: Align tax software with general ledger systems to capture deferred tax assets accurately.",
    author: "Sir Alistair Sterling",
    authorRole: "Senior Managing Partner",
    tags: ["Pillar Two", "OECD", "International Tax", "Corporate Structuring"]
  },
  {
    id: "art-2",
    title: "Quality of Earnings: Key Safeguards in Buy-Side Financial Due Diligence",
    category: "strategy",
    date: "May 14, 2026",
    readTime: "5 min read",
    summary: "Reported EBITDA often paints an incomplete picture. This guide outlines how to normalize working capital, detect capital expenditure capitalizations, and calculate true cash flows during deal scouting.",
    content: "When pursuing a corporate acquisition, relying on audited statutory accounts is insufficient. A standard statutory audit certifies that the books conform to accounting standards; it does not evaluate whether earnings are sustainable, high-quality, or properly adjusted for integration.\n\n### Why EBITDA Lies\nEBITDA is frequently adjusted by sellers to paint an overly optimistic trajectory. To calculate 'Normalized EBITDA', an advisory firm must perform rigorous scrutiny:\n- **One-time Revenue Spikes**: Remove non-recurring contracts that will expire pre-closing.\n- **Capitalized R&D Expense**: Examine whether operational software costs are being capitalized to inflate immediate margins.\n- **Working Capital Manipulation**: Check if the seller is stretching accounts payable or aggressively collecting accounts receivable to show a temporary cash surplus.\n\n### The Real Cash Metric\nFocus on the Free Cash Flow conversion rate. A company showing high paper earnings but low operational cash generation warrants intense forensic examination.",
    author: "Marcus Chen",
    authorRole: "Partner, M&A",
    tags: ["M&A Advisory", "EBITDA Normalization", "Due Diligence", "Valuation"]
  },
  {
    id: "art-3",
    title: "The Shift in Corporate Disclosures: Preparing for Mandatory ESG Audit Trails",
    category: "regulatory",
    date: "April 03, 2026",
    readTime: "6 min read",
    summary: "With EU CSRD and SEC climate rules taking active effect, ESG KPIs are moving from marketing pamphlets to audited, statutory balance-sheet elements. Learn how to construct airtight verification pathways.",
    content: "We have passed the era of voluntary sustainability marketing. Under the Corporate Sustainability Reporting Directive (CSRD) in Europe and similar SEC directives, sustainability disclosures now carry the same legal liability as financial columns.\n\n### The Double Materiality Standard\nCompanies must report not only how climate risk impacts their enterprise value (outside-in), but also how their operations impact the surrounding environment (inside-out).\n\n### Setting Up the Audit Trail\nJust as we verify double-entry cash journals, auditors will now require documented proof of carbon footprint assertions, supply-chain compliance forms, and resource-usage certificates.\n1. **Ledger System for ESG**: Treat Scope 1, 2, and 3 emissions as items in an inventory ledger.\n2. **Statutory Alignment**: Incorporate ESG reporting directly into the management report, utilizing XBRL tagging for ease of digital lookup.",
    author: "Dr. Beatrice Vance",
    authorRole: "Head of Audit & Assurance",
    tags: ["ESG Audit", "Corporate Disclosure", "CSRD Compliance", "Governance"]
  }
];
