import type { Metadata } from "next";
import { Check } from "lucide-react";
import { SurveyBanner as Banner } from "@/components/survey/SurveyBanner";
import { ReportEmail } from "@/components/survey/ReportEmail";
import { SurveyForm } from "@/components/survey/SurveyForm";
import { pageMeta } from "@/lib/seo";

// An ad landing page: hidden from search engines and left out of the sitemap. It is not blocked in robots.txt,
// because a crawler has to read the page to see "noindex".
const meta = pageMeta({
  title: "Kerala Digital Marketing Salary Survey",
  description: "Share your pay anonymously in about 3 minutes and get the free Kerala digital marketing salary report.",
  path: "/salary-survey",
});
// The social image comes from opengraph-image.jpg in this folder.
delete meta.openGraph?.images;
delete meta.twitter?.images;

export const metadata: Metadata = { ...meta, robots: { index: false, follow: false } };

const privacy = [
  "No name, email, phone or company name is asked.",
  "No Google or social sign-in.",
  "Results are published only as group figures, and any group with fewer than 5 answers is left out.",
  "Answers are collected by DLife360 and never sold or shared individually.",
];

const questions = [
  ["Who is running this?", "DLife360, a Kochi-based platform that connects Kerala's brands with digital marketing agencies."],
  ["Can my employer find my answers?", "No. We don't ask for your name or company, and we only publish figures for groups of 5 or more people."],
  ["Who can take part?", "Anyone working in digital marketing in Kerala, or remotely for a Kerala company: employees, freelancers and agency owners."],
  ["When will the report be out?", "We will publish it after the survey closes. It will be free on dlife360.com for everyone, whether you took part or not."],
];

export default function SalarySurveyPage() {
  return (
    <div className="bg-grey">
      <Banner />

      <section id="survey" className="relative -mt-16 scroll-mt-4 pb-(--section-y) lg:-mt-20">
        <div className="wrap grid items-start gap-(--card-gap) lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 rounded-(--card-radius) bg-white shadow-card">
            <SurveyForm />
          </div>
          <aside className="flex min-w-0 flex-col gap-(--card-gap)">
            <div className="flex flex-col gap-4 rounded-(--card-radius) bg-white p-(--card-pad) shadow-card">
              <h2 className="t-h4">How we keep it anonymous</h2>
              <ul className="flex flex-col gap-3.5">
                {privacy.map((p) => (
                  <li key={p} className="flex items-start gap-3"><Check className="mt-0.5 size-5 shrink-0 text-purple" aria-hidden /><span>{p}</span></li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 rounded-(--card-radius) bg-dark p-(--card-pad) text-white">
              <p className="t-small font-medium text-pink">What you get</p>
              <h2 className="t-h3">The free Kerala Digital Marketing Salary Report</h2>
              <p className="text-white/70">Median pay by role, experience and district, agency vs in-house, and how many plan to switch.</p>
              <div className="mt-2">
                <ReportEmail dark label="Email me the report (optional)" note="Kept on a separate list, never linked to survey answers. No spam, one email when the report is out." />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="pb-(--section-y)">
        <div className="wrap flex flex-col gap-6">
          <h2 className="t-h2">Questions</h2>
          <div className="grid gap-(--card-gap) md:grid-cols-2">
            {questions.map(([q, a]) => (
              <div key={q} className="flex flex-col gap-2 rounded-(--card-radius) bg-white p-(--card-pad) shadow-card">
                <h3 className="t-h4">{q}</h3>
                <p className="text-muted">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
