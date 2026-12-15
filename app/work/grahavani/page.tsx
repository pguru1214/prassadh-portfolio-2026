import type { Metadata } from "next";
import { caseJsonLd, caseMetadata, JsonLdString } from "../../../lib/site";
import { EngineeringCaseStudy } from "../../engineering-case-study";
const DESCRIPTION = "Grahavani case study by Guru Prasad: an Android-first Vedic astrology app with Expo, FastAPI, PyJHora and Claude-powered readings in English, Telugu and Tamil.";

export const metadata: Metadata = caseMetadata("grahavani", "Grahavani", DESCRIPTION);
export default function Page() { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JsonLdString(caseJsonLd("grahavani", "Grahavani", DESCRIPTION)) }} /><EngineeringCaseStudy project="grahavani" /></>; }
