import type { Metadata } from "next";
import { BriefForm } from "@/components/forms/BriefForm";
import { site } from "@/content/site";
import { getAgencies, getCopy } from "@/lib/cms";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getCopy("getMatchedCopy");
  return pageMeta({ title: c.seoTitle, description: c.seoDescription, path: "/get-matched" });
}

export default async function GetMatchedPage() {
  const agencies = (await getAgencies()).map(({ slug, name }) => ({ slug, name }));
  return (
    <BriefForm
      agencies={agencies}
      whatsapp={site.whatsapp}
      how={[
        { art: media("process-1"), text: "Share your brief: your goal, budget, timeline and location." },
        { art: media("process-2"), text: "Our team reads it and checks which agencies have the skills, budget fit and room to take it on." },
        { art: media("process-4"), text: "You get two agencies and a short comparison within 5 working days." },
        { art: media("process-5"), text: "Meet both and hire the one that feels right. Or neither." },
      ]}
    />
  );
}
