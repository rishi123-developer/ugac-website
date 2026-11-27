import { ArrowDown } from "lucide-react";
import { Button } from "@/components/Button";
import { HeroVisual } from "@/components/HeroVisual";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureCard } from "@/components/FeatureCard";
import { CtaSection } from "@/components/CtaSection";
import { Icon } from "@/components/Icon";
import { principles, solutions } from "@/config/content";
import { siteConfig } from "@/config/site";

const featured = solutions.filter((s) => ["ai-tools", "agentic-ai", "smart-software", "business-automation"].includes(s.id));

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 sm:pt-40">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-glow-blue/10 blur-[130px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-0 h-[32rem] w-[32rem] rounded-full bg-glow-violet/10 blur-[130px]" />

        <div className="container-x relative grid items-center gap-12 pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:pb-32">
          <div>
            <Reveal>
              <p className="eyebrow">{siteConfig.expansion}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-7 font-display text-[3.2rem] leading-[1.02] text-white sm:text-7xl lg:text-[5.6rem]">
                Intelligence for <em className="text-gold-gradient animate-shimmer">What&rsquo;s Next.</em>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-400">
                {siteConfig.name} is building intelligent technology: AI tools, agentic systems and smart software
                designed to help people and organisations work with greater clarity, speed and confidence.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href="#vision">Explore Our Vision</Button>
                <Button href="/solutions/" variant="secondary">
                  Discover Our Solutions
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} y={0}>
            <HeroVisual />
          </Reveal>
        </div>

        <a
          href="#technology"
          aria-label="Scroll to featured technology areas"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-slate-500 transition-colors hover:text-gold lg:block"
        >
          <ArrowDown aria-hidden="true" className="h-5 w-5 animate-float" />
        </a>
      </section>

      <div className="hairline" aria-hidden="true" />

      {/* Featured technology areas */}
      <section id="technology" className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow="Technology areas"
            title={
              <>
                Where we are <em className="text-gold-gradient">focused</em>
              </>
            }
            description="Four areas of intelligent technology that shape our direction. These describe where we are heading, not products that have already launched."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((f, i) => (
              <Reveal as="li" key={f.id} delay={i * 0.08}>
                <FeatureCard feature={f} />
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10">
            <Button href="/solutions/" variant="ghost">
              See all solution areas
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="section-y relative overflow-hidden border-y border-white/[0.06] bg-ink-900/50">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.06] blur-[120px]" />
        <div className="container-x relative">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <SectionHeading
              eyebrow="Our vision"
              title={
                <>
                  Technology that <em className="text-gold-gradient">understands</em>, assists and earns trust.
                </>
              }
            />
            <Reveal delay={0.1} className="space-y-6 text-base leading-relaxed text-slate-400 sm:text-lg">
              <p>
                We believe the next era of software will be intelligent by default: systems that understand context,
                take sensible action and keep people firmly in control.
              </p>
              <p>
                {siteConfig.name} is an ambitious, long-term effort to build that future with care, starting from
                real needs and holding ourselves to a high standard of quality, safety and honesty.
              </p>
              <Button href="/about/" variant="ghost" className="!px-0">
                Read about {siteConfig.name}
              </Button>
            </Reveal>
          </div>

          <ul className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.07} className="bg-ink p-8">
                <Icon name={p.icon} className="h-6 w-6 text-gold" />
                <h3 className="mt-5 font-display text-2xl text-white">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
