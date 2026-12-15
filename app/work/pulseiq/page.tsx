import type { Metadata } from "next";
import { CaseRoute } from "../../../components/case/case-chrome";
import { PulseIQCaseStudyPage } from "../../pulseiq-case-study";

export const metadata: Metadata = {
  title: "PulseIQ Case Study | Guru Prasad",
  description: "AI operations and knowledge governance: KPI dashboards, conversation evidence and governed content for AskRocky.",
};

export default function PulseIQCaseStudyRoute() {
  return <CaseRoute slug="pulseiq" title="PulseIQ" className="pulse-route"><PulseIQCaseStudyPage /></CaseRoute>;
}
