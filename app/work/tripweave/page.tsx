import type { Metadata } from "next";
import { caseJsonLd, caseMetadata, JsonLdString } from "../../../lib/site";
import { EngineeringCaseStudy } from "../../engineering-case-study";
const DESCRIPTION = "TripWeave case study by Guru Prasad: agentic AI travel planning with LangGraph, Gemini, FastAPI and resumable conversations, from prompt to day-by-day itinerary.";

export const metadata: Metadata = caseMetadata("tripweave", "TripWeave", DESCRIPTION);
export default function Page() { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JsonLdString(caseJsonLd("tripweave", "TripWeave", DESCRIPTION)) }} /><EngineeringCaseStudy project="tripweave" /></>; }
