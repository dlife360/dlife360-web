import { Art } from "@/components/ui/Art";
import { Avatar } from "@/components/ui/Avatar";
import type { Agency } from "@/content/agencies";

const sizes = {
  sm: { box: "size-10 rounded-xl p-1", px: "40px" },
  lg: { box: "size-13 rounded-2xl p-1", px: "52px" },
  xl: { box: "size-20 rounded-3xl p-2", px: "80px" },
} as const;

/** The agency's logo from Sanity, uncropped on a white tile, or its initials when there is no logo. Decorative: the name is always beside it. */
export function AgencyLogo({ agency, size }: { agency: Pick<Agency, "name" | "logo">; size: keyof typeof sizes }) {
  if (!agency.logo?.src) return <Avatar name={agency.name} size={size} />;
  const { box, px } = sizes[size];
  return (
    <span aria-hidden className={`flex shrink-0 overflow-hidden border border-line bg-white ${box}`}>
      <span className="relative size-full">
        <Art media={{ ...agency.logo, alt: "" }} fill sizes={px} />
      </span>
    </span>
  );
}
