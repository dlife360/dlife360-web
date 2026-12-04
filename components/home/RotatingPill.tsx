const words = ["Verified", "Best", "Trusted"];

export function RotatingPill() {
  return (
    <>
      <span className="sr-only">verified </span>
      {/* All words share one grid cell, so the pill is always as wide as the longest word. */}
      <span aria-hidden className="pill-tone inline-grid overflow-hidden rounded-full border-[1.5px] border-purple-25 bg-purple-10 px-3 text-center text-purple md:px-4 lg:px-5 lg:py-1">
        {words.map((w, i) => (
          <span key={w} className={`roll col-start-1 row-start-1 ${i ? "opacity-0" : ""}`} style={{ animationDelay: `${i ? (i - 3) * 2 : 0}s` }}>
            {w}
          </span>
        ))}
      </span>
    </>
  );
}
