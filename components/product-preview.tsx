import { ArrowUpRight, Check, Database, MessageSquareText, MousePointer2, Orbit, Plane, Sparkles } from "lucide-react";
import type { PreviewType } from "../lib/home-data";

export function ProductPreview({ type }: { type: PreviewType }) {
  if (type === "crimebase" || type === "tripweave") {
    const crime = type === "crimebase";
    return <div className={`preview-window engineering-preview ${crime ? "crime-preview" : "travel-preview"}`} aria-hidden="true">
      <div className="window-bar"><i /><i /><i /><span>{crime ? "CrimeBase · AI analyst" : "TripWeave · Travel companion"}</span></div>
      <div className="engineering-preview-shell"><aside><span className="engineering-mark">{crime ? <Database size={20} /> : <Plane size={20} />}</span><b>{crime ? "CrimeBase" : "TripWeave"}</b><span>{crime ? "AI analyst" : "Plan a journey"}</span><span>{crime ? "Data coverage" : "Saved itineraries"}</span><small>{crime ? "GROUNDED ANALYTICS" : "LANGGRAPH WORKFLOW"}</small></aside>
      <div className="engineering-preview-main"><small>{crime ? "QUESTION → QUERY → EVIDENCE" : "RESEARCH → PLAN → VALIDATE"}</small><h3>{crime ? "Ask the data." : "A journey, thoughtfully planned."}</h3><div className="engineering-question">{crime ? "Compare crime trends across states" : "Help me plan a trip to Jaipur"}<Sparkles size={14} /></div><div className="engineering-answer"><b>{crime ? "Read-only SQL validation" : "Your planning workflow"}</b>{(crime ? ["Approved tables & bounded queries", "Database results & source context", "Comparisons with data caveats"] : ["Collect preferences & research sources", "Build a timed daily itinerary", "Validate, save & resume"]).map(line => <span key={line}><Check size={11} />{line}</span>)}</div><p className="preview-caption">Illustrative workflow preview</p></div></div></div>;
  }
  if (type === "grahavani") {
    return <div className="preview-window engineering-preview vedic-preview" aria-hidden="true">
      <div className="window-bar"><i /><i /><i /><span>Grahavani · Vedic astrology</span></div>
      <div className="engineering-preview-shell"><aside><span className="engineering-mark"><Orbit size={20} /></span><b>Grahavani</b><span>Birth chart</span><span>Panchangam</span><span>Matching</span><small>EN · తెలుగు · தமிழ்</small></aside>
      <div className="engineering-preview-main"><small>BIRTH DETAILS → EPHEMERIS → READING</small><h3>Your chart, clearly explained.</h3><div className="engineering-question">Explain my current Saturn transit<Sparkles size={14} /></div><div className="engineering-answer"><b>Computed with PyJHora · Lahiri</b>{["Rasi, Navamsa & D1–D60 charts", "Vimshottari dasha & Gochara transits", "AI reading from positions only"].map(line => <span key={line}><Check size={11} />{line}</span>)}</div><p className="preview-caption">Illustrative workflow preview</p></div></div></div>;
  }
  if (type === "assistant") {
    return (
      <div className="preview-window assistant-preview" aria-hidden="true">
        <div className="window-bar"><i /><i /><i /><span>AskRocky · ClearPath</span></div>
        <div className="assistant-shell">
          <div className="assistant-sidebar">
            <span className="mini-logo"><Sparkles size={15} /></span>
            <span /><span /><span />
          </div>
          <div className="assistant-chat">
            <small>PAYROLL ASSISTANT</small>
            <h3>How can I help today?</h3>
            <div className="prompt-row"><span>Review a payroll exception</span><ArrowUpRight size={14} /></div>
            <div className="chat-bubble">How do I correct a missed deduction?</div>
            <div className="ai-answer"><b><Sparkles size={13} /> Answer</b><span /><span /><span className="short" /></div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "pulseiq") {
    return (
      <div className="preview-window pulse-preview" aria-hidden="true">
        <div className="window-bar"><i /><i /><i /><span>PulseIQ · AI operations</span></div>
        <div className="pulse-preview-canvas">
          <img src="/case-study/pulseiq/dashboard.png" alt="" />
          <div className="pulse-preview-note"><small>LIVE SIGNALS</small><b>Chat quality at a glance</b></div>
        </div>
      </div>
    );
  }

  if (type === "learning") {
    return (
      <div className="preview-window learning-preview" aria-hidden="true">
        <div className="window-bar"><i /><i /><i /><span>Ethiqly · Classroom</span></div>
        <div className="learning-shell">
          <aside><b>ethiqly</b><span className="active" /><span /><span /><span /></aside>
          <div className="learning-main">
            <div className="course-head"><div><small>MY CLASSROOM</small><h3>Design foundations</h3></div><button>+ Activity</button></div>
            <div className="metric-grid"><div><b>24</b><small>Students</small></div><div><b>08</b><small>Activities</small></div><div><b>92%</b><small>Engagement</small></div></div>
            <div className="activity-card"><span className="activity-icon"><MessageSquareText size={18} /></span><div><b>Interface critique</b><small>Discussion · Open</small></div><strong>18/24</strong></div>
            <div className="activity-card"><span className="activity-icon purple"><MousePointer2 size={18} /></span><div><b>Prototype review</b><small>Workshop · Tomorrow</small></div><strong>12/24</strong></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-window banking-preview" aria-hidden="true">
      <div className="window-bar"><i /><i /><i /><span>Application workspace</span></div>
      <div className="bank-shell">
        <div className="bank-top"><span>ACME BANK</span><small>Application #7842</small></div>
        <div className="progress-rail"><i className="done"><Check size={12} /></i><span /><i className="done"><Check size={12} /></i><span /><i>3</i><span /><i>4</i></div>
        <div className="form-card"><small>STEP 3 OF 4</small><h3>Employment details</h3><p>Tell us about your current employment.</p><div className="input-row"><label>Company name<span /></label><label>Employment type<span /></label></div><label>Annual income<span className="wide" /></label><button>Continue <ArrowUpRight size={14} /></button></div>
      </div>
    </div>
  );
}
