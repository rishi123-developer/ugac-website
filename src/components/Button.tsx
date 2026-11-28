import Link from "next/link";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
}

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-ink shadow-[0_0_0_1px_rgba(213,189,124,0.6),0_10px_40px_-10px_rgba(213,189,124,0.55)] hover:bg-gold-300 hover:shadow-[0_0_0_1px_rgba(230,212,163,0.9),0_14px_50px_-8px_rgba(213,189,124,0.7)]",
  secondary:
    "glass text-white hover:border-gold/50 hover:text-gold-300",
  ghost: "text-slate-300 hover:text-gold-300",
};

export function Button({ href, children, variant = "primary", arrow = true, className, onClick }: ButtonProps) {
  return (
    <Link href={href} onClick={onClick} className={clsx(base, variants[variant], className)}>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}
