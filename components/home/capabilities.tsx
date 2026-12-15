import { Accessibility, BrainCircuit, Cable, Check, Layers3, Network, ShieldCheck } from "lucide-react";
import { Reveal, Spotlight } from "./fx";

function RagDemo() {
  return (
    <div className="gp-rag" aria-hidden="true">
      <div className="gp-rag-q">“What changed in the leave policy?”</div>
      <div className="gp-rag-lanes">
        <div className="lane"><small>BM25 · lexical</small><div className="chunks"><i /><i /><i /><i /><i /><i /></div></div>
        <div className="lane"><small>Vector · semantic</small><div className="chunks"><i /><i /><i /><i /><i /><i /></div></div>
      </div>
      <div className="gp-rag-out">
        <span className="rerank">Rerank</span>
        <span className="answer"><Check size={12} /> Grounded answer · 3 citations</span>
      </div>
    </div>
  );
}

function AgentDemo() {
  return (
    <svg className="gp-agent" viewBox="0 0 320 130" aria-hidden="true">
      <path className="edge" d="M40 65 C 80 15, 120 15, 160 65 S 240 115, 280 65" />
      <path className="edge pulse" d="M40 65 C 80 15, 120 15, 160 65 S 240 115, 280 65" />
      {[["40", "Collect"], ["160", "Research"], ["280", "Validate"]].map(([x, label]) => (
        <g key={label}><circle cx={x} cy="65" r="15" /><text x={x} y="104" textAnchor="middle">{label}</text></g>
      ))}
      <g className="ckpt"><rect x="128" y="10" width="64" height="20" rx="10" /><text x="160" y="24" textAnchor="middle">checkpoint</text></g>
    </svg>
  );
}

function McpDemo() {
  return (
    <div className="gp-mcp" aria-hidden="true">
      <div className="hub">MCP</div>
      <div className="ring">
        {["CRM", "Docs", "SQL", "Tools"].map((t, i) => <span key={t} style={{ ["--k" as string]: i }}><em>{t}</em></span>)}
      </div>
    </div>
  );
}

const process = [
  ["01", "Define", "The task, the data, success criteria and where AI really adds value."],
  ["02", "Connect", "Typed APIs, retrieval and agent workflows built around the problem."],
  ["03", "Validate", "Golden sets, SQL boundaries, grounding checks and failure paths."],
  ["04", "Deliver", "An accessible interface where loading, errors and limits are clear."],
];

export function Capabilities() {
  return (
    <section className="gp-cap" id="capabilities">
      <div className="gp-shell">
        <div className="gp-section-head">
          <Reveal className="gp-label light"><span>02</span> Capabilities</Reveal>
          <Reveal as="header" delay={0.05}><h2>From retrieval to <em>reading experience.</em></h2></Reveal>
          <Reveal delay={0.1}><p>AI engineering and UX craft in one practice. Each tile shows a small live version of the work.</p></Reveal>
        </div>

        <div className="gp-bento">
          <Reveal className="b-rag"><Spotlight className="gp-tile">
            <div className="gp-tile-head"><BrainCircuit size={20} aria-hidden="true" /><span>Retrieval-Augmented Generation</span></div>
            <h3>Hybrid retrieval that earns its citations.</h3>
            <p>Chunking and embedding strategies, BM25 plus semantic search, and reranking to select the right knowledge before the model speaks.</p>
            <ol className="gp-rag-steps" aria-label="Retrieval pipeline">
              {["Chunk", "Embed", "Retrieve", "Rerank", "Generate"].map((step, i) => <li key={step}><b>{i + 1}</b>{step}</li>)}
            </ol>
            <RagDemo />
          </Spotlight></Reveal>

          <Reveal className="b-agent" delay={0.06}><Spotlight className="gp-tile">
            <div className="gp-tile-head"><Network size={20} aria-hidden="true" /><span>Agentic workflows</span></div>
            <h3>LangGraph agents that can pause and resume.</h3>
            <AgentDemo />
          </Spotlight></Reveal>

          <Reveal className="b-mcp" delay={0.1}><Spotlight className="gp-tile">
            <div className="gp-tile-head"><Cable size={20} aria-hidden="true" /><span>MCP &amp; integrations</span></div>
            <h3>MCP servers and custom connectors.</h3>
            <McpDemo />
          </Spotlight></Reveal>

          <Reveal className="b-eval" delay={0.06}><Spotlight className="gp-tile">
            <div className="gp-tile-head"><ShieldCheck size={20} aria-hidden="true" /><span>Evaluation &amp; guardrails</span></div>
            <h3>Measured, not assumed.</h3>
            <ul className="gp-checks">
              {["Persona & product isolation", "Confidence boundaries", "Session persistence", "XSS handling"].map((c) => <li key={c}><i><Check size={11} aria-hidden="true" /></i>{c}</li>)}
            </ul>
            <p className="gp-tile-foot"><b>909</b> golden Q&amp;A items · <b>45</b> knowledge categories</p>
          </Spotlight></Reveal>

          <Reveal className="b-front" delay={0.1}><Spotlight className="gp-tile">
            <div className="gp-tile-head"><Layers3 size={20} aria-hidden="true" /><span>Frontend architecture</span></div>
            <h3>Component systems that scale.</h3>
            <div className="gp-tokens" aria-hidden="true">
              <span className="t1">--ember</span><span className="t2">--amber</span><span className="t3">--sage</span><span className="t4">--ink</span>
            </div>
            <p>React, TypeScript, Redux Toolkit and design tokens. 50+ reusable components shipped.</p>
          </Spotlight></Reveal>

          <Reveal className="b-a11y" delay={0.14}><Spotlight className="gp-tile">
            <div className="gp-tile-head"><Accessibility size={20} aria-hidden="true" /><span>UX &amp; accessibility</span></div>
            <h3>Inclusive by default.</h3>
            <div className="gp-a11y"><span className="ratio">16.1<small>:1</small></span><span className="badge">WCAG AAA</span><span className="focus" aria-hidden="true">Focus visible</span></div>
            <p className="gp-a11y-note">Measured contrast of the body text on this site. AAA needs 7:1.</p>
            <p>WCAG 2.1, ARIA, semantic HTML, axe DevTools and Lighthouse.</p>
          </Spotlight></Reveal>
        </div>

        <ol className="gp-process">
          {process.map(([n, t, c], i) => (
            <Reveal as="li" key={n} delay={i * 0.07}><span>{n}</span><b>{t}</b><p>{c}</p></Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
