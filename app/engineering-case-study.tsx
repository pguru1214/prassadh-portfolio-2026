import { ArrowUpRight, BrainCircuit, Check, Database, ShieldCheck, Workflow } from "lucide-react";
import { CaseRoute } from "../components/case/case-chrome";
import { FitScale, Spotlight } from "../components/home/fx";
import { ProductPreview } from "../components/product-preview";
import { projects } from "../lib/home-data";

type Study = { name: string; category: string; status: string; summary: string; description: string; stack: string[]; flow: string[]; decisions: string[][]; validation: string; limitations: string; live?: string; source?: string; sourceLabel?: string; reference?: string };

const studies: Record<"crimebase" | "tripweave" | "grahavani", Study> = {
  crimebase: {
    live: "https://crimebase-bw3m.onrender.com/",
    name: "CrimeBase", category: "CONVERSATIONAL ANALYTICS", status: "Implemented application",
    summary: "Natural-language questions. Validated SQL. Answers grounded in data.",
    description: "A full stack AI analyst for India and state/UT crime statistics. A React chat experience connects to a Python API that interprets questions, retrieves database results and returns comparisons with provenance and caveats.",
    stack: ["React", "TypeScript", "Python", "FastAPI", "Gemini", "PostgreSQL", "pgvector", "SQLGlot", "Docker"],
    flow: ["Question & recent context", "Catalog or model planning", "SQL AST validation", "Read-only PostgreSQL", "Grounded response"],
    decisions: [
      ["Data before narrative", "Answers are assembled from actual database rows. Numeric comparisons retain source context and quality caveats rather than relying on model recall."],
      ["A constrained SQL boundary", "SQLGlot inspects query structure, approved tables and functions. Queries bind a release identifier and a top-level result limit before read-only execution."],
      ["Use models where they help", "Supported catalog requests use local interpretation and parameterized templates. Gemini provides optional planning and interpretation fallbacks."],
      ["Context without hidden persistence", "The browser keeps the transcript in memory and sends the previous two turns for follow-up resolution. Reset, refresh or the one-hour session lifecycle clears the conversation."],
    ],
    validation: "The repository includes regression coverage for SQL and backend behavior, comparisons, conversation context, topic routing and abuse handling. The portfolio review inspected the architecture and implementation; it did not rerun the project's tests.",
    limitations: "The current implementation does not include authentication, role-based access control or request rate limiting. Historical registered-case counts require careful interpretation and are not equivalent to population-adjusted crime rates.",
    source: "https://github.com/pguru1214/crimebase", sourceLabel: "Source repository (private)",
    reference: "https://github.com/pguru1214/crimebase/blob/main/ARCHITECTURE.md",
  },
  tripweave: {
    live: "https://tripweave-guru-demo.onrender.com/",
    name: "TripWeave", category: "AGENTIC TRAVEL PLANNING", status: "Working development foundation",
    summary: "A travel conversation that becomes a structured, resumable plan.",
    description: "An India-focused travel assistant with a React frontend and FastAPI backend. LangGraph coordinates research, connectivity and itinerary steps, while Gemini helps interpret preferences and generate structured plans grounded in retrieved evidence.",
    stack: ["React", "TypeScript", "Python", "FastAPI", "LangGraph", "LangChain", "Gemini", "PostgreSQL", "SSE"],
    flow: ["Collect trip preferences", "Research destination", "Plan connectivity", "Validate itinerary", "Save & resume"],
    decisions: [
      ["Durable conversations", "Graph checkpoints and conversation history persist with PostgreSQL, with SQLite available for development. Missing trip details pause the workflow and can be supplied on the same thread."],
      ["Structured plans over free text", "The backend prepares timed daily activities, meal windows and travel legs. Days that cannot be reconciled remain reviewable drafts with explicit notes."],
      ["Evidence and provider resilience", "Tourism sources, places and weather enrich the plan. Source identifiers are validated; provider failures and unavailable forecasts are disclosed instead of replaced with invented facts."],
      ["Visible progress and recovery", "Server-Sent Events expose workflow progress and completion. Checkpoint conflicts protect the single-worker workflow, and identical failed submissions can resume saved state."],
    ],
    validation: "Repository tests cover conversations, guardrails, itinerary planning, transport estimates and provider/model reliability. Documentation records prior test runs; those results were not rerun as part of this portfolio update.",
    limitations: "This is a development foundation with India-only planning. Authentication, per-user ownership and production migrations remain pending. Transport times and costs are estimates; live schedules and fares are not connected. Email and calendar integrations produce previews only.",
    source: "https://github.com/pguru1214/genAIChatbot", sourceLabel: "View source on GitHub",
    reference: "https://github.com/pguru1214/genAIChatbot/blob/main/IMPLEMENTED_FEATURES.md",
  },
  grahavani: {
    live: "https://vedic-jyotish-web-bfid.onrender.com/",
    name: "Grahavani", category: "AI FULL STACK · VEDIC ASTROLOGY", status: "Phase 1 · deployed on Render",
    summary: "Precise Vedic calculations, explained in the user's own language.",
    description: "An Android-first Vedic astrology app for English, Telugu and Tamil, with a responsive browser version from the same Expo codebase. A FastAPI service uses PyJHora and Swiss Ephemeris (sidereal, Lahiri) to compute charts, Panchangam, compatibility and personal horoscopes. Claude then turns the computed positions into readable explanations.",
    stack: ["React Native", "Expo", "TypeScript", "Python", "FastAPI", "PyJHora", "Swiss Ephemeris", "Claude", "Gemini", "PostgreSQL", "Render"],
    flow: ["Birth details & resolved place", "Ephemeris calculation", "Charts, dasha & transits", "Rule-based explanations", "Optional AI reading & chat"],
    decisions: [
      ["Calculation before interpretation", "Rasi, Navamsa and divisional charts D1–D60, Vimshottari dasha, Ashtakavarga, Gochara with Vedha, Sade Sati, a KP chart and Sudarshana Chakra are all computed by the API. Each planet comes with explanations of its dignity, house, aspects, combustion and strength."],
      ["Privacy by design", "No accounts are needed for calculations, and birth details and names are never stored or logged. Place suggestions come from a local city database. Name numerology runs on the device."],
      ["AI with guardrails", "AI readings, match readings and chat are opt-in and need consent. Only the computed positions are sent to Claude, never the name, birth place or birth time, and Gemini is the fallback. Google sign-in and a daily quota keep usage bounded."],
      ["One codebase, three languages", "A single Expo React Native client serves Android and a responsive web layout in English, Telugu and Tamil. Panchangam, Ashtakoota and the ten South Indian poruthams, and monthly or yearly horoscopes with Varshaphala, share one API."],
    ],
    validation: "This summary is based on the project's README and API documentation. The portfolio update did not rerun the project's tests.",
    limitations: "This is a Phase 1 foundation and some planned features are still pending. The server-side name reading is disabled. AI readings and chat are limited to three each per user per day (India time). The app presents traditional Jyotish interpretations, not scientific predictions. It is AGPL-3.0 licensed because it builds on PyJHora and Swiss Ephemeris.",
  },
};

