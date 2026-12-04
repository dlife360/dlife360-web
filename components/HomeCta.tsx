import { AppWindow, Camera, MessageSquareMore, Search, Target, Video } from "lucide-react";
import { LogoMark } from "./Logo";
import { ButtonLink } from "./ui/Button";

// Positions are on a 540px square centred on the logo disc.
const orbit = [
  { Icon: Search, x: 170, y: 111, d: 52 },
  { Icon: Target, x: 390, y: 211, d: 44 },
  { Icon: Video, x: 180, y: 354, d: 40 },
  { Icon: MessageSquareMore, x: 62, y: 150, d: 48 },
  { Icon: Camera, x: 411, y: 131, d: 56 },
  { Icon: AppWindow, x: 285, y: 453, d: 44 },
];

function Orbit() {
  return (
    <div className="relative h-[460px] w-full overflow-hidden" aria-hidden>
      <div className="absolute left-1/2 top-1/2 size-[540px] -translate-x-1/2 -translate-y-1/2 ">
        {[160, 280, 410, 540].map((size, i) => (
          <span
            key={size}
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed ${i === 0 || i === 3 ? "border-dark/10" : "border-dark/20"}`}
            style={{ width: size, height: size }}
          />
        ))}
        {orbit.map(({ Icon, x, y, d }) => (
          <span
            key={`${x}-${y}`}
            className="absolute flex items-center justify-center rounded-full bg-white shadow-[0_2px_6px_rgb(26_26_46/0.1)]"
            style={{ left: x, top: y, width: d, height: d }}
          >
            <Icon className="size-5" />
          </span>
        ))}
        <span className="ripple absolute left-[230px] top-[230px] size-20 rounded-full border border-dark/30" />
        <span className="absolute left-[230px] top-[230px] flex size-20 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgb(26_26_46/0.1),0_0_0_1px_rgb(26_26_46/0.08)]">
          <LogoMark className="h-10 w-auto" />
        </span>
      </div>
    </div>
  );
}

/** The "already in orbit" call to action. Home page only; it sits on the dark band that leads into the footer. */
export function HomeCta() {
  return (
    <section className="bg-dark pt-(--section-y) text-white">
      <div className="wrap">
<div className="flex flex-col overflow-hidden rounded-(--panel-radius) bg-white text-dark lg:h-[460px] lg:flex-row lg:items-center lg:pl-[72px]">
          <div className="flex flex-col items-center gap-4 px-7 py-10 text-center md:px-12 md:py-14 lg:w-[460px] lg:shrink-0 lg:items-start lg:gap-6 lg:p-0 lg:text-left">
            {/* Phones and tablets get the logo disc instead of the full orbit. */}
            <span aria-hidden className="relative mb-2 flex size-16 items-center justify-center lg:hidden">
              <span className="ripple absolute inset-0 rounded-full border border-dark/30" />
              <span className="relative flex size-16 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgb(26_26_46/0.1),0_0_0_1px_rgb(26_26_46/0.08)]">
                <LogoMark className="h-8 w-auto" />
              </span>
            </span>
            <h2 className="t-h2">
              Your next agency is <br className="hidden lg:block" />
              already in orbit
            </h2>
            <p className="t-lead max-w-[520px] text-muted">
              Share your brief and we&apos;ll shortlist vetted Kerala agencies that fit your goals and budget. Running an agency?
              Get discovered by brands that are hiring now.
            </p>
            <div className="flex w-full flex-col gap-3 pt-2 md:w-auto md:flex-row md:gap-4">
              <ButtonLink href="/get-matched" arrow>Find your agency match</ButtonLink>
              <ButtonLink href="/list-your-agency" variant="secondary">Get listed on DLife 360</ButtonLink>
            </div>
          </div>
          <div className="hidden lg:block lg:flex-1"><Orbit /></div>
        </div>

      </div>
    </section>
  );
}
