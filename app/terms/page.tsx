import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/content/legal";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Terms and conditions",
  description: "Terms and conditions for DLife 360, the brand and agency matchmaking directory for Kerala.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}
