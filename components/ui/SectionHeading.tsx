export function SectionHeading({
  title,
  intro,
  align = "center",
  as: Tag = "h2",
  className = "",
}: {
  title: string;
  intro?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
  className?: string;
}) {
  const alignment = align === "center" ? "text-center mx-auto items-center" : "text-center items-center lg:text-left lg:items-start";
  return (
    <div className={`flex flex-col gap-3 lg:gap-4 ${alignment} ${className}`}>
      <Tag className="t-section">{title}</Tag>
      {intro && <p className="t-lead max-w-[640px] text-muted">{intro}</p>}
    </div>
  );
}
