import type { Metadata } from "next";
import { Art } from "@/components/ui/Art";
import { ContributeForm } from "@/components/forms/ContributeForm";
import { contribute } from "@/content/contribute";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Write for DLife 360",
  description: "Share a story, case study or lesson with Kerala's brands and agencies. Send your draft and, once approved, we publish it on the DLife 360 blog.",
  path: "/contribute",
});

export default function ContributePage() {
  const c = contribute;
  return (
    <section className="section bg-grey">
      <div className="wrap grid items-start gap-8 lg:grid-cols-[480px_1fr] lg:gap-20">
        <div className="flex flex-col gap-4 text-center lg:text-left">
          <h1 className="t-section">{c.title}</h1>
          <p className="t-lead text-muted">{c.intro}</p>
          <div className="mt-2 flex flex-col gap-5 rounded-(--card-radius) bg-white p-(--card-pad) text-left">
            <h2 className="t-h3">{c.guidelinesTitle}</h2>
            <ul className="flex flex-col gap-5">
              {c.guidelines.map((g) => (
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
        <div className="rounded-(--card-radius) bg-white p-(--card-pad) lg:p-10"><ContributeForm title={c.formTitle} intro={c.formIntro} /></div>
      </div>
    </section>
  );
}
