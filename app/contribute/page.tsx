import type { Metadata } from "next";
import { Art } from "@/components/ui/Art";
import { ContributeForm } from "@/components/forms/ContributeForm";
import { contribute } from "@/content/contribute";
import { getCopy } from "@/lib/cms";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getCopy("contributeCopy");
  return pageMeta({ title: c.seoTitle, description: c.seoDescription, path: "/contribute" });
}

export default async function ContributePage() {
  const copy = await getCopy("contributeCopy");
  const text = copy as Record<string, string>;
  const guidelines = contribute.guidelines.map((g, i) => ({ art: g.art, title: text[`g${i + 1}Title`], text: text[`g${i + 1}Text`] }));
  return (
    <section className="section bg-grey">
      <div className="wrap grid items-start gap-8 lg:grid-cols-[480px_1fr] lg:gap-20">
        <div className="flex flex-col gap-4 text-center lg:text-left">
          <h1 className="t-section">{copy.title}</h1>
          <p className="t-lead text-muted">{copy.intro}</p>
          <div className="mt-2 flex flex-col gap-5 rounded-(--card-radius) bg-white p-(--card-pad) text-left">
            <h2 className="t-h3">{copy.guidelinesTitle}</h2>
            <ul className="flex flex-col gap-5">
              {guidelines.map((g) => (
                <li key={g.title} className="flex items-center gap-4">
                  <span aria-hidden className="flex size-16 shrink-0 items-center justify-center rounded-full bg-purple-10">
                    <span className="w-10"><Art media={media(g.art)} sizes="40px" className="w-full" /></span>
                  </span>
                  <div>
                    <h3 className="font-medium">{g.title}</h3>
                    <p className="t-small mt-0.5 text-muted">{g.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="rounded-(--card-radius) bg-white p-(--card-pad) lg:p-10"><ContributeForm title={copy.formTitle} intro={copy.formIntro} /></div>
      </div>
    </section>
  );
}