export function EngineeringCaseStudy({ project }: { project: keyof typeof studies }) {
  const study = studies[project];
  const meta = projects.find((p) => p.route === `/work/${project}`)!;
  const icons = [Database, ShieldCheck, BrainCircuit, Workflow];
  return (
    <CaseRoute slug={project} title={study.name} live={study.live} className={`gp-ec-route tone-${meta.tone}`}>
      <article className="gp-ec">
        <header className="gp-ec-hero">
          <div className="gp-ec-hero-bg" aria-hidden="true"><div className="gp-aurora a1" /><div className="gp-aurora a2" /><div className="gp-dotgrid" /></div>
          <div className="gp-shell">
            <div className="gp-ec-meta">
              <p className="gp-label light"><span>{meta.index}</span> {study.category}</p>
              <span className="gp-ec-status"><span className="gp-live" aria-hidden="true" /> {study.status}</span>
            </div>
            <h1>{study.name}</h1>
            <p className="gp-ec-summary">{study.summary}</p>
            <div className="gp-ec-hero-grid">
              <p className="gp-ec-desc">{study.description}</p>
              <div className="gp-ec-side">
                <ul className="gp-ec-stack" aria-label="Technologies">{study.stack.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="gp-ec-ctas">
                  {study.live && <a className="gp-btn gp-btn-primary" href={study.live} target="_blank" rel="noopener noreferrer">Open live demo <ArrowUpRight size={17} aria-hidden="true" /><span className="gp-sr"> (opens in a new tab)</span></a>}
                  {study.source && <a className="gp-btn gp-btn-ghost" href={study.source} target="_blank" rel="noopener noreferrer">{study.sourceLabel} <ArrowUpRight size={16} aria-hidden="true" /></a>}
                </div>
              </div>
            </div>
            <div className="gp-ec-preview" aria-hidden="true"><div className="gp-card-glow" /><div className="gp-ec-frame"><FitScale><ProductPreview type={meta.preview} /></FitScale></div></div>
          </div>
        </header>

        <section className="gp-ec-section gp-light">
          <div className="gp-shell">
            <div className="gp-ec-block">
              <p className="gp-label"><span>01</span> System flow</p>
              <h2>From user intent to a <em>useful result.</em></h2>
            </div>
            <ol className="gp-ec-flow">
              {study.flow.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, "0")}</span><b>{step}</b></li>)}
            </ol>
          </div>
        </section>

        <section className="gp-ec-section gp-ec-dark">
          <div className="gp-shell">
            <div className="gp-ec-block">
              <p className="gp-label light"><span>02</span> Engineering decisions</p>
              <h2>How the application <em>works.</em></h2>
            </div>
            <div className="gp-ec-decisions">
              {study.decisions.map(([title, description], i) => {
                const Icon = icons[i % icons.length];
                return (
                  <article key={title}>
                    <Spotlight className="gp-tile">
                      <div className="gp-tile-head"><Icon size={20} aria-hidden="true" /><span>Decision {String(i + 1).padStart(2, "0")}</span></div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </Spotlight>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="gp-ec-section gp-light">
          <div className="gp-shell">
            <div className="gp-ec-block">
              <p className="gp-label"><span>03</span> Validation &amp; scope</p>
              <h2>Clear about what is <em>implemented.</em></h2>
            </div>
            <div className="gp-ec-scope">
              <div className="gp-ec-block"><Check size={22} aria-hidden="true" /><h3>Validation evidence</h3><p>{study.validation}</p></div>
              <div className="gp-ec-block"><ShieldCheck size={22} aria-hidden="true" /><h3>Current boundaries</h3><p>{study.limitations}</p></div>
            </div>
            {study.reference && <a className="gp-ec-doc" href={study.reference} target="_blank" rel="noopener noreferrer">Read the repository documentation <ArrowUpRight size={16} aria-hidden="true" /></a>}
          </div>
        </section>
      </article>
    </CaseRoute>
  );
}
