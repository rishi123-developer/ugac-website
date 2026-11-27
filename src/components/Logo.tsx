import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — ${siteConfig.expansion}, home`}
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span
        aria-hidden="true"
        className="relative grid h-8 w-8 place-items-center rounded-lg border border-gold/40 bg-gradient-to-br from-gold/20 to-transparent"
      >
        <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_14px_3px_rgba(213,189,124,0.55)] transition-transform duration-500 group-hover:scale-125" />
      </span>
      <span className="font-sans text-[1.05rem] font-semibold tracking-[0.32em] text-white">
        {siteConfig.name}
      </span>
    </Link>
  );
}
