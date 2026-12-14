import type { Metadata } from "next";
import { EngineeringCaseStudy } from "../../engineering-case-study";
export const metadata: Metadata = { title: "Grahavani | Guru Prasad", description: "Android-first Vedic astrology app with Expo, FastAPI, PyJHora and Claude-powered readings in English, Telugu and Tamil." };
export default function Page() { return <EngineeringCaseStudy project="grahavani" />; }
