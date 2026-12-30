// All the text on the site lives in this one file.
// To change anything (a project, a number, a link), edit it here.

export const profile = {
  name: "Ansari Affan",
  role: "AI Automation Specialist",
  location: "Mumbai, India",
  headline: "I build the internal tools a business runs on.",
  intro:
    "I turn messy daily operations into web apps that people use every day: order and payment reconciliation, HR and attendance, lead follow-ups and ad reporting. I build with Claude Code, Supabase and Vercel, from the first spec to the last fix.",
  email: "ansariaffan598@gmail.com",
  linkedin: "https://www.linkedin.com/in/ansari-affan-206b07374",
  github: "https://github.com/ansariaffan598-code",
  resume: "/Ansari_Affan_Resume.pdf",
};

// The "totals" line under the intro. Check with your manager before
// publishing company money figures, and remove any you can't share.
export const totals = [
  { value: "4", label: "internal apps built for one company" },
  { value: "~17", label: "people using my HR app every day" },
  { value: "₹4.8L+", label: "recovered from abandoned carts" },
  { value: "₹3L+", label: "unrecovered money found in testing" },
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  year: string;
  summary: string;
  problem: string;
  built: string[];
  result: string;
  stack: string[];
  // Put screenshots in /public/projects/<slug>/ and list them here,
  // e.g. ["/projects/taskregister/1.png"]. The section stays hidden until you add one.
  images: string[];
  // A link to a demo video (YouTube unlisted, Loom, Google Drive). Leave "" to hide.
  video: string;
  // Public GitHub link. Leave "" while the repo is private.
  code: string;
  // Shown instead of the GitHub link while "code" is empty.
  codeNote: string;
};

export const projects: Project[] = [
  {
    slug: "ecom-control-tower",
    name: "E-com Control Tower",
    kind: "Order-level profit and exceptions",
    year: "2026, in progress",
    summary:
      "Lines up every online order across Shopify, two couriers and Razorpay, so the team sees real profit and the money that is stuck.",
    problem:
      "Order, parcel and payment data sat in four separate tools: Shopify, Shiprocket, Shipdelight and Razorpay. Nobody could see the real profit on an order, or which parcels and payments had quietly gone missing.",
    built: [
      "Joins all four sources by exact order ID and parcel ID, read-only, with no customer personal data stored.",
      "Live status of every parcel, plus a daily action list of stuck, returned and lost parcels with an owner for each.",
      "Per-order matching of COD remittances and Razorpay payouts, so unpaid money shows up on its own.",
    ],
    result:
      "Surfaced ₹3L+ of unrecovered money during testing: overdue COD remittances, paid-then-cancelled orders with no refund on record, and courier weight overcharges.",
    stack: ["Cloudflare Workers", "Supabase (Postgres)", "Shopify API", "Shiprocket API", "Shipdelight API", "Razorpay API"],
    images: [],
    video: "",
    code: "",
    codeNote: "The code belongs to the company, so the repository is private. I'm happy to walk you through it.",
  },
  {
    slug: "taskregister",
    name: "TaskRegister",
    kind: "HR, tasks and attendance",
    year: "2026",
    summary:
      "Replaced paper task registers and hand-calculated attendance with one app that about 17 people open every day.",
    problem:
      "Tasks were tracked in paper registers, and attendance, late marks and salary deductions were worked out by hand from the attendance machine's exports.",
    built: [
      "Role-based dashboards for about 15 employees and 2 managers, with task status rules enforced in the database.",
      "Attendance machine exports become late marks, half days and salary deductions automatically, with manager overrides and an audit trail.",
      "Leave balances, Excel payroll export, real-time sync, and an installable mobile app (PWA).",
    ],
    result: "Paper registers and manual attendance are gone. The team of about 17 uses it daily.",
    stack: ["Next.js", "TypeScript", "Supabase Auth", "Row Level Security", "Supabase Realtime", "Vercel", "PWA"],
    images: [],
    video: "",
    code: "",
    codeNote: "The code belongs to the company, so the repository is private. I'm happy to walk you through it.",
  },
  {
    slug: "lead-manager",
    name: "Lead Manager",
    kind: "Abandoned-cart recovery CRM",
    year: "2026",
    summary:
      "Gives the calling team one place to work abandoned-cart leads, and tells them automatically when a lead has bought.",
    problem:
      "Shoppers left carts on the online store. The calling team needed one place to get assigned leads, log calls and follow-ups, and know who had already ordered.",
    built: [
      "Lead assignment, call tracking and follow-up reminders for each agent.",
      "Shopify sync that detects when a lead places an order and marks it converted.",
      "Per-agent targets and progress for admins.",
    ],
    result: "₹4.8L+ recovered from 3,000+ leads.",
    stack: ["Next.js", "TypeScript", "Supabase", "Shopify API", "Vercel"],
    images: [],
    video: "",
    code: "",
    codeNote: "The code belongs to the company, so the repository is private. I'm happy to walk you through it.",
  },
  {
    slug: "ads-sales-dashboard",
    name: "Ads & Sales Dashboard",
    kind: "Marketing analytics",
    year: "2026",
    summary:
      "Puts Meta Ads, Google Ads and Shopify in one view, without counting the same sale twice.",
    problem:
      "Meta Ads and Google Ads each claim their own revenue, which rarely matches what Shopify actually sold. Reading them side by side gave an inflated ROAS.",
    built: [
      "One dashboard combining Meta Ads, Google Ads and Shopify, refreshed by scheduled syncs.",
      "Ad-platform revenue kept separate from real Shopify revenue, so ROAS is never double counted.",
    ],
    result: "Ad spend is now read against real sales, in one place.",
    stack: ["Next.js", "Supabase", "Vercel cron jobs", "Meta Ads API", "Google Ads API", "Shopify API"],
    images: [],
    video: "",
    code: "",
    codeNote: "The code belongs to the company, so the repository is private. I'm happy to walk you through it.",
  },
  {
    slug: "fruit-quality-detection",
    name: "Fruit Quality Detection",
    kind: "Computer vision, final-year project",
    year: "2025–2026",
    summary:
      "A camera-and-hardware system that spots defects in fruit and sorts it in real time.",
    problem:
      "Sorting fruit by quality by eye is slow and inconsistent. The goal was a system that could detect defects and sort fruit automatically.",
    built: [
      "Defect detection and classification with YOLOv11s and OpenCV.",
      "Iterated on the training data to improve accuracy.",
      "Integrated with hardware for an end-to-end, real-time sorting system.",
    ],
    result: "A working real-time sorting system, built as my B.E. major project.",
    stack: ["Python", "OpenCV", "YOLOv11"],
    images: [],
    video: "",
    code: "",
    codeNote: "The repository isn't public yet. I'm happy to walk you through it.",
  },
];

