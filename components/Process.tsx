import { Art } from "@/components/ui/Art";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/home";
import { media } from "@/lib/media";

export function Process({ grey = true }: { grey?: boolean }) {
  return (
    <section className={`section ${grey ? "bg-grey" : ""}`}>
      <div className="wrap flex flex-col gap-(--header-gap)">
        <SectionHeading title="Our 5-step matching process" intro="We cut the pitch noise with a focused shortlist of two vetted agencies, matched to your exact brief." />
        {/* The gap between a circle and its text is the same above and below (12px, 16px on wide screens); the upper text boxes are that much shorter so the circles keep their place on the dotted line. */}
        {/* Phones stack the steps (no line). From tablet up they sit in a row of five with a dotted path behind them. */}
        <ol className="relative grid gap-(--card-gap) md:mt-4 md:h-[500px] md:grid-cols-5 md:gap-0">
          <li aria-hidden className="pointer-events-none absolute left-[10%] hidden h-[70px] w-[80%] md:top-[198px] md:block xl:top-[186px] xl:h-[100px]">
            <svg viewBox="0 0 800 100" preserveAspectRatio="none" className="size-full" fill="none">
              <path d="M0 0 C100 0 100 100 200 100 S300 0 400 0 S500 100 600 100 S700 0 800 0" stroke="#1a1a2e" strokeOpacity=".4" strokeWidth="1.5" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
            </svg>
          </li>
          {processSteps.map((s, i) => {
            const low = i % 2 === 1;
            return (
              <li key={s.title} className={`relative flex flex-col items-center gap-4 rounded-(--card-radius) bg-white p-6 text-center md:bg-transparent md:p-0 md:gap-3 xl:gap-4 ${low ? "md:justify-start" : "md:flex-col-reverse md:justify-end"}`}>
                {/* Solid base under the tint, so the dotted line passes behind the circle instead of showing through it. */}
                <div className={`relative z-10 size-24 shrink-0 rounded-full xl:size-[140px] ${grey ? "bg-grey" : "bg-white"} ${low ? "md:mt-[220px] md:mb-0 xl:mt-[216px]" : ""}`}>
                  <div className={`flex size-full items-center justify-center rounded-full ${i % 4 === 0 ? "bg-purple-10" : i === 1 ? "bg-blue-12" : "bg-pink-10"}`}>
                    <div className="w-[76px] xl:w-[112px]"><Art media={media(s.art)} sizes="112px" className="w-full" /></div>
                  </div>
                </div>
                <div className={`flex flex-col items-center gap-2 text-center md:w-[116%] xl:gap-3 ${low ? "" : "md:h-[138px] md:justify-end xl:h-[100px]"}`}>
                  <h3 className="t-h3 text-balance md:!text-[16px] xl:!text-[20px] xl:whitespace-nowrap min-[1380px]:!text-[24px]">{s.title}</h3>
                  <p className="max-w-[34ch] text-balance leading-6 text-muted md:max-w-none md:text-[13px] md:leading-5 xl:text-base xl:leading-6">{s.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

