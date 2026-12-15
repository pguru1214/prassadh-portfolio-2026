import type { Metadata } from "next";
import { caseJsonLd, caseMetadata, JsonLdString } from "../../../lib/site";
import { CaseRoute } from "../../../components/case/case-chrome";
import { PulseIQCaseStudyPage } from "../../pulseiq-case-study";

const DESCRIPTION = "PulseIQ case study by Guru Prasad: AI operations and knowledge governance for AskRocky, with KPI dashboards, conversation evidence and governed content workflows.";

export const metadata: Metadata = caseMetadata("pulseiq", "PulseIQ", DESCRIPTION);

export default function PulseIQCaseStudyRoute() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JsonLdString(caseJsonLd("pulseiq", "PulseIQ", DESCRIPTION)) }} /><CaseRoute slug="pulseiq" title="PulseIQ" className="pulse-route"><PulseIQCaseStudyPage /></CaseRoute></>;
}
