import type { Metadata } from "next";
import { BriefForm } from "@/components/forms/BriefForm";
import { site } from "@/content/site";
import { getAgencies } from "@/lib/cms";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Get matched with Kerala agencies",
  description: "Tell us what you need and we'll shortlist 2 agencies that fit your goals, budget and timeline. Free for brands.",
  path: "/get-matched",
});

export default async function GetMatchedPage() {
  const agencies = (await getAgencies()).map(({ slug, name }) => ({ slug, name }));
  return (
    <BriefForm
      agencies={agencies}
      whatsapp={site.whatsapp}
      how={[
        { art: media("process-1"), text: "Share your brief: your goals, budget and timeline." },
        { art: media("process-2"), text: "Our Bangalore and Kerala team reviews it and checks agency capacity and track records." },
        { art: media("process-4"), text: "You get a comparison deck with 2 high-fit agencies within 5 working days." },
        { art: media("process-5"), text: "Meet both teams and choose with confidence." },
      ]}
    />
  );
}
