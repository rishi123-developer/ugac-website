import clsx from "clsx";
import type { Feature } from "@/config/content";
import { Icon } from "./Icon";

interface Props {
  feature: Feature;
  body?: "summary" | "detail";
  className?: string;
}

export function FeatureCard({ feature, body = "summary", className }: Props) {
  const text = body === "detail" ? feature.detail : feature.summary || feature.detail;
  return (
    <article
      className={clsx(
        "glass group relative h-full overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/30",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold/0 blur-3xl transition-colors duration-700 group-hover:bg-gold/15"
      />
      <span className="relative grid h-12 w-12 place-items-center rounded-2xl border border-gold/25 bg-gold/[0.06] text-gold">
        <Icon name={feature.icon} className="h-6 w-6" />
      </span>
      <h3 className="relative mt-6 font-display text-2xl text-white">{feature.title}</h3>
      <p className="relative mt-3 text-[0.95rem] leading-relaxed text-slate-400">{text}</p>
    </article>
  );
}
