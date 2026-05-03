import { useEffect, useRef, useState } from "react";
import boot from "@/assets/hero-boot.png";
import { ArrowRight } from "lucide-react";

export function ParallaxShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [y, setY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      setY(rect.top);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={ref} className="relative isolate overflow-hidden gradient-ink py-32 text-white">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[var(--gold)]/20 blur-3xl animate-spin-slow" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[var(--gold-deep)]/30 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <div className="relative h-[420px] sm:h-[520px]">
          <div className="absolute inset-0 rounded-full border border-white/10" style={{ transform: `translateY(${y * -0.05}px)` }} />
          <div className="absolute inset-10 rounded-full bg-gradient-to-br from-white/5 to-transparent" style={{ transform: `translateY(${y * -0.08}px)` }} />
          <img src={boot} alt="Heritage boot" loading="lazy"
            className="relative mx-auto h-full w-auto object-contain"
            style={{ transform: `translateY(${y * -0.12}px) rotate(${y * -0.02}deg)` }} />
          <div className="absolute right-8 top-8 rounded-2xl bg-white/10 p-3 text-xs backdrop-blur animate-float">★ 4.9 / 5</div>
          <div className="absolute left-2 bottom-12 rounded-2xl bg-white/10 p-3 text-xs backdrop-blur animate-float-slow">Made in India</div>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Signature piece</p>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] sm:text-6xl">
            Built<br /><span className="text-gradient-gold">Ridiculously</span><br />Well.
          </h2>
          <p className="mt-6 max-w-md text-white/70">
            Goodyear-welted, full-grain leather, and a sole that's resoleable for life. The Heritage Boot isn't a season — it's a decade.
          </p>
          <button className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-8 py-4 text-sm font-semibold text-[var(--ink)] btn-glow">
            Shop the Icon <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
