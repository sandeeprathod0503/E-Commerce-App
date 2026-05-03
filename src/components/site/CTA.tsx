import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="px-6 py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl gradient-gold p-12 text-center shadow-glow sm:p-20">
        <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, white, transparent 40%)" }} />
        <div className="relative">
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] text-[var(--ink)] sm:text-6xl">
            Ready when<br />you are.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[var(--ink)]/80">
            Join 50,000+ customers shopping the new standard in premium lifestyle.
          </p>
          <button className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-10 py-5 text-sm font-semibold text-white animate-pulse-ring">
            Start Shopping <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
