export type PreviewType = "assistant" | "pulseiq" | "learning" | "banking" | "crimebase" | "tripweave" | "grahavani";

export type Project = {
  index: string;
  title: string;
  kind: string;
  year: string;
  description: string;
  tags: string[];
  result: string;
  tone: "ember" | "amber" | "sage" | "plum" | "clay" | "ink" | "rose";
  preview: PreviewType;
  route: string | null;
  live?: string;
  group: "Independent AI product" | "Enterprise · ValueLabs" | "Enterprise";
};

export const projects: Project[] = [
  {
    index: "01", title: "AskRocky", kind: "Enterprise conversational AI · RAG", year: "2024 — now", group: "Enterprise · ValueLabs",
    description: "A contextual assistant embedded in ClearPath for four personas. Hybrid retrieval with BM25, vector search and reranking grounds every answer, and confidence-aware responses, citations and Salesforce escalation build trust.",
    tags: ["RAG", "Qdrant", "MCP", "React", "TypeScript", "SSE"],
    result: "Evaluated against 909 golden Q&A items across 45 knowledge categories",
    tone: "ember", preview: "assistant", route: "/work/askrocky",
  },
  {
    index: "02", title: "CrimeBase", kind: "Data-grounded AI analyst", year: "Independent", group: "Independent AI product",
    description: "Natural-language questions become validated, read-only SQL. SQLGlot AST checks, approved tables and bounded results keep every answer grounded in real rows, with source context and caveats.",
    tags: ["FastAPI", "PostgreSQL", "pgvector", "SQLGlot", "Gemini", "React"],
    result: "Grounded answers with SQL validation and deterministic fallbacks",
    tone: "sage", preview: "crimebase", route: "/work/crimebase", live: "https://crimebase-bw3m.onrender.com/",
  },
  {
    index: "03", title: "TripWeave", kind: "Agentic travel planning", year: "Independent", group: "Independent AI product",
    description: "LangGraph agents collect preferences, research destinations, plan transport and validate itineraries. PostgreSQL checkpoints make every planning thread resumable, with progress streamed over SSE.",
    tags: ["LangGraph", "LangChain", "FastAPI", "PostgreSQL", "SSE", "React"],
    result: "Resumable agent threads with validated, structured daily plans",
    tone: "plum", preview: "tripweave", route: "/work/tripweave", live: "https://tripweave-guru-demo.onrender.com/",
  },
  {
    index: "04", title: "Grahavani", kind: "Multilingual AI astrology platform", year: "Independent", group: "Independent AI product",
    description: "A cross-platform React Native app that pairs deterministic Vedic chart calculations with optional, consent-based AI readings and chat in English, Telugu and Tamil.",
    tags: ["React Native", "TypeScript", "FastAPI", "Claude", "i18n", "Render"],
    result: "AI explains computed positions only, with no personal details sent",
    tone: "amber", preview: "grahavani", route: "/work/grahavani", live: "https://vedic-jyotish-web-bfid.onrender.com/",
  },
  {
    index: "05", title: "PulseIQ", kind: "AI operations & knowledge governance", year: "2024 — now", group: "Enterprise · ValueLabs",
    description: "Analytics dashboards for eight AI-operations KPIs, searchable conversation review to find failures and knowledge gaps, and governance tools for approved, audience-specific content.",
    tags: ["React", "Data visualization", "Analytics UX", "Governance"],
    result: "One view of chatbot health, conversation evidence and content readiness",
    tone: "clay", preview: "pulseiq", route: "/work/pulseiq",
  },
  {
    index: "06", title: "Ethiqly", kind: "AI-assisted education platform", year: "ValueLabs", group: "Enterprise · ValueLabs",
    description: "A GenAI teaching assistant woven into grading: rubric-aware feedback, evidence-linked suggestions and human-in-the-loop review, so educators stay in control of every assessment.",
    tags: ["GenAI", "React", "Redux", "WCAG", "Figma"],
    result: "30+ UI components and 25+ email/PDF templates across educator workflows",
    tone: "rose", preview: "learning", route: "/work/ethiqly",
  },
  {
    index: "07", title: "Banking Forms", kind: "FinTech workflow modernization", year: "Enterprise", group: "Enterprise",
    description: "Modular credit-card and personal-loan journeys with reusable form components and validation UX, balancing compliance, completion speed and trust.",
    tags: ["Angular Material", "User flows", "Validation UX"],
    result: "Reusable patterns for complex, high-intent applications",
    tone: "ink", preview: "banking", route: null,
  },
];

export const stackLayers = [
  { id: "ux", n: "05", name: "Experience", detail: "Figma · UX flows · WCAG 2.1", },
  { id: "ui", n: "04", name: "Interface", detail: "React · TypeScript · React Native" },
  { id: "api", n: "03", name: "Services", detail: "FastAPI · Node.js · SSE · JWT" },
  { id: "ai", n: "02", name: "Intelligence", detail: "RAG · LangGraph · MCP" },
  { id: "data", n: "01", name: "Data", detail: "PostgreSQL · pgvector · Qdrant" },
];

export const timeline = [
  {
    hash: "HEAD", branch: "main", period: "Jan 2024 — Present", company: "ValueLabs", role: "Senior Software Engineer — AI Engineer", place: "Hyderabad",
    commits: [
      ["feat(askrocky)", "Hybrid RAG with BM25, vector search and reranking; MCP servers and custom connectors for an enterprise assistant serving four personas."],
      ["test(eval)", "AI evaluation for persona isolation, confidence boundaries, session persistence and XSS handling across 909 golden Q&A items."],
      ["feat(pulseiq)", "Analytics dashboards for eight AI-operations KPIs, conversation review and knowledge governance."],
      ["feat(ethiqly)", "GenAI teaching assistant with rubric-aware feedback and human-in-the-loop review."],
    ],
  },
  {
    hash: "7c1e04b", branch: "cashapona", period: "Aug 2020 — Jan 2024", company: "Cashapona Technologies", role: "Software Engineer — UI/UX & Frontend", place: "Hyderabad",
    commits: [
      ["feat(ui)", "50+ reusable React, Angular and Web Components in TypeScript from Figma designs."],
      ["refactor(system)", "Standardized forms, tables, navigation and dialogs; optimized rendering and Redux state."],
      ["feat(api)", "REST and Node.js/Express services with middleware, JWT authentication and error handling."],
    ],
  },
  {
    hash: "0e15a01", branch: "origin", period: "2015", company: "B.Tech, Electronics & Communication", role: "Kottam Karunakara Reddy Institute of Technology", place: "Kurnool",
    commits: [["init", "Certifications: Namaste React · Namaste Node.js · UI Design with Figma."]],
  },
];

export const toolsA = ["RAG", "Hybrid retrieval", "BM25", "Reranking", "LangGraph", "LangChain", "MCP servers", "Qdrant", "pgvector", "Prompt engineering", "Guardrails", "NL-to-SQL", "SQLGlot", "Python", "FastAPI"];
export const toolsB = ["React", "React Native", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Material UI", "Node.js", "PostgreSQL", "Server-Sent Events", "Vitest", "Docker", "Figma", "Design tokens", "WCAG 2.1", "axe DevTools"];

export const links = {
  email: "prassadh1994@gmail.com",
  github: "https://github.com/pguru1214",
  linkedin: "https://www.linkedin.com/in/gurupasad0346/",
};
