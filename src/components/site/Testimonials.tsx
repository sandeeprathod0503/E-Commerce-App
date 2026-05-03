import { useEffect, useState } from "react";
import { Star } from "lucide-react";

const T = [
  { name: "Aarav Mehta", role: "Designer, Mumbai", quote: "The boots are obscenely well made. They've replaced every other pair I own." },
  { name: "Priya Iyer", role: "Architect, Bengaluru", quote: "Packaging, product, app — every touchpoint feels premium. Very rare in India." },
  { name: "Rohan Kapoor", role: "Founder, Delhi", quote: "I've worn the Aurum watch every day for six months. Compliments daily." },
  { name: "Neha Sharma", role: "Stylist, Pune", quote: "Mr.Bara is the closest thing we have to a homegrown luxury label. Obsessed." },
];

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % T.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="bg-secondary/40 py-24">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">Loved by thousands</p>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">What people <span className="text-gradient-gold">say</span></h2>

        <div className="relative mt-12 min-h-[220px]">
          {T.map((t, i) => (
            <div key={i} className={`absolute inset-0 transition-all duration-700 ${i === idx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
              <div className="mx-auto max-w-2xl rounded-3xl bg-card p-10 shadow-card">
                <div className="flex justify-center gap-1 text-[var(--gold)]">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-6 font-display text-2xl leading-snug text-foreground/90">"{t.quote}"</p>
                <div className="mt-6">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {T.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} aria-label={`Testimonial ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === idx ? "w-8 bg-foreground" : "w-2 bg-foreground/30"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
