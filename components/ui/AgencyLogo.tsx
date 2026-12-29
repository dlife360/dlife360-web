import { Art } from "@/components/ui/Art";
import { Avatar } from "@/components/ui/Avatar";
import type { Agency } from "@/content/agencies";

// The padding must stay above 0.3 × the corner radius, or the rounded corners clip square logos.
const sizes = {
  sm: { box: "size-10 rounded-xl p-1", px: "40px" },
  lg: { box: "size-16 rounded-2xl p-1.5", px: "64px" },
  xl: { box: "size-20 rounded-3xl p-2", px: "80px" },
} as const;

/**
 * The agency's logo from Sanity on a square (1:1) white tile. Any shape of logo is shown whole: wide ones get white space
 * above and below, tall ones at the sides. Never crop here. Shows the initials when there is no logo.
 * Decorative: the name is always beside it.
 */
export function AgencyLogo({ agency, size }: { agency: Pick<Agency, "name" | "logo">; size: keyof typeof sizes }) {
  if (!agency.logo?.src) return <Avatar name={agency.name} size={size} className={size === "lg" ? "!size-16" : ""} />;
  const { box, px } = sizes[size];
  return (
    <span aria-hidden className={`flex shrink-0 overflow-hidden border border-line bg-white ${box}`}>
      <span className="relative size-full">
        <Art media={{ ...agency.logo, alt: "" }} fill fit="contain" sizes={px} />
      </span>
    </span>
  );
}
