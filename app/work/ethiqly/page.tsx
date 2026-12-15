import type { Metadata } from "next";
import { CaseRoute } from "../../../components/case/case-chrome";
import { EthiqlyCaseStudyPage } from "../../ethiqly-case-study";

export const metadata: Metadata = {
  title: "Ethiqly Case Study | Guru Prasad",
  description: "AI-assisted education: a GenAI teaching assistant with rubric-aware feedback and human-in-the-loop review.",
};

export default function EthiqlyPage() {
  return <CaseRoute slug="ethiqly" title="Ethiqly" className="ethiqly-route"><EthiqlyCaseStudyPage /></CaseRoute>;
}
