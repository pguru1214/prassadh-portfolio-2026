import type { Metadata } from "next";
import { caseJsonLd, caseMetadata, JsonLdString } from "../../../lib/site";
import { CaseRoute } from "../../../components/case/case-chrome";
import { AskRockyCaseStudyPage } from "../../askrocky-case-study";

const DESCRIPTION = "AskRocky case study by Guru Prasad: an enterprise HR conversational AI with hybrid RAG (BM25 + vectors + reranking), confidence-aware answers, citations and human escalation.";

export const metadata: Metadata = caseMetadata("askrocky", "AskRocky", DESCRIPTION);

export default function AskRockyPage() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JsonLdString(caseJsonLd("askrocky", "AskRocky", DESCRIPTION)) }} /><CaseRoute slug="askrocky" title="AskRocky"><AskRockyCaseStudyPage /></CaseRoute></>;
}
