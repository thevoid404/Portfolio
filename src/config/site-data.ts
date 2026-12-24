/**
 * =============================================================================
 * PORTFOLIO SITE CONFIGURATION & CENTRALIZED DATA
 * =============================================================================
 * All portfolio content, projects, academic milestones, skills, and links
 * are strictly typed and centralized here for easy updates in seconds.
 */

export type TechSkill = {
  id: string;
  name: string;
  category: "frontend" | "backend" | "database" | "devops" | "ai" | "language";
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  role: string;
  year: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  gradient: string;
  accent: string;
  glowColor?: string;
  featuredSpan?: "wide" | "medium" | "standard";
  previewImage?: string;
  previewAlt?: string;
  link?: string;
  github?: string;
  kaggleUrl?: string;
  certificateUrl?: string;
};

export type Milestone = {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  status: "Active" | "Achievement";
  accent: string;
  description: string;
  highlights: string[];
  kaggleUrl?: string;
  certificateUrl?: string;
};

export type ProcessStep = {
  id: string;
  step: string;
  title: string;
  description: string;
};

export type ResearchFrontier = {
  id: string;
  title: string;
  status: "Exploring" | "Deep Curiosity";
  summary: string;
  centralQuestion: string;
  motif: "chip" | "constellation" | "quantum" | "embedded";
};

export type EngineeringCraft = {
  id: string;
  title: string;
  status: "Active Practice";
  description: string;
};

export type InterestItem = {
  id: string;
  title: string;
  description: string;
};

export type AcademicHighlight = {
  title: string;
  badge?: string;
  detail: string;
};

/* =============================================================================
 * CENTRALIZED EMAIL CONFIGURATION (Swap from one place anytime)
 * ============================================================================= */
const PRIMARY_EMAIL = "anas@ahmedanas.me";
const WORK_EMAIL = "work@ahmedanas.me";
const HELLO_EMAIL = "hello@ahmedanas.me";

/* =============================================================================
 * MAIN SITE CONFIGURATION
 * ============================================================================= */
