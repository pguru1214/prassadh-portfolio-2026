import type { Metadata } from "next";
import { CaseRoute } from "../../../components/case/case-chrome";
import { AskRockyCaseStudyPage } from "../../askrocky-case-study";

export const metadata: Metadata = {
  title: "AskRocky Case Study | Guru Prasad",
  description: "Enterprise conversational AI: hybrid RAG, confidence-aware answers, citations and escalation for the AskRocky HR assistant.",
};

export default function AskRockyPage() {
  return <CaseRoute slug="askrocky" title="AskRocky"><AskRockyCaseStudyPage /></CaseRoute>;
}
