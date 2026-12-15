import type { Metadata } from "next";
import { caseJsonLd, caseMetadata, JsonLdString } from "../../../lib/site";
import { CaseRoute } from "../../../components/case/case-chrome";
import { EthiqlyCaseStudyPage } from "../../ethiqly-case-study";

const DESCRIPTION = "Ethiqly case study by Guru Prasad: an AI-assisted education platform with a GenAI teaching assistant, rubric-aware feedback and human-in-the-loop review.";

export const metadata: Metadata = caseMetadata("ethiqly", "Ethiqly", DESCRIPTION);

export default function EthiqlyPage() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JsonLdString(caseJsonLd("ethiqly", "Ethiqly", DESCRIPTION)) }} /><CaseRoute slug="ethiqly" title="Ethiqly" className="ethiqly-route"><EthiqlyCaseStudyPage /></CaseRoute></>;
}
