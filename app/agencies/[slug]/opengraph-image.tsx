import { agencies, getAgency, place } from "@/content/agencies";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Agency profile on DLife 360";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => agencies.map((a) => ({ slug: a.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const agency = getAgency((await params).slug)!;
  return ogImage({ eyebrow: "Agency profile", title: agency.name, detail: `${place(agency)} · ${agency.tags.join(" · ")}` });
}
