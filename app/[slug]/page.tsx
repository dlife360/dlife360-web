import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageSections } from "@/components/PageSections";
import { site } from "@/content/site";
import { getPage, getPageSlugs } from "@/lib/cms";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

// Pages created in the Studio under "New pages". Addresses used by pages built in code always win over these.
export const generateStaticParams = async () => (await getPageSlugs()).map((slug) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = await getPage((await params).slug);
  if (!page) return {};
  const meta = pageMeta({ title: page.seoTitle || page.title, description: page.description ?? site.description, path: `/${page.slug}` });
  return page.hideFromSearch ? { ...meta, robots: { index: false, follow: false } } : meta;
}

export default async function CmsPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = await getPage((await params).slug);
  if (!page) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: page.title, path: `/${page.slug}` }])} />
      <PageSections sections={page.sections ?? []} />
    </>
  );
}
