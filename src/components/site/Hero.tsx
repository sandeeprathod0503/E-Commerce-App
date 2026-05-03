import { useEffect, useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import boot from "@/assets/hero-boot.png";
import sneaker from "@/assets/product-sneaker.png";
import headphones from "@/assets/product-headphones.png";
import { formatINR } from "@/lib/products";

const SLIDES = [
  { tag: "The Best Design From Bara", title: "AWESOME SHOES", title2: "IN SHOPE", desc: "Hand-stitched heritage boots crafted from full-grain leather. Designed to outlast trends.", price: 4999, image: boot },
  { tag: "Featherlight Comfort", title: "EVERYDAY", title2: "SNEAKERS", desc: "Cloudwalk soles with breathable mesh and a minimalist silhouette. Step into ease.", price: 3299, image: sneaker },
  { tag: "Sound Without Limits", title: "WIRELESS", title2: "AUDIO PRO", desc: "Cinema-grade drivers, zero noise, 40-hour battery. Tune out the world. Tune into yours.", price: 6999, image: headphones },
];

export function Hero() {
  const [idx, setIdx] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const s = SLIDES[idx];

  return (
    <section className="relative isolate overflow-hidden pt-32 pb-0 lg:pt-40">
      {/* Floating decorative blobs */}
      <div className="pointer-events-none absolute -left-20 top-32 h-72 w-72 rounded-full bg-[var(--gold)]/30 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute right-1/3 top-10 h-40 w-40 rounded-full bg-[var(--gold-deep)]/20 blur-2xl animate-float" />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-2">
        {/* Left: text */}
        <div className="relative z-10">
          <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span className="h-px w-10 bg-foreground/40" /> {s.tag}
          </div>
          <h1 key={s.title} className="font-display text-5xl font-black uppercase leading-[0.95] text-[var(--gold-deep)] sm:text-6xl lg:text-7xl">
            {s.title}<br />{s.title2}
          </h1>
          <p key={s.desc} className="mt-6 max-w-md text-base leading-relaxed text-foreground/70">
            {s.desc}
          </p>
          <div className="mt-3 text-sm text-muted-foreground">From <span className="font-semibold text-foreground">{formatINR(s.price)}</span></div>

          <div className="mt-8 flex items-center gap-6">
            <button className="group relative inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background transition btn-glow">
              Buy Here
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
            <Link to="/shop" className="group flex items-center gap-2 text-sm font-medium">
              View Collection <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Slide indicators */}
          <div className="mt-12 flex items-center gap-3">
            {SLIDES.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)} aria-label={`Slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === idx ? "w-10 bg-foreground" : "w-2 bg-foreground/30"}`} />
            ))}
            <span className="ml-4 text-xs text-muted-foreground">{idx + 1} / {SLIDES.length}</span>
          </div>
        </div>

        {/* Right: product framed */}
        <div className="relative h-[440px] sm:h-[520px] lg:h-[600px]">
          {/* Big circle */}
          <div className="absolute right-0 top-1/2 h-[110%] w-[110%] -translate-y-1/2 rounded-full gradient-ink shadow-glow"
               style={{ transform: `translateY(calc(-50% + ${scrollY * 0.04}px))` }} />
          {/* Decorative spheres */}
          <div className="absolute left-2 top-10 h-16 w-16 rounded-full gradient-gold shadow-soft animate-float" />
          <div className="absolute right-10 bottom-16 h-24 w-24 rounded-full gradient-gold shadow-soft animate-float-slow" />

          {/* Product image with parallax */}
          <img
            key={s.image}
            src={s.image}
            alt={s.title}
            className="relative z-10 mx-auto h-full w-auto object-contain drop-shadow-2xl"
            style={{ transform: `translateY(${scrollY * -0.08}px) rotate(-6deg)` }}
            width={1024} height={1024}
          />
        </div>
      </div>

      {/* Marquee bottom */}
      <div className="mt-16 overflow-hidden border-y border-border bg-[var(--cream)] py-4">
        <div className="flex animate-marquee gap-16 whitespace-nowrap font-display text-xl font-semibold uppercase tracking-widest text-[var(--gold-deep)]">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Free Shipping", "✦", "Made to Last", "✦", "Hand Crafted", "✦", "30-Day Returns", "✦", "Premium Quality", "✦"]
              .map((t, i) => <span key={`${k}-${i}`}>{t}</span>)
          )}
        </div>
      </div>
    </section>
  );
}
