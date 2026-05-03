import { ShoppingBag, CreditCard, PackageCheck } from "lucide-react";
import { formatINR, PRODUCTS } from "@/lib/products";

const STEPS = [
  { icon: ShoppingBag, title: "Browse & Discover", desc: "Curated drops, every week. Find pieces designed to last." },
  { icon: CreditCard, title: "Secure Checkout", desc: "One-tap payments with bank-grade security." },
  { icon: PackageCheck, title: "Doorstep Delivery", desc: "Free express shipping. Concierge support, 24/7." },
];

export function HowItWorks() {
  return (
    <section className="bg-secondary/40 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">How it works</p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Three steps to <span className="text-gradient-gold">delivered</span>.</h2>
          <div className="mt-10 space-y-6">
            {STEPS.map((s, i) => (
              <div key={i} className="group flex gap-5 rounded-2xl border border-transparent p-4 transition hover:border-border hover:bg-card hover:shadow-card">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl gradient-gold text-[var(--ink)] transition group-hover:scale-110">
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold">{i + 1}. {s.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Phone mockup */}
        <div className="relative mx-auto h-[600px] w-[300px]">
          <div className="absolute inset-0 rounded-[3rem] gradient-ink p-3 shadow-glow animate-float-slow">
            <div className="h-full w-full overflow-hidden rounded-[2.5rem] bg-background">
              <div className="flex items-center justify-between border-b border-border px-5 pt-6 pb-3 text-[10px] text-muted-foreground">
                <span>9:41</span>
                <span>Mr.Bara</span>
                <span>●●●</span>
              </div>
              <div className="space-y-3 p-4">
                {PRODUCTS.slice(0, 3).map((p) => (
                  <div key={p.id} className="flex items-center gap-3 rounded-xl bg-secondary p-3">
                    <div className="h-14 w-14 shrink-0 rounded-lg bg-background p-1">
                      <img src={p.image} alt="" className="h-full w-full object-contain" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold">{p.name}</p>
                      <p className="text-[10px] text-muted-foreground">{p.category}</p>
                      <p className="mt-1 text-sm font-bold text-[var(--gold-deep)]">{formatINR(p.price)}</p>
                    </div>
                  </div>
                ))}
                <button className="mt-2 w-full rounded-xl bg-foreground py-3 text-xs font-semibold text-background">Checkout — {formatINR(10197)}</button>
              </div>
            </div>
          </div>
          <div className="absolute -right-8 top-12 h-20 w-20 rounded-2xl gradient-gold shadow-glow animate-float" />
          <div className="absolute -left-6 bottom-20 h-14 w-14 rounded-full bg-card shadow-card animate-float-slow grid place-items-center">
            <PackageCheck className="h-6 w-6 text-[var(--gold-deep)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
