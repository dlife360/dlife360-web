"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Lock, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  // The survey is an ad landing page: brand only, no links that pull people away from it.
  if (pathname === "/salary-survey")
    return (
      <header className="bg-white">
        <div className="wrap flex h-(--nav-h) items-center justify-between gap-4">
          <Link href="/" className="flex min-h-11 items-center" aria-label="DLife360 home">
            <Logo />
          </Link>
          <p className="t-small flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-grey px-4 tracking-normal text-muted">
            <Lock className="size-4 shrink-0 text-purple" aria-hidden />
            <span>Anonymous<span className="max-sm:sr-only"> survey, no sign-in</span></span>
          </p>
        </div>
      </header>
    );

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="wrap relative flex h-(--nav-h) items-center justify-between gap-4">
        <span className="w-11 md:hidden" aria-hidden />
        <Link href="/" onClick={close} className="flex min-h-11 items-center" aria-label="DLife360 home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-4 font-medium transition hover:bg-grey ${isActive(l.href) ? "text-purple" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 lg:ml-3">
          <Link
            href="/get-matched"
            onClick={close}
            className="hidden whitespace-nowrap min-h-12 items-center gap-2 rounded-full bg-dark px-6 font-medium text-white transition hover:bg-purple md:inline-flex"
          >
            Get matched <ArrowRight className="size-4" aria-hidden />
          </Link>
          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full h-[calc(100dvh-var(--nav-h))] overflow-y-auto bg-white pb-8 lg:hidden"
        >
          <div className="wrap flex flex-col">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={close}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`flex min-h-14 items-center border-b border-line text-[17px] font-medium ${isActive(l.href) ? "text-purple" : ""}`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/get-matched"
              onClick={close}
              className="mt-6 flex whitespace-nowrap min-h-12 items-center justify-center rounded-full bg-dark px-6 font-medium text-white"
            >
              Get matched
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
