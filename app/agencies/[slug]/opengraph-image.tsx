import { place } from "@/content/agencies";
import { getAgencies, getAgency } from "@/lib/cms";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Agency profile on DLife 360";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = async () => (await getAgencies()).map((a) => ({ slug: a.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const agency = (await getAgency((await params).slug))!;
  return ogImage({ eyebrow: "Agency profile", title: agency.name, detail: `${place(agency)} · ${agency.tags.join(" · ")}` });
}
