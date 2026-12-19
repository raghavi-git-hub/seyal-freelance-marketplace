export interface Freelancer {
  id: string;
  name: string;
  initials: string;
  role: string;
  location: string;
  timezone: string;
  hourlyRate: number;
  rating: number;
  reviewsCount: number;
  jobSuccess: number;
  responseTime: string;
  online: boolean;
  topRated: boolean;
  verified: boolean;
  totalEarned: string;
  completedJobs: number;
  repeatClients: string;
  availability: string;
  gradient: string;
  bio: string;
  skills: { name: string; level: number; category: string }[];
  tags: string[];
  portfolio: {
    id: string;
    title: string;
    category: "Fintech" | "AI & SaaS" | "Design Systems" | "Mobile";
    year: string;
    client: string;
    impact: string;
    summary: string;
    deliverables: string[];
    gradient: string;
  }[];
  reviews: {
    id: string;
    author: string;
    company: string;
    rating: number;
    date: string;
    contractValue: string;
    comment: string;
  }[];
}

export interface Project {
  id: string;
  title: string;
  client: string;
  clientVerified: boolean;
  clientRating: number;
  category: string;
  budgetType: "Fixed" | "Hourly";
  budgetLabel: string;
  budgetValue: number;
  experience: "Intermediate" | "Senior" | "Expert";
  postedAgo: string;
  proposals: number;
  matchScore: number;
  status: "Open" | "In Progress" | "Completed" | "Draft" | "Pending Review";
  duration: string;
  description: string;
  deliverables: string[];
  skills: string[];
}

export interface Proposal {
  id: string;
  projectTitle: string;
  freelancerName: string;
  freelancerRole: string;
  initials: string;
  gradient: string;
  bid: number;
  timeline: string;
  rating: number;
  matchScore: number;
  message: string;
  submittedAgo: string;
  status: "Top Match" | "Shortlisted" | "New" | "Declined";
}

export const HERO_PHRASES = [
  "developers",
  "designers",
  "AI engineers",
  "writers",
  "product leads",
];

export const TRUST_LOGOS = [
  "NOVAPAY",
  "LINEARLABS",
  "HELIOX AI",
  "CRESTBANK",
  "PULSELAB",
  "VERTIX CLOUD",
  "ARCSTUDIO",
  "QUANTUMOPS",
];

export const CATEGORIES = [
  { id: "dev", title: "Web & Full-Stack", count: "18,420", subtitle: "Next.js, React, Node, Postgres", icon: "Code2", color: "from-violet-500 to-indigo-500" },
  { id: "design", title: "UI/UX & Product Design", count: "11,280", subtitle: "Figma, Systems, Motion", icon: "Palette", color: "from-fuchsia-500 to-violet-500" },
  { id: "ai", title: "AI & Machine Learning", count: "6,910", subtitle: "LLMs, RAG, Agents, Python", icon: "Cpu", color: "from-cyan-500 to-blue-500" },
  { id: "mobile", title: "Mobile Apps", count: "7,840", subtitle: "iOS Swift, Kotlin, React Native", icon: "Smartphone", color: "from-blue-500 to-cyan-500" },
  { id: "data", title: "Data & Analytics", count: "5,600", subtitle: "BI, SQL, dbt, Forecasting", icon: "BarChart3", color: "from-emerald-500 to-cyan-500" },
  { id: "copy", title: "Content & Copywriting", count: "9,310", subtitle: "SaaS Copy, Docs, Growth", icon: "PenTool", color: "from-amber-500 to-orange-500" },
  { id: "video", title: "Motion & 3D Video", count: "4,890", subtitle: "Product Films, Rive, Lottie", icon: "Video", color: "from-rose-500 to-violet-500" },
  { id: "sec", title: "Security & DevOps", count: "3,920", subtitle: "SOC2, AWS, Kubernetes", icon: "ShieldCheck", color: "from-emerald-500 to-blue-500" },
] as const;