export const steps = [
  {
    title: "Write the spec",
    text: "Map the process with the people who do it, then write down what the app must do and what it must never do.",
  },
  {
    title: "Build with Claude Code",
    text: "I direct Claude Code to write the code and review every change against the spec, one module at a time.",
  },
  {
    title: "Test with real data",
    text: "Run it against real exports before anyone relies on it, and fix every number that doesn't match.",
  },
  {
    title: "Ship and keep improving",
    text: "Deploy on Vercel or Cloudflare, hand it to the team, and keep fixing what they report.",
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "SQL", "HTML", "CSS"] },
  { group: "Stack", items: ["Next.js", "TypeScript", "Supabase", "Vercel", "Cloudflare Workers", "PWA"] },
  { group: "Integrations", items: ["Shopify", "Shiprocket", "Shipdelight", "Razorpay", "Meta Ads", "Google Ads"] },
  { group: "AI", items: ["Claude Code", "Spec and prompt writing", "LangGraph", "OpenCV", "YOLOv11"] },
];

export const experience = [
  {
    when: "Oct 2026 – now",
    title: "AI Automation Specialist",
    where: "Multi Import LLP, Mumbai",
    text: "Building E-com Control Tower for the Armaf online store. Converted from intern to full-time in 3 months.",
  },
  {
    when: "Jul – Sep 2026",
    title: "AI Automation Intern",
    where: "Multi Import LLP, Mumbai",
    text: "Built and deployed TaskRegister, Lead Manager and the Ads & Sales Dashboard end to end. All three are in daily use across HR, sales, marketing and operations.",
  },
  {
    when: "2022 – 2026",
    title: "B.E., Electronics & Telecommunication",
    where: "M.H. Saboo Siddik College of Engineering, Mumbai",
    text: "Major project: Fruit Quality Detection with YOLOv11 and OpenCV.",
  },
];

export const certifications = [
  { name: "Agentic AI for Beginners: Build AI Agents with LangGraph", by: "Udemy", when: "Dec 2026" },
  { name: "Generative AI for Beginners", by: "Udemy", when: "Aug 2026" },
  { name: "Python for OOP: The A-to-Z OOP Python Programming Course", by: "Udemy", when: "Dec 2025" },
  { name: "Python from Zero-to-Hero", by: "Udemy", when: "Oct 2025" },
];

// Sample rows for the ledger at the top of the page. These are made up
// for illustration only. Never put real order or customer data here.
export const ledgerRows = [
  { order: "#1042", value: "₹2,499", parcel: "Delivered", money: "Payout received", check: "ok" as const },
  { order: "#1043", value: "₹1,899", parcel: "Delivered 12 days ago", money: "COD not remitted", check: "flag" as const },
  { order: "#1044", value: "₹3,150", parcel: "Cancelled", money: "Paid, no refund on record", check: "flag" as const },
  { order: "#1045", value: "₹2,499", parcel: "Delivered", money: "COD remitted", check: "ok" as const },
  { order: "#1046", value: "₹1,250", parcel: "Billed 1.5 kg, weighs 0.5 kg", money: "Overcharge", check: "flag" as const },
  { order: "#1047", value: "₹4,200", parcel: "Delivered", money: "Payout received", check: "ok" as const },
];
