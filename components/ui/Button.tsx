import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";

export const buttonStyles = {
  primary: "bg-dark text-white hover:bg-purple",
  blue: "bg-blue text-white hover:scale-[1.03]",
  secondary: "bg-grey text-dark hover:bg-dark/10 md:bg-transparent md:hover:bg-grey",
  outline: "border border-line bg-white text-dark hover:border-dark",
} as const;

export const buttonBase =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-center text-[clamp(14px,4vw,16px)] font-medium leading-6 md:px-6 transition md:w-auto disabled:cursor-not-allowed disabled:opacity-60";

type Props = ComponentProps<typeof Link> & { variant?: keyof typeof buttonStyles; arrow?: boolean };

export function ButtonLink({ variant = "primary", arrow, className = "", children, ...rest }: Props) {
  return (
    <Link className={`${buttonBase} ${buttonStyles[variant]} ${className}`} {...rest}>
      {children}
      {arrow && <ArrowRight className="size-4 shrink-0" aria-hidden />}
    </Link>
  );
}
