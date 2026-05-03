import { Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react";

const F = [
  { icon: Truck, title: "Fast Delivery", desc: "Express shipping across India in 2-4 days." },
  { icon: ShieldCheck, title: "Secure Payments", desc: "256-bit encrypted, PCI-compliant checkout." },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day no-questions-asked returns." },
  { icon: Headphones, title: "24/7 Support", desc: "Real humans, ready when you need us." },
];

export function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {F.map((f) => (
          <div key={f.title} className="group rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-soft">
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-secondary text-[var(--gold-deep)] transition group-hover:scale-110 group-hover:bg-[var(--gold)] group-hover:text-[var(--ink)]">
              <f.icon className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
