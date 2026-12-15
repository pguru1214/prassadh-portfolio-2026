import type { Metadata } from "next";
import { caseJsonLd, caseMetadata, JsonLdString } from "../../../lib/site";
import { EngineeringCaseStudy } from "../../engineering-case-study";
const DESCRIPTION = "CrimeBase case study by Guru Prasad: AI conversational analytics that turns questions into validated SQL over PostgreSQL, built with FastAPI, Gemini and React.";

export const metadata: Metadata = caseMetadata("crimebase", "CrimeBase", DESCRIPTION);
export default function Page() { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JsonLdString(caseJsonLd("crimebase", "CrimeBase", DESCRIPTION)) }} /><EngineeringCaseStudy project="crimebase" /></>; }
