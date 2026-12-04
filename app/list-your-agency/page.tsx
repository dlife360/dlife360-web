import type { Metadata } from "next";
import { ListingForm } from "@/components/forms/ListingForm";
import { site } from "@/content/site";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "List your agency",
  description: "Apply to list your Kerala agency. Approved agencies get a directory profile and matched brand briefs.",
  path: "/list-your-agency",
});

export default function ListYourAgencyPage() {
  return (
    <ListingForm
      whatsapp={site.whatsapp}
      how={[
        { art: media("process-1"), text: "Tell us about your agency and the work you do." },
        { art: media("process-2"), text: "Our team reviews your portfolio and references." },
        { art: media("process-4"), text: "Approved agencies get a profile in the directory." },
        { art: media("process-5"), text: "Receive briefs from brands that fit your services." },
      ]}
    />
  );
}
