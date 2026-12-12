import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getLegal } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getLegal("privacy");
  return pageMeta({ title: d.seoTitle || "Privacy policy", description: d.seoDescription || "Privacy policy for DLife 360, the brand and agency matchmaking directory for Kerala.", path: "/privacy" });
}

export default async function PrivacyPage() {
  return <LegalPage doc={await getLegal("privacy")} />;
}
