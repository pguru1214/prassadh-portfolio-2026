import { links, projects } from "./home-data";

/**
 * The one official address of the site. If you move to a custom domain
 * (for example https://guruprasad.dev), change it here and redeploy.
 */
export const SITE_URL = "https://prassadh-portfolio-2026.netlify.app";

/**
 * Google Search Console "HTML tag" verification. Paste only the content value,
 * e.g. "AbC123...", then redeploy. Leave empty if you verify another way.
 */
export const GOOGLE_SITE_VERIFICATION = "";

export const PERSON = {
  name: "Guru Prasad",
  alternateName: ["R Guru Prasad", "Guru Prasad R"],
  jobTitle: "Senior AI Full Stack Engineer",
  roles: ["AI Engineer", "AI Full Stack Engineer", "UX Designer", "UI Engineer", "Frontend Developer", "React Developer"],
  description:
    "Guru Prasad is a Senior AI Full Stack Engineer and UX designer in Hyderabad, India, with 6.6+ years building AI products: RAG and hybrid retrieval, agentic AI with LangGraph, MCP integrations, and React, TypeScript, Python and FastAPI applications.",
  email: links.email,
  sameAs: [links.linkedin, links.github],
  employer: "ValueLabs",
  city: "Hyderabad",
  region: "Telangana",
  country: "IN",
  knowsAbout: [
    "Artificial intelligence", "Generative AI", "Retrieval-augmented generation", "Hybrid retrieval", "BM25", "Reranking",
    "Agentic AI", "LangGraph", "LangChain", "Model Context Protocol", "Vector databases", "Qdrant", "pgvector",
    "React", "React Native", "TypeScript", "JavaScript", "Python", "FastAPI", "Node.js", "PostgreSQL",
    "UX design", "UI engineering", "Frontend development", "Design systems", "Figma", "Web accessibility", "WCAG",
  ],
};

export const KEYWORDS = [
  "Guru Prasad", "R Guru Prasad", "Guru Prasad portfolio", "Guru Prasad AI engineer", "Guru Prasad AI full stack engineer",
  "Guru Prasad UX designer", "Guru Prasad UI engineer", "Guru Prasad frontend developer", "Guru Prasad React developer",
  "AI full stack engineer Hyderabad", "AI engineer Hyderabad", "React developer Hyderabad", "UX designer Hyderabad",
  "RAG engineer", "LangGraph developer", "MCP server developer", "React TypeScript FastAPI",
];

export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PERSON.name,
    alternateName: PERSON.alternateName,
    url: SITE_URL,
    image: `${SITE_URL}/og.png`,
    jobTitle: PERSON.jobTitle,
    description: PERSON.description,
    email: `mailto:${PERSON.email}`,
    worksFor: { "@type": "Organization", name: PERSON.employer },
    address: { "@type": "PostalAddress", addressLocality: PERSON.city, addressRegion: PERSON.region, addressCountry: PERSON.country },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Kottam Karunakara Reddy Institute of Technology" },
    knowsAbout: PERSON.knowsAbout,
    hasOccupation: PERSON.roles.map((name) => ({ "@type": "Occupation", name })),
    sameAs: PERSON.sameAs,
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personJsonLd(),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Guru Prasad — Senior AI Full Stack Engineer",
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: "Guru Prasad | Senior AI Full Stack Engineer & UX Designer",
        mainEntity: { "@id": `${SITE_URL}/#person` },
        hasPart: projects.filter((p) => p.route).map((p) => ({ "@type": "CreativeWork", name: p.title, url: `${SITE_URL}${p.route}` })),
      },
    ],
  };
}

export function caseJsonLd(slug: string, title: string, description: string) {
  const url = `${SITE_URL}/work/${slug}`;
  const project = projects.find((p) => p.route === `/work/${slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: `${title} — case study`,
        headline: `${title}: ${project?.kind ?? "case study"}`,
        description,
        url,
        image: `${SITE_URL}/og.png`,
        keywords: project?.tags.join(", "),
        author: { "@id": `${SITE_URL}/#person` },
        creator: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en",
        ...(project?.live ? { sameAs: project.live } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Guru Prasad", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
      personJsonLd(),
    ],
  };
}

/** Per-page metadata for case studies (title gets the site template suffix). */
export function caseMetadata(slug: string, title: string, description: string) {
  const url = `/work/${slug}`;
  return {
    title: `${title} Case Study`,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article" as const, url, title: `${title} Case Study | Guru Prasad`, description, images: [{ url: "/og.png", width: 1200, height: 630, alt: `${title} case study by Guru Prasad` }] },
    twitter: { card: "summary_large_image" as const, title: `${title} Case Study | Guru Prasad`, description, images: ["/og.png"] },
  };
}

export function JsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