export const MARKETPLACE_STATS = [
  { label: "Verified Freelancers", value: 85400, suffix: "+", detail: "Across 110+ countries" },
  { label: "Completed Projects", value: 24900, suffix: "+", detail: "98.4% milestone success" },
  { label: "Escrow Payouts", value: 148, prefix: "$", suffix: "M+", detail: "Zero payment chasing" },
  { label: "Average Rating", value: 4.9, decimals: 1, suffix: "/5", detail: "From 62,000+ reviews" },
];

export const FREELANCERS: Freelancer[] = [
  {
    id: "elena-rostova",
    name: "Elena Rostova",
    initials: "ER",
    role: "Staff Product Designer & Systems Architect",
    location: "London, UK",
    timezone: "GMT+0",
    hourlyRate: 115,
    rating: 4.9,
    reviewsCount: 84,
    jobSuccess: 98,
    responseTime: "32 min",
    online: true,
    topRated: true,
    verified: true,
    totalEarned: "$420,000+",
    completedJobs: 54,
    repeatClients: "78%",
    availability: "30 hrs / week",
    gradient: "from-violet-600 via-indigo-500 to-cyan-400",
    bio: "I partner with Series A–C startups to turn complex AI, fintech, and developer workflows into effortless, Linear-grade interfaces. Over 9 years leading design systems, Figma variable architectures, and end-to-end product launches.",
    skills: [
      { name: "Figma Design Systems", level: 98, category: "Design" },
      { name: "B2B SaaS & AI UX", level: 95, category: "Product" },
      { name: "Framer Motion Prototyping", level: 90, category: "Motion" },
      { name: "React & Tailwind CSS", level: 86, category: "Frontend" },
      { name: "Accessibility (WCAG AA)", level: 94, category: "Systems" },
    ],
    tags: ["Design Systems", "Figma", "Fintech UX", "Motion"],
    portfolio: [
      {
        id: "pf-1",
        title: "NovaPay Treasury Console",
        category: "Fintech",
        year: "2026",
        client: "NovaPay Inc.",
        impact: "+41% activation in 6 weeks",
        summary: "Redesigned multi-currency cashflow management, approval queues, and automated FX hedging workflows for 18,000 CFO teams.",
        deliverables: ["120+ Dark/Light screens", "Tokenized Figma library", "Interactive React prototype"],
        gradient: "from-violet-600 via-blue-600 to-cyan-500",
      },
      {
        id: "pf-2",
        title: "Heliox AI Agent Studio",
        category: "AI & SaaS",
        year: "2026",
        client: "Heliox AI",
        impact: "2.6× faster workflow setup",
        summary: "Visual node builder, prompt eval dashboard, and live citation viewer crafted for enterprise AI operations teams.",
        deliverables: ["Visual canvas UX", "Eval analytics suite", "Component spec"],
        gradient: "from-indigo-600 via-violet-600 to-fuchsia-500",
      },
      {
        id: "pf-3",
        title: "LinearLabs Core Token Library",
        category: "Design Systems",
        year: "2025",
        client: "LinearLabs",
        impact: "Cut UI dev time by 52%",
        summary: "Unified web and mobile components under semantic CSS variables, automated Storybook docs, and strict spacing scales.",
        deliverables: ["480+ components", "Dark/Light token pipeline", "Usage playbooks"],
        gradient: "from-slate-800 via-indigo-800 to-blue-700",
      },
      {
        id: "pf-4",
        title: "PulseLab iOS Coaching App",
        category: "Mobile",
        year: "2025",
        client: "PulseLab",
        impact: "4.9 App Store rating",
        summary: "Adaptive workout guidance, live biometric rings, and AI recovery insights built for one-handed gym sessions.",
        deliverables: ["iOS & Watch UI", "Haptic motion guide", "Onboarding funnel"],
        gradient: "from-cyan-500 via-blue-600 to-violet-600",
      },
      {
        id: "pf-5",
        title: "CrestBank Embedded Billing",
        category: "Fintech",
        year: "2025",
        client: "CrestBank",
        impact: "-34% support tickets",
        summary: "Self-serve invoicing, usage metering, and reconciliation tools embedded inside enterprise partner dashboards.",
        deliverables: ["Billing UX flows", "PDF invoice templates", "Empty & error states"],
        gradient: "from-emerald-500 via-teal-600 to-blue-600",
      },
      {
        id: "pf-6",
        title: "Vertix Cloud Observability",
        category: "AI & SaaS",
        year: "2025",
        client: "Vertix Cloud",
        impact: "48% faster incident triage",
        summary: "High-density log explorer, trace flamegraphs, and anomaly alert cards engineered for calm focus during outages.",
        deliverables: ["Dashboard architecture", "Chart styling kit", "Keyboard nav UX"],
        gradient: "from-blue-600 via-indigo-600 to-violet-700",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Hannah Lindqvist",
        company: "VP Product, NovaPay",
        rating: 5,
        date: "Jan 2026",
        contractValue: "$18,400",
        comment: "Elena rebuilt our entire treasury UX and design system in 5 weeks. Engineering velocity doubled immediately, and board demos now feel world-class.",
      },
      {
        id: "r2",
        author: "David Okafor",
        company: "CTO, Heliox AI",
        rating: 5,
        date: "Nov 2025",
        contractValue: "$12,800",
        comment: "Rare blend of sharp visual craft and deep technical empathy. Delivered pixel-perfect dark and light systems with zero handoff friction.",
      },
      {
        id: "r3",
        author: "Clara Mendes",
        company: "Founder, PulseLab",
        rating: 4.8,
        date: "Sep 2025",
        contractValue: "$9,600",
        comment: "Proactive, structured, and fast. Every sprint review felt like working with a founding design partner.",
      },
    ],
  },
  {
    id: "marcus-chen",
    name: "Marcus Chen",
    initials: "MC",
    role: "Senior Full-Stack & Next.js Architect",
    location: "San Francisco, US",
    timezone: "PST",
    hourlyRate: 130,
    rating: 5.0,
    reviewsCount: 62,
    jobSuccess: 100,
    responseTime: "24 min",
    online: true,
    topRated: true,
    verified: true,
    totalEarned: "$510,000+",
    completedJobs: 41,
    repeatClients: "82%",
    availability: "35 hrs / week",
    gradient: "from-blue-600 via-cyan-500 to-emerald-400",
    bio: "Full-stack product engineer specializing in high-throughput Next.js SaaS platforms, Stripe metered billing, Postgres performance, and real-time collaboration.",
    skills: [
      { name: "Next.js & TypeScript", level: 99, category: "Frontend" },
      { name: "Node.js & PostgreSQL", level: 95, category: "Backend" },
      { name: "Stripe Billing & Webhooks", level: 96, category: "Payments" },
      { name: "AWS & Edge Infra", level: 88, category: "Cloud" },
    ],
    tags: ["Next.js", "TypeScript", "Stripe", "Postgres"],
    portfolio: [],
    reviews: [],
  },
  {
    id: "devon-kim",
    name: "Devon Kim",
    initials: "DK",
    role: "AI / LLM Systems Engineer",
    location: "Toronto, CA",
    timezone: "EST",
    hourlyRate: 145,
    rating: 4.9,
    reviewsCount: 49,
    jobSuccess: 97,
    responseTime: "40 min",
    online: true,
    topRated: true,
    verified: true,
    totalEarned: "$360,000+",
    completedJobs: 33,
    repeatClients: "74%",
    availability: "25 hrs / week",
    gradient: "from-cyan-500 via-violet-500 to-fuchsia-500",
    bio: "I build production RAG pipelines, autonomous support agents, and rigorous LLM evaluation harnesses that cut hallucination rates below 1%.",
    skills: [
      { name: "Python & FastAPI", level: 97, category: "Backend" },
      { name: "LLM Agents & RAG", level: 96, category: "AI" },
      { name: "Vector Databases", level: 92, category: "Data" },
    ],
    tags: ["Python", "LLMs", "RAG", "FastAPI"],
    portfolio: [],
    reviews: [],
  },
  {
    id: "priya-sharma",
    name: "Priya Sharma",
    initials: "PS",
    role: "Product Growth & SaaS Copy Lead",
    location: "Bengaluru, IN",
    timezone: "IST",
    hourlyRate: 95,
    rating: 4.9,
    reviewsCount: 71,
    jobSuccess: 98,
    responseTime: "18 min",
    online: false,
    topRated: true,
    verified: true,
    totalEarned: "$285,000+",
    completedJobs: 68,
    repeatClients: "80%",
    availability: "40 hrs / week",
    gradient: "from-emerald-500 via-cyan-500 to-blue-500",
    bio: "Conversion-focused copywriter and PLG strategist helping B2B SaaS startups double landing page signups and clarify technical positioning.",
    skills: [
      { name: "B2B SaaS Copywriting", level: 98, category: "Writing" },
      { name: "Conversion Optimization", level: 94, category: "Growth" },
    ],
    tags: ["SaaS Copy", "CRO", "SEO", "Launch"],
    portfolio: [],
    reviews: [],
  },
  {
    id: "noah-kaplan",
    name: "Noah Kaplan",
    initials: "NK",
    role: "Principal Mobile & SwiftUI Engineer",
    location: "Berlin, DE",
    timezone: "CET",
    hourlyRate: 125,
    rating: 4.8,
    reviewsCount: 38,
    jobSuccess: 96,
    responseTime: "50 min",
    online: true,
    topRated: false,
    verified: true,
    totalEarned: "$240,000+",
    completedJobs: 29,
    repeatClients: "69%",
    availability: "20 hrs / week",
    gradient: "from-amber-500 via-rose-500 to-violet-600",
    bio: "Crafting buttery 120Hz iOS & React Native apps with offline-first sync, FaceID security, and polished gesture micro-interactions.",
    skills: [
      { name: "SwiftUI & UIKit", level: 96, category: "Mobile" },
      { name: "React Native", level: 91, category: "Mobile" },
    ],
    tags: ["SwiftUI", "React Native", "iOS", "Motion"],
    portfolio: [],
    reviews: [],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Fintech Analytics Web App & Design System",
    client: "NovaPay Inc.",
    clientVerified: true,
    clientRating: 4.9,
    category: "UI/UX & Product Design",
    budgetType: "Fixed",
    budgetLabel: "$12,000",
    budgetValue: 12000,
    experience: "Senior",
    postedAgo: "2h ago",
    proposals: 8,
    matchScore: 98,
    status: "Open",
    duration: "5 weeks",
    description:
      "Partner with our Series A team to redesign customer treasury dashboards, dark/light token architecture, and reusable React + Tailwind primitives.",
    deliverables: [
      "Tokenized Figma design system (dark & light)",
      "24 responsive web screens including mobile breakpoints",
      "Interactive motion prototype for board & dev handoff",
    ],
    skills: ["Figma", "Design Systems", "React", "TypeScript"],
  },
  {
    id: "proj-2",
    title: "Stripe Metered Billing & Subscription Portal",
    client: "LinearLabs",
    clientVerified: true,
    clientRating: 5.0,
    category: "Web & Full-Stack",
    budgetType: "Fixed",
    budgetLabel: "$8,500",
    budgetValue: 8500,
    experience: "Senior",
    postedAgo: "4h ago",
    proposals: 12,
    matchScore: 95,
    status: "In Progress",
    duration: "4 weeks",
    description:
      "Build multi-tier subscriptions, real-time metered usage charts, idempotent webhook processing, and downloadable PDF invoices in Next.js.",
    deliverables: [
      "Stripe Checkout + Customer Portal integration",
      "Usage metering pipeline with Postgres",
      "Playwright E2E tests for upgrade/downgrade flows",
    ],
    skills: ["Next.js", "Stripe", "PostgreSQL", "TypeScript"],
  },
  {
    id: "proj-3",
    title: "LLM Customer Support Copilot & Citations UI",
    client: "Heliox AI",
    clientVerified: true,
    clientRating: 4.8,
    category: "AI & Machine Learning",
    budgetType: "Hourly",
    budgetLabel: "$95–$130/hr",
    budgetValue: 14000,
    experience: "Expert",
    postedAgo: "6h ago",
    proposals: 14,
    matchScore: 92,
    status: "In Progress",
    duration: "6 weeks",
    description:
      "Develop a retrieval-augmented support assistant with streaming token responses, inline knowledge citations, and human-in-the-loop Slack escalation.",
    deliverables: [
      "FastAPI RAG service with vector search",
      "Streaming React chat UI with citation pills",
      "Evaluation harness covering 200 golden queries",
    ],
    skills: ["Python", "OpenAI", "FastAPI", "React"],
  },
  {
    id: "proj-4",
    title: "Cross-Platform Fitness Tracking App UI",
    client: "PulseLab",
    clientVerified: true,
    clientRating: 4.9,
    category: "Mobile Apps",
    budgetType: "Fixed",
    budgetLabel: "$6,800",
    budgetValue: 6800,
    experience: "Intermediate",
    postedAgo: "1d ago",
    proposals: 21,
    matchScore: 87,
    status: "Completed",
    duration: "3 weeks",
    description:
      "Design onboarding, live workout tracking, wearable sync, and weekly recovery insights screens for iOS and Android.",
    deliverables: [
      "36 mobile screens in Figma",
      "Micro-interaction specs for workout timer",
      "App Store screenshot kit",
    ],
    skills: ["Mobile UI", "iOS", "Prototyping", "Figma"],
  },
  {
    id: "proj-5",
    title: "Next.js 15 Enterprise Security Admin Portal",
    client: "Vertix Cloud",
    clientVerified: true,
    clientRating: 4.9,
    category: "Security & DevOps",
    budgetType: "Fixed",
    budgetLabel: "$15,500",
    budgetValue: 15500,
    experience: "Expert",
    postedAgo: "1d ago",
    proposals: 6,
    matchScore: 94,
    status: "Open",
    duration: "6 weeks",
    description:
      "Build RBAC policy builder, SSO/SAML onboarding wizard, real-time audit log stream, and automated compliance PDF exports.",
    deliverables: [
      "RBAC & audit log UI architecture",
      "SAML configuration wizard",
      "SOC2 evidence export module",
    ],
    skills: ["Next.js", "Security", "TypeScript", "AWS"],
  },
  {
    id: "proj-6",
    title: "Product Launch Positioning & SaaS Website Copy",
    client: "ArcStudio",
    clientVerified: true,
    clientRating: 4.7,
    category: "Content & Copywriting",
    budgetType: "Fixed",
    budgetLabel: "$3,600",
    budgetValue: 3600,
    experience: "Intermediate",
    postedAgo: "2d ago",
    proposals: 17,
    matchScore: 84,
    status: "Pending Review",
    duration: "2 weeks",
    description:
      "Craft sharp homepage messaging, pricing page framing, comparison guides, and launch email sequences for our v2 developer platform.",
    deliverables: [
      "Full homepage & pricing copy deck",
      "3 competitive landing pages",
      "5-part product launch email flow",
    ],
    skills: ["SaaS Copy", "CRO", "SEO", "Storytelling"],
  },
];

