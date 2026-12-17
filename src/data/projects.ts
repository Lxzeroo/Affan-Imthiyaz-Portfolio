export type ProjectStatus = "Shipped" | "Open Source" | "In Progress" | "Client Work";

export type Project = {
  letter: string;
  title: string;
  description: string;
  summary?: string;
  tech: string;
  role?: string;
  period?: string;
  contributions?: string[];
  status: ProjectStatus | null;
  placement: "featured" | "more" | "hidden";
  repoUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  linkNote?: string;
};

export const projects: Project[] = [
  {
    letter: "A",
    title: "LLMRoute",
    description:
      "A gateway for local language models that reuses eligible responses through semantic caching, routes requests by compute and budget, and answers questions using uploaded documents.",
    tech: "FastAPI · Next.js · PostgreSQL · pgvector · Ollama",
    role: "Developer",
    status: "Open Source",
    placement: "featured",
    repoUrl: "https://github.com/Lxzeroo/LLMRoute",
  },
  {
    letter: "B",
    title: "PyZTNA",
    description:
      "A Zero Trust Network Access platform for Windows with multi-factor authentication, attribute-based access control, device attestation, and continuous session verification.",
    tech: "Python · Django · mTLS · ABAC",
    role: "Developer",
    status: "Open Source",
    placement: "featured",
    repoUrl: "https://github.com/Lxzeroo/ZTNA",
  },
  {
    letter: "C",
    title: "CryptoVault",
    description:
      "An encrypted file-sharing app that uses the browser’s Web Crypto API for encryption and integrity checks, with a FastAPI backend that stores encrypted files.",
    tech: "React · Vite · Web Crypto API · FastAPI · SQLite",
    role: "Developer",
    status: "Open Source",
    placement: "featured",
    repoUrl: "https://github.com/Lxzeroo/cryptovault",
    // TODO: Add liveUrl after verifying the complete upload and download flow in production.
  },
  {
    letter: "D",
    title: "OYUN: Sports Venue Booking Platform (Web and Android)",
    description:
      "Co-built a platform that helps players in Mangalore discover sports venues, check real-time slot availability, and book online. The platform includes a partner portal for venue owners.",
    tech: "Web: Next.js, React, TypeScript · Backend: Supabase, PostgreSQL, Clerk · Testing: Playwright",
    role: "Co-developer (team of 3)",
    period: "Launching January 2027",
    contributions: [
      "Helped shape the product and structure the venue discovery and booking flow.",
      "Worked on the Next.js web app, including its authentication and data stack.",
      "Investigated local development and end-to-end testing issues, ran TypeScript checks, and reviewed findings with two teammates.",
    ],
    status: "In Progress",
    placement: "featured",
    repoUrl: "https://github.com/devcnisham/oyun",
    liveUrl: "https://www.oyun.co.in/countdown",
    // TODO: Replace liveUrl with the public booking URL once bookings launch.
  },
  {
    letter: "E",
    title: "The Full-Stack Dossier",
    description:
      "A responsive Next.js portfolio with an editorial layout for projects, experience, skills, and résumé downloads.",
    tech: "Next.js · TypeScript · Tailwind CSS · Framer Motion",
    role: "Developer",
    status: "Shipped",
    placement: "more",
    repoUrl: "https://github.com/Lxzeroo/Affan-Imthiyaz-Portfolio",
    liveUrl: "https://affan-imthiyaz.netlify.app/",
  },
  {
    letter: "F",
    title: "GapHatch",
    description:
      "Contributed to early product brainstorming and built a marketing site with a custom Three.js hero and Framer Motion interactions.",
    tech: "Next.js · TypeScript · Tailwind CSS · Three.js · Framer Motion",
    period: "2025 — Now",
    role: "Contributor & Web Developer",
    status: "Client Work",
    placement: "hidden",
    linkNote: "Private repo",
    // TODO: Add liveUrl or caseStudyUrl with the client’s permission.
  },
  {
    letter: "G",
    title: "Vespor",
    description:
      "An academic workspace for college students, with tools for organizing coursework, planning deadlines, and tracking attendance. Contributed to product development and designed the brand mark.",
    tech: "Next.js · TypeScript · Tailwind CSS · Supabase · Prisma",
    period: "2025 — Now",
    role: "Developer",
    status: "In Progress",
    placement: "featured",
    liveUrl: "https://vespor.app/",
  },
  {
    letter: "H",
    title: "Promptly AI",
    description:
      "A Bauhaus-inspired web app that uses OpenRouter to turn rough notes into reusable prompts tailored to different AI tools.",
    tech: "Next.js 15 · TypeScript · Tailwind CSS · OpenRouter",
    status: "Open Source",
    placement: "more",
    repoUrl: "https://github.com/Lxzeroo/Promptly",
    // TODO: Add the confirmed Vercel production URL as liveUrl.
  },
  {
    letter: "I",
    title: "Nemotron Terminal",
    description:
      "A terminal-inspired chat app with a React frontend and a FastAPI backend that calls NVIDIA’s Nemotron models.",
    tech: "React · Vite · FastAPI · NVIDIA NIM API",
    status: "Open Source",
    placement: "more",
    repoUrl: "https://github.com/Lxzeroo/nemotron-terminal",
    // TODO: Add liveUrl after verifying the deployed chat frontend and API.
  },
  {
    letter: "J",
    title: "Zero Trust Engine (ZTE)",
    description:
      "A Spring Boot backend for controlling access to financial data with Keycloak and Open Policy Agent, with Docker-based services and Prometheus/Grafana observability.",
    summary: "A Spring Boot access-control backend with Keycloak, policy-as-code, and service monitoring.",
    tech: "Java · Spring Boot · Keycloak · OPA · PostgreSQL · Docker · Prometheus/Grafana",
    status: "In Progress",
    placement: "more",
    // TODO: Add repoUrl when the sanitized source is ready to publish.
  },
  {
    letter: "K",
    title: "Agentic AI Tech News Aggregator",
    description:
      "A Dockerized FastAPI service that uses LangChain to extract, classify, and summarize technical news, with vector search for relevance ranking.",
    tech: "Python · FastAPI · LangChain · Docker · Vector search",
    status: null,
    placement: "hidden",
    // TODO: Add repoUrl after confirming publication or caseStudyUrl when a walkthrough is available.
  },
  {
    letter: "L",
    title: "Expense Anomaly Detector",
    description:
      "An unsupervised machine learning tool that uses Isolation Forest to flag unusual transactions, with an interactive Streamlit dashboard and a command-line interface.",
    tech: "Python · scikit-learn · Streamlit · Pandas",
    status: "Open Source",
    placement: "featured",
    repoUrl: "https://github.com/Lxzeroo/expense-anomaly-detector",
    // TODO: Add the public Streamlit URL as liveUrl after confirming it is available.
  },
  {
    letter: "M",
    title: "Employee Leave Management System",
    description:
      "Built a Java and JavaFX desktop app for submitting leave requests, reviewing approvals, and tracking request status.",
    tech: "Java · JavaFX",
    status: null,
    placement: "more",
    linkNote: "Completed · No public link",
    // TODO: Add repoUrl if published with synthetic sample data.
  },
];
