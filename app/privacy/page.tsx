import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getLegal } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy",
  description: "Privacy policy for DLife 360, the brand and agency matchmaking directory for Kerala.",
  path: "/privacy",
});

export default async function PrivacyPage() {
  return <LegalPage doc={await getLegal("privacy")} />;
}
