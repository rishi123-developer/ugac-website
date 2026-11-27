import { Button } from "./Button";
import { Reveal } from "./Reveal";

interface Props {
  title?: React.ReactNode;
  description?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}

export function CtaSection({
  title = (
    <>
      Let&rsquo;s build what&rsquo;s <em className="text-gold-gradient">next</em>, together.
    </>
  ),
  description = "Whether you are curious about our direction, exploring a collaboration or simply want to say hello, we would be glad to hear from you.",
  primary = { href: "/contact/", label: "Start a conversation" },
  secondary = { href: "/solutions/", label: "Discover our solutions" },
}: Props) {
  return (
    <section className="section-y">
      <div className="container-x">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-16 sm:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-glow-blue/15 blur-[110px]"
            />
            <div className="hairline absolute inset-x-12 top-0" aria-hidden="true" />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl font-display text-4xl leading-[1.08] text-white sm:text-6xl">
                {title}
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                {description}
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href={primary.href}>{primary.label}</Button>
                <Button href={secondary.href} variant="secondary">
                  {secondary.label}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