export const siteConfig = {
  name: "Ashraf Uddin Anas",
  title: "Full Stack & Applied AI Engineer",
  email: PRIMARY_EMAIL,
  workEmail: WORK_EMAIL,
  emails: {
    primary: PRIMARY_EMAIL,
    work: WORK_EMAIL,
    hello: HELLO_EMAIL,
  },
  location: "Dhaka, Bangladesh",
  intro:
    "Computer Science student building web apps, practical AI tools, and business automation systems. I care about clean interfaces, reliable backends, and software that holds up in daily use.",

  hero: {
    availabilityBadge: "Available for engineering roles & select builds",
  },

  activeVentures: [
    {
      name: "Aria",
      role: "Cofounder · Product & AI Engineer",
      accent: "#065F46",
      dotColor: "bg-[#065F46]",
      link: "https://www.ariadesk.app/",
    },
    {
      name: "Nexus Studio",
      role: "Cofounder · AI Systems Engineer",
      accent: "#052E24",
      dotColor: "bg-[#052E24]",
      link: "https://nexus-studio-bd.vercel.app/",
    },
  ],

  profile: {
    image: "/profile.jpg",
    alt: "Ashraf Uddin Ahmed Anas (Ahmed Anas), Full Stack and Applied AI Engineer in Dhaka, Bangladesh",
    tagline: "Full Stack & Applied AI Engineer",
    bio: "Final year CSE student building web apps and AI tools. Focused on clean code, reliable backends, and practical workflows.",
    highlights: [
      "Full Stack & AI Systems",
      "Open to engineering roles",
      "Based in Dhaka, Bangladesh",
    ],
  },

  academics: {
    university: "Southeast University",
    faculty: "Faculty of Science & Engineering",
    program: "B.Sc. in Computer Science & Engineering",
    status: "Final Year Undergraduate",
    cgpa: "3.86 / 4.00",
    location: "Dhaka, Bangladesh",
    subtitle: "Formal computer science education and academic track.",
    hsc: {
      college: "Dr. Mahbubur Rahman Mollah College",
      program: "Higher Secondary (HSC) · Science",
      gpa: "GPA 5.00 / 5.00",
      location: "Dhaka, Bangladesh",
    },
    summary:
      "Final-year Computer Science & Engineering undergraduate at Southeast University, focusing on backend systems, distributed architectures, and applied AI agent workflows alongside academic coursework.",
    focusAreas: [
      "Software Engineering",
      "Backend Systems",
      "Applied AI & ML",
      "Database Architecture",
    ],
    highlights: [
      {
        title: "Final-Year CSE Curriculum",
        badge: "Academic Track",
        detail:
          "Advanced study and practical coursework in software engineering, distributed systems, and scalable backend architecture.",
      },
      {
        title: "Applied Systems & AI Engineering",
        badge: "Specialization",
        detail:
          "Designing multi-agent orchestration, reliable tool-calling workflows, and containerized backend microservices.",
      },
    ] as AcademicHighlight[],
    milestones: [
      {
        title: "Undergraduate CSE Foundation",
        badge: "Southeast University",
        detail:
          "Maintaining a 3.86 CGPA with deep technical focus in database architecture, computer networking, and system design.",
      },
    ] as AcademicHighlight[],
  },

  about: {
    headline: "A bit about me",
    story: [
      "I am Ashraf Uddin Ahmed Anas, a final year Computer Science and Engineering student at Southeast University in Dhaka. I picked CSE because I was curious about fields like physics and astronomy, and it connects to all of them.",
      "Everything I have built came without taking a single course. Figuring things out on my own, even through moments of confusion, is what built my habit of thinking deeper and catching edge cases.",
      "I moved from HTML and CSS through React, Next.js, MERN, and NestJS into AI automation with LangChain and LangGraph, and recently started putting more time into research. With AI lowering the barrier between stacks, I can just use whatever fits the problem.",
    ],
    languages: "English · Bengali",
    beyondScreen: [
      {
        title: "DIY & Making",
        description:
          "Built a drone and put together and tuned the home theater system at my house.",
      },
      {
        title: "Photography",
        description:
          "I take calm, quiet photos when I want a break from screens.",
      },
      {
        title: "Cinema & Series",
        description: "For glorious purpose.",
        hasCrownIcon: true,
      },
    ],
    currently:
      "Finishing my final year, getting more into research, and building custom AI automation systems.",
    availability: {
      status: "Open to Opportunities",
      detail:
        "Software engineering roles, internships & select product builds.",
    },
    stats: [
      { label: "Active Ventures", value: "2" },
      { label: "Web & Agentic AI", value: "Full-Stack" },
      { label: "Production Tech", value: "17+" },
    ],
  },

  social: {
    github: "https://github.com/thevoid404",
    linkedin: "https://www.linkedin.com/in/ashraf-uddin-ahmed-anas/",
    twitter: "https://x.com/anas_ahmes4484",
    x: "https://x.com/anas_ahmes4484",
    facebook: "https://www.facebook.com/ahmed.anas.682117/",
    instagram: "https://www.instagram.com/_anas__ahmed_0/",
    discord: "https://discord.com/users/1334867033577357347",
    whatsapp: "https://wa.me/8801533174536",
  },

  resume: {
    file: "/resume.pdf",
    label: "Download Resume",
  },

  interests: {
    headline: "Technical Curiosities & Research",
    description:
      "Topics I’m actively studying and areas I enjoy building in.",
    frontiers: [
      {
        id: "edge-ai",
        title: "Edge AI",
        status: "Exploring",
        summary:
          "Running efficient inference and quantization under strict memory and hardware limits.",
        centralQuestion:
          "How small can a model get before it loses genuine reasoning?",
        motif: "chip",
      },
      {
        id: "federated-learning",
        title: "Federated Learning",
        status: "Exploring",
        summary:
          "Decentralized training where distributed nodes learn together without sharing raw local data.",
        centralQuestion:
          "How can intelligence improve globally while sensitive data stays strictly local?",
        motif: "constellation",
      },
      {
        id: "embedded-systems",
        title: "Embedded Systems",
        status: "Exploring",
        summary:
          "Connecting software to hardware through sensors, vision, and AI. Currently building a vision guided robotic arm assistant in a university lab project.",
        centralQuestion:
          "How can we build machines that can see, understand, and interact with the physical world?",
        motif: "embedded",
      },
    ] as ResearchFrontier[],
    crafts: [
      {
        id: "agentic-ai",
        title: "Agentic AI & LLM Orchestration",
        status: "Active Practice",
        description:
          "LangChain, LangGraph, and reliable tool calling workflows built for daily operations.",
      },
      {
        id: "real-time-systems",
        title: "Real Time Backend Systems",
        status: "Active Practice",
        description:
          "Event driven backends built with NestJS, Socket.io, Redis, Docker, and PostgreSQL.",
      },
      {
        id: "interactive-web",
        title: "Interactive Web Engineering",
        status: "Active Practice",
        description:
          "Clean, responsive interfaces built with Next.js, TypeScript, and smooth GSAP interactions.",
      },
    ] as EngineeringCraft[],
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

/* =============================================================================
 * REAL TECH STACK (17 Verified Technologies)
 * ============================================================================= */
export const techSkills: TechSkill[] = [
  { id: "nextjs", name: "Next.js", category: "frontend" },
  { id: "react", name: "React", category: "frontend" },
  { id: "typescript", name: "TypeScript", category: "language" },
  { id: "tailwind", name: "Tailwind CSS", category: "frontend" },
  { id: "gsap", name: "GSAP", category: "frontend" },
  { id: "nestjs", name: "NestJS", category: "backend" },
  { id: "nodejs", name: "Node.js", category: "backend" },
  { id: "postgresql", name: "PostgreSQL", category: "database" },
  { id: "redis", name: "Redis", category: "database" },
  { id: "docker", name: "Docker", category: "devops" },
  { id: "socketio", name: "Socket.io", category: "backend" },
  { id: "mongodb", name: "MongoDB", category: "database" },
  { id: "python", name: "Python", category: "language" },
  { id: "langchain", name: "LangChain", category: "ai" },
  { id: "langgraph", name: "LangGraph", category: "ai" },
  { id: "langsmith", name: "LangSmith", category: "ai" },
  { id: "git", name: "Git", category: "devops" },
];

/* =============================================================================
 * VERIFIED PROJECTS (Featured Work with Asymmetric Highlighting)
 * ============================================================================= */
export const projects: Project[] = [
  {
    id: "aria",
    slug: "aria",
    title: "Aria",
    tagline: "AI Customer Support & Order Management",
    description:
      "AI support and store management platform with live chat and structured order verification.",
    longDescription:
      "Aria handles everyday customer support and store orders with consistent accuracy. Built on Next.js and NestJS, it connects live chat with multi step AI agents using LangChain and LangGraph, backed by Redis for session memory, PostgreSQL for customer and order records, and Docker for reproducible deployment.",
    role: "Full Stack & AI Engineer",
    year: "2026",
    featuredSpan: "wide",
    glowColor: "rgba(139, 92, 246, 0.28)",
    previewImage: "/images/projects/aria.png",
    previewAlt:
      "Aria autonomous AI customer support and commerce operations platform built by Ashraf Uddin Anas",
    tags: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "Socket.io",
      "LangChain",
      "LangGraph",
      "LangSmith",
      "Docker",
    ],
    metrics: [
      { label: "Orchestration", value: "LangGraph" },
      { label: "Live Protocol", value: "Socket.io" },
      { label: "State & Cache", value: "Redis + PG" },
    ],
    gradient: "from-[#052E24] via-[#065F46] to-[#091510]",
    accent: "#065F46",
    link: "https://www.ariadesk.app/",
    github: "https://github.com/thevoid404/Aria",
  },
  {
    id: "audiolux",
    slug: "audiolux",
    title: "AudioLux",
    tagline: "Audio Equipment Storefront",
    description:
      "Audio equipment storefront with catalog filtering, product pages, and checkout flow.",
    longDescription:
      "AudioLux is an audio equipment storefront built with Next.js, React, and TypeScript on the frontend, paired with a NestJS backend and PostgreSQL database for catalog filtering, product pages, cart state, and order handling.",
    role: "Full Stack Contributor",
    year: "2025",
    featuredSpan: "standard",
    glowColor: "rgba(20, 184, 166, 0.25)",
    previewImage: "/images/projects/audiolux.png",
    previewAlt:
      "AudioLux full-stack audio e-commerce web application developed by Ahmed Anas",
    tags: ["Next.js", "NestJS", "PostgreSQL", "TypeScript", "Firebase"],
    metrics: [
      { label: "Frontend", value: "Next.js + TS" },
      { label: "Backend", value: "NestJS API" },
      { label: "Data Layer", value: "PostgreSQL" },
    ],
    gradient: "from-teal-950/80 via-slate-900/40 to-charcoal-950",
    accent: "#14b8a6",
    link: "https://audiolux-web.vercel.app/",
    github: "https://github.com/thevoid404",
  },
  {
    id: "creators-vault",
    slug: "creators-vault",
    title: "Creators Vault",
    tagline: "Digital Asset Management Workspace",
    description:
      "Digital asset workspace with semantic search and project relationship tracking.",
    longDescription:
      "A digital asset management workspace for creators, designers, and developers. Collect, organize, link, and search uploads, pasted URLs, purchases, code snippets, and fonts in one place, with relationship tracking and semantic search by meaning rather than filename alone.",
    role: "Creator & Full Stack Engineer",
    year: "2026",
    featuredSpan: "standard",
    glowColor: "rgba(245, 158, 11, 0.22)",
    previewImage: "/images/projects/creators-vault.png",
    previewAlt:
      "Creators Vault digital asset management workspace built by Developer Anas",
    tags: ["Next.js", "NestJS", "PostgreSQL"],
    metrics: [
      { label: "Search", value: "Semantic Search" },
      { label: "Asset Links", value: "Relationship Graph" },
      { label: "Stack", value: "Next.js + NestJS" },
    ],
    gradient: "from-amber-950/80 via-orange-900/30 to-charcoal-950",
    accent: "#f59e0b",
    link: "https://creators-vault-storage.vercel.app/",
    github: "https://github.com/thevoid404/Creators-vault",
  },
  {
    id: "nexus-studio",
    slug: "nexus-studio",
    title: "Nexus Studio",
    tagline: "Applied AI & Software Studio",
    description:
      "Applied AI and software studio building custom AI agents, workflow automations, and web or SaaS products.",
    longDescription:
      "Nexus Studio is a technical studio building custom AI agents, RAG systems, workflow automations, internal tools, and custom web, mobile, and SaaS products for businesses that outgrow basic visual workflow builders.",
    role: "Cofounder & AI Systems Engineer",
    year: "2026",
    featuredSpan: "medium",
    glowColor: "rgba(52, 211, 153, 0.25)",
    previewImage: "/images/projects/nexus-studio.png",
    previewAlt:
      "Nexus Studio digital product and web engineering agency website by Ashraf Uddin Anas",
    tags: ["Next.js", "TypeScript", "LangGraph", "AI Agents"],
    metrics: [
      { label: "Focus", value: "AI Agents & RAG" },
      { label: "Delivery", value: "Web & SaaS" },
      { label: "Support", value: "Managed Ops" },
    ],
    gradient: "from-[#052E24] via-[#065F46] to-[#091510]",
    accent: "#065F46",
    link: "https://nexus-studio-bd.vercel.app/",
    github: "https://github.com/thevoid404",
  },
  /* =========================================================================
   * TEMPLATE: To add project 4 or 5 later, uncomment and fill in below:
   * =========================================================================
   * {
   *   id: "project-four",
   *   slug: "project-four",
   *   title: "Project Four",
   *   tagline: "High-Performance Distributed Application",
   *   description: "One-line summary of what the system does and why it matters.",
   *   longDescription: "Detailed case study description covering architecture, tech stack, and results.",
   *   role: "Lead Full-Stack Engineer",
   *   year: "2025",
   *   featuredSpan: "standard",
   *   glowColor: "rgba(16, 185, 129, 0.25)",
   *   tags: ["Next.js", "NestJS", "PostgreSQL", "Docker"],
   *   metrics: [
   *     { label: "Metric One", value: "99.9%" },
   *     { label: "Metric Two", value: "<50ms" },
   *   ],
   *   gradient: "from-emerald-950/80 via-teal-900/30 to-charcoal-950",
   *   accent: "#10b981",
   *   link: "https://example.com",
   *   github: "https://github.com/thevoid404",
   * },
   */
];

/* =============================================================================
 * VENTURES & MILESTONES (STRICTLY the only place IEEE Datathon appears)
 * ============================================================================= */
export const experiences: Milestone[] = [
  {
    id: "1",
    role: "Cofounder · Product & AI Engineer",
    company: "AI COMMERCE & SUPPORT PLATFORM",
    period: "Since 2026",
    location: "Dhaka, Bangladesh",
    status: "Active",
    accent: "#065F46",
    description:
      "Building an AI operations desk for Bangladeshi online shops so owners stop spending their nights answering repetitive inbox messages and booking parcels manually.",
    highlights: [
      "Handles buyer messages, product photos, and Bangla voice notes across WhatsApp, Messenger, Instagram, and web storefronts from one inbox.",
      "Takes orders directly in chat, negotiates within store discount limits, checks live stock so prices are never guessed, and hands tricky cases to human staff.",
      "Screens buyer delivery history across Steadfast, Pathao, and RedX to flag risky orders before booking parcels automatically across five local couriers.",
    ],
  },
  {
    id: "2",
    role: "Cofounder · AI Systems Engineer",
    company: "APPLIED AI & SOFTWARE STUDIO",
    period: "Since 2026",
    location: "Dhaka, Bangladesh",
    status: "Active",
    accent: "#065F46",
    description:
      "Running a small technical studio focused on custom AI agents and software for businesses that outgrow basic drag and drop tools like n8n or Make.",
    highlights: [
      "Main focus is designing complex AI agents and RAG systems for real business logic where standard visual workflow builders break down.",
      "Also takes on practical workflow automations, internal tools, and custom web, mobile, and SaaS builds tailored to how a team actually operates.",
      "Handles projects from early system planning to deployment, managed hosting, and ongoing maintenance so clients are not left figuring out the tech alone.",
    ],
  },
  {
    id: "3",
    role: "4th Place Finalist, IEEE Datathon",
    company: "IEEE National Competition · Machine Learning Track",
    period: "2026",
    location: "Dhaka, Bangladesh",
    status: "Achievement",
    accent: "#925E18",
    description:
      "Placed 4th nationally under IEEE, building machine learning pipelines and data analysis under strict competition constraints.",
    highlights: [
      "Built feature engineering and predictive modeling pipelines in Python and Scikit learn",
      "Finished 4th nationally against engineering teams across Bangladesh",
      "Ran exploratory data analysis and model validation on competitive datasets",
    ],
    kaggleUrl: "https://www.kaggle.com/competitions/react-2026-datathon/leaderboard",
    certificateUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7504212660033589248/",
  },
];

/* =============================================================================
 * HOW I WORK (4 Crisp, Punchy Steps)
 * ============================================================================= */
export const processSteps: ProcessStep[] = [
  {
    id: "1",
    step: "01",
    title: "Understand",
    description:
      "Uncovering root friction and core requirements before writing a single line of code.",
  },
  {
    id: "2",
    step: "02",
    title: "Architect",
    description:
      "Designing robust database schemas, clean API boundaries, and resilient state contracts.",
  },
  {
    id: "3",
    step: "03",
    title: "Build",
    description:
      "Iterating with strict TypeScript, modular services, and deterministic tool execution.",
  },
  {
    id: "4",
    step: "04",
    title: "Ship & Iterate",
    description:
      "Deploying containerized builds with telemetry, motion polish, and performance profiling.",
  },
];
