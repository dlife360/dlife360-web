import type { Metadata } from "next";
import { ContributeForm } from "@/components/forms/ContributeForm";
import { contribute } from "@/content/contribute";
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
          <p className="t-small mx-auto w-fit rounded-full bg-purple-10 px-3.5 py-1 font-medium text-purple lg:mx-0">{c.eyebrow}</p>
          <h1 className="t-section">{c.title}</h1>
          <p className="t-lead text-muted">{c.intro}</p>
          <div className="mt-2 flex flex-col gap-3 text-left">
            <h2 className="t-h3 text-center lg:text-left">{c.guidelinesTitle}</h2>
            <p className="t-small text-center text-muted lg:text-left">{c.guidelinesNote}</p>
            <ul className="flex flex-col gap-3">
              {c.guidelines.map((g) => (
                <li key={g.title} className="rounded-2xl bg-white p-4">
                  <h3 className="font-medium">{g.title}</h3>
                  <p className="t-small mt-1 text-muted">{g.text}</p>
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