export const PROPOSALS: Proposal[] = [
  {
    id: "prop-1",
    projectTitle: "Fintech Analytics Web App & Design System",
    freelancerName: "Elena Rostova",
    freelancerRole: "Staff Product Designer",
    initials: "ER",
    gradient: "from-violet-600 to-cyan-500",
    bid: 11400,
    timeline: "5 weeks",
    rating: 4.9,
    matchScore: 98,
    message:
      "I recently rebuilt NovaPay's treasury workflows and can ship a full dark/light Figma variable architecture with Storybook handoff in 5 weeks.",
    submittedAgo: "25m ago",
    status: "Top Match",
  },
  {
    id: "prop-2",
    projectTitle: "Stripe Metered Billing & Subscription Portal",
    freelancerName: "Marcus Chen",
    freelancerRole: "Senior Full-Stack Engineer",
    initials: "MC",
    gradient: "from-blue-600 to-emerald-400",
    bid: 8200,
    timeline: "4 weeks",
    rating: 5.0,
    matchScore: 96,
    message:
      "Built 3 production Stripe metered billing flows using Next.js App Router, idempotent webhooks, and Postgres. Ready to start Monday.",
    submittedAgo: "2h ago",
    status: "Shortlisted",
  },
  {
    id: "prop-3",
    projectTitle: "LLM Customer Support Copilot & Citations UI",
    freelancerName: "Devon Kim",
    freelancerRole: "AI / LLM Systems Engineer",
    initials: "DK",
    gradient: "from-cyan-500 to-violet-500",
    bid: 13800,
    timeline: "6 weeks",
    rating: 4.9,
    matchScore: 94,
    message:
      "Includes RAG pipeline, citation pills, streaming response UI, and an automated 200-case evaluation suite to keep precision above 96%.",
    submittedAgo: "5h ago",
    status: "New",
  },
  {
    id: "prop-4",
    projectTitle: "Product Launch Positioning & SaaS Website Copy",
    freelancerName: "Priya Sharma",
    freelancerRole: "SaaS Copy & Growth Lead",
    initials: "PS",
    gradient: "from-emerald-500 to-blue-500",
    bid: 3400,
    timeline: "2 weeks",
    rating: 4.9,
    matchScore: 91,
    message:
      "Happy to share 4 before/after B2B SaaS hero rewrites that lifted demo conversion by 32–58% within 30 days.",
    submittedAgo: "1d ago",
    status: "New",
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    quote: "We hired a staff designer and two Next.js architects in 48 hours. Milestone escrow made executive sign-off completely effortless.",
    author: "Hannah Lindqvist",
    role: "VP of Product, NovaPay",
    initials: "HL",
    gradient: "from-violet-600 to-blue-500",
    rating: 5,
  },
  {
    id: "t2",
    quote: "The quality bar rivals top Silicon Valley studios at a fraction of agency overhead. Every freelancer brought shipped, verifiable work.",
    author: "David Okafor",
    role: "CTO, Heliox AI",
    initials: "DO",
    gradient: "from-cyan-500 to-emerald-400",
    rating: 5,
  },
  {
    id: "t3",
    quote: "Zero invoice chasing, instant messaging, and high-caliber clients turned this marketplace into my #1 independent revenue engine.",
    author: "Sofia Morales",
    role: "Top Rated Plus Product Designer",
    initials: "SM",
    gradient: "from-fuchsia-500 to-violet-600",
    rating: 5,
  },
  {
    id: "t4",
    quote: "From posting the brief to shipping our Stripe billing portal took just 4 weeks. Easily the smoothest hiring experience we have used.",
    author: "Arjun Mehta",
    role: "Head of Engineering, LinearLabs",
    initials: "AM",
    gradient: "from-blue-600 to-cyan-400",
    rating: 5,
  },
];

