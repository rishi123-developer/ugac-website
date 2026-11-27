import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-24">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-6 font-display text-6xl text-white sm:text-8xl">
        Page not <em className="text-gold-gradient">found</em>.
      </h1>
      <p className="mt-6 max-w-lg text-lg text-slate-400">
        The page you are looking for does not exist or may have moved.
      </p>
      <Button href="/" className="mt-10">
        Back to home
      </Button>
    </section>
  );
}
