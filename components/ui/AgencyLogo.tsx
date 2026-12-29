import { Art } from "@/components/ui/Art";
import { Avatar } from "@/components/ui/Avatar";
import type { Agency } from "@/content/agencies";

// Keep the corners small: the logo runs to the edge of the tile, so large rounded corners would clip it.
const sizes = {
  sm: { box: "size-10 rounded-lg", px: "40px" },
  lg: { box: "size-16 rounded-xl", px: "64px" },
  xl: { box: "size-20 rounded-xl", px: "80px" },
} as const;

/**
 * The agency's logo from Sanity, filling a square (1:1) tile edge to edge with no margin. Any shape of logo is shown whole:
 * wide ones get white space above and below, tall ones at the sides. Never crop here. Shows the initials when there is no logo.
 * Decorative: the name is always beside it.
 */
export function AgencyLogo({ agency, size }: { agency: Pick<Agency, "name" | "logo">; size: keyof typeof sizes }) {
  if (!agency.logo?.src) return <Avatar name={agency.name} size={size} className={size === "lg" ? "!size-16" : ""} />;
  const { box, px } = sizes[size];
  return (
    <span aria-hidden className={`relative shrink-0 overflow-hidden bg-white ${box}`}>
      <Art media={{ ...agency.logo, alt: "" }} fill fit="contain" sizes={px} />
      {/* The outline sits on top of the logo, so it leaves no gap around it. */}
      <span className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-dark/10" />
    </span>
  );
}
