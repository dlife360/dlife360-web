import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getLegal } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getLegal("terms");
  return pageMeta({ title: d.seoTitle || "Terms and conditions", description: d.seoDescription || "Terms and conditions for DLife 360, the brand and agency matchmaking directory for Kerala.", path: "/terms" });
}

export default async function TermsPage() {
  return <LegalPage doc={await getLegal("terms")} />;
}