export const EARNINGS_SERIES = [
  { month: "Jul", value: 6400 },
  { month: "Aug", value: 8200 },
  { month: "Sep", value: 7900 },
  { month: "Oct", value: 10800 },
  { month: "Nov", value: 12100 },
  { month: "Dec", value: 14280 },
];

export const ADMIN_SIGNUPS_BAR = [
  { label: "Mon", value: 420 },
  { label: "Tue", value: 580 },
  { label: "Wed", value: 490 },
  { label: "Thu", value: 720 },
  { label: "Fri", value: 840 },
  { label: "Sat", value: 630 },
  { label: "Sun", value: 910 },
];

export const ADMIN_CATEGORY_DONUT = [
  { label: "Engineering", value: 43, color: "#7C3AED" },
  { label: "Design", value: 26, color: "#3B82F6" },
  { label: "AI & Data", value: 19, color: "#22D3EE" },
  { label: "Other", value: 12, color: "#10B981" },
];

export const CONVERSATIONS = [
  {
    id: "c1",
    name: "Hannah Lindqvist",
    company: "NovaPay · Treasury Console",
    initials: "HL",
    gradient: "from-violet-600 to-blue-500",
    online: true,
    unread: 2,
    time: "2m",
    preview: "Ready to fund Milestone 1 into escrow today!",
    messages: [
      { id: "m1", mine: false, time: "10:14 AM", text: "Hi Elena! Loved your treasury case study. Could you share how you'd approach the dark/light token structure?" },
      { id: "m2", mine: true, time: "10:18 AM", text: "Thanks Hannah! I set up semantic CSS custom properties mapped to Figma Variables so your engineers can switch themes with a single data attribute.", attachment: "NovaPay_Token_Architecture.pdf · 1.8 MB" },
      { id: "m3", mine: false, time: "10:21 AM", text: "That aligns perfectly with our Tailwind setup. Ready to fund Milestone 1 ($4,200) into escrow today!" },
    ],
  },
  {
    id: "c2",
    name: "David Okafor",
    company: "Heliox AI · Agent Studio",
    initials: "DO",
    gradient: "from-cyan-500 to-blue-600",
    online: true,
    unread: 1,
    time: "48m",
    preview: "Milestone 2 approved — great work on evals",
    messages: [
      { id: "m4", mine: false, time: "9:30 AM", text: "Just reviewed the prompt eval screen. Milestone 2 approved — great work on evals!" },
      { id: "m5", mine: true, time: "9:34 AM", text: "Appreciate it David! Moving into final mobile responsive frames this afternoon." },
    ],
  },
  {
    id: "c3",
    name: "Marcus Chen",
    company: "Billing Portal · Dev Handoff",
    initials: "MC",
    gradient: "from-blue-600 to-emerald-500",
    online: true,
    unread: 0,
    time: "3h",
    preview: "Pushed the Framer Motion variants to PR #42",
    messages: [
      { id: "m6", mine: false, time: "Yesterday", text: "Pushed the Framer Motion variants to PR #42. Ready for your QA pass whenever you have a minute." },
    ],
  },
  {
    id: "c4",
    name: "Priya Sharma",
    company: "ArcStudio · Launch Copy",
    initials: "PS",
    gradient: "from-emerald-500 to-cyan-500",
    online: false,
    unread: 0,
    time: "1d",
    preview: "Hero copy v3 is live in Notion for review",
    messages: [
      { id: "m7", mine: false, time: "Dec 18", text: "Hero copy v3 is live in Notion for review. Added three headline options tuned for Series A founders." },
    ],
  },
];

export const ADMIN_MODERATION_QUEUE = [
  { id: "mod-1", entity: "Crypto Wallet Analytics UI", owner: "OrbitLabs", type: "Project", risk: "Low", submitted: "14m ago", status: "Pending" as const },
  { id: "mod-2", entity: "Alex Rivera — ID Verification", owner: "alex@rivera.dev", type: "Freelancer", risk: "Low", submitted: "42m ago", status: "Pending" as const },
  { id: "mod-3", entity: "Automated Scraper Bypass Script", owner: "Anon LLC", type: "Project", risk: "High", submitted: "1h ago", status: "Pending" as const },
  { id: "mod-4", entity: "CrestBank Enterprise Workspace", owner: "finance@crestbank.io", type: "Client", risk: "Medium", submitted: "2h ago", status: "Pending" as const },
  { id: "mod-5", entity: "AI Voice Cloning API Wrapper", owner: "SynthWave Studio", type: "Project", risk: "Medium", submitted: "3h ago", status: "Pending" as const },
];
