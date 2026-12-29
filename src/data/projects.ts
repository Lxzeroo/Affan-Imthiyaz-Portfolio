export type ProjectStatus = "Shipped" | "Open Source" | "In Progress" | "Client Work";

export type Project = {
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
    title: "PinBoli",
    description:
      "A delivery address checker for India. It flags conflicting PIN codes, lets reviewers search the post office directory, and supports batch CSV review before dispatch.",
    tech: "JavaScript · Node.js · Vercel",
    status: "Shipped",
    placement: "featured",
    liveUrl: "https://pinboli-demo-lxzeroo.vercel.app/",
  },
  {
    title: "Floor Plan Detector",
    description:
      "A browser tool that detects doors and windows in digital floor plans and photographed sketches. Users can review the results and map evacuation drills with alternate routes when exits are blocked.",
    tech: "JavaScript · ONNX Runtime Web · PDF.js",
    status: "Shipped",
    placement: "featured",
    repoUrl: "https://github.com/Lxzeroo/floor-plan-detector",
    liveUrl: "https://lxzeroo.github.io/floor-plan-detector/",
  },
  {
    title: "Relay Webhooks",
    description:
      "A webhook delivery service that queues and signs outgoing requests, retries failed deliveries, and tracks each attempt in a dashboard.",
    tech: "TypeScript · Cloudflare Workers · Durable Objects",
    status: "Shipped",
    placement: "featured",
    repoUrl: "https://github.com/Lxzeroo/relay-webhooks",
    liveUrl: "https://relay-webhooks.affanimtiyaz2312.workers.dev/",
  },
  {
    title: "Fursa",
    description:
      "A job board for India and the Gulf that gathers public employer listings, removes duplicates, and lets visitors filter and bookmark jobs.",
    tech: "Python · Next.js · GitHub Actions",
    status: "Shipped",
    placement: "featured",
    repoUrl: "https://github.com/Lxzeroo/fursa-jobs",
    liveUrl: "https://lxzeroo.github.io/fursa-jobs/",
  },
  {
    title: "Grillion",
    description:
      "A daily geography and trivia game where correct answers drive a drill deeper. A portrait layout keeps the answer box and controls in view on phones.",
    tech: "React · Vite · TypeScript · Cloudflare Pages",
    status: "Shipped",
    placement: "featured",
    liveUrl: "https://grillion.pages.dev/",
  },
  {
    title: "Phishing URL Detector",
    description:
      "A local tool that prioritizes URLs for analyst review using hostname features. Its evaluation holds out entire registered domains from training.",
    tech: "Python · scikit-learn",
    status: "Open Source",
    placement: "featured",
    repoUrl: "https://github.com/Lxzeroo/phishing-url-detector",
  },
  {
    title: "Flower",
    description:
      "A procedural daisy bouquet animation with seeded generation and exports for still images and animated loops.",
    tech: "Python · NumPy · Pillow",
    status: "Shipped",
    placement: "featured",
    repoUrl: "https://github.com/Lxzeroo/Flower",
    liveUrl: "https://lxzeroo.github.io/Flower/",
  },
  {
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
    title: "Linkloom",
    description:
      "A file-sharing app that encrypts files in the browser and shares them through private, expiring links. Its FastAPI backend stores the encrypted files.",
    tech: "React · Vite · Web Crypto API · FastAPI · SQLite",
    role: "Developer",
    status: "Open Source",
    placement: "featured",
    repoUrl: "https://github.com/Lxzeroo/cryptovault",
    liveUrl: "https://linkloom-share.pages.dev/",
  },
  {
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
    title: "The Full-Stack Dossier",
    description:
      "A responsive Next.js portfolio with an editorial layout for projects, experience, skills, and résumé downloads.",
    tech: "Next.js · TypeScript · Tailwind CSS · Framer Motion",
    role: "Developer",
    status: "Shipped",
    placement: "more",
    repoUrl: "https://github.com/Lxzeroo/Affan-Imthiyaz-Portfolio",
  },
  {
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
    title: "Agentic AI Tech News Aggregator",
    description:
      "A Dockerized FastAPI service that uses LangChain to extract, classify, and summarize technical news, with vector search for relevance ranking.",
    tech: "Python · FastAPI · LangChain · Docker · Vector search",
    status: null,
    placement: "hidden",
    // TODO: Add repoUrl after confirming publication or caseStudyUrl when a walkthrough is available.
  },
  {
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
