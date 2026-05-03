import { Instagram, Twitter, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="gradient-ink text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="font-display text-3xl font-bold">Mr.<span className="text-gradient-gold">Bara</span></h3>
            <p className="mt-4 max-w-sm text-sm text-white/60">Premium lifestyle essentials, designed in India and built to outlast.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex max-w-sm overflow-hidden rounded-full border border-white/15 bg-white/5">
              <input type="email" placeholder="Your email" required
                className="flex-1 bg-transparent px-5 py-3 text-sm placeholder:text-white/40 focus:outline-none" />
              <button className="bg-[var(--gold)] px-5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--gold-deep)] hover:text-white transition">Subscribe</button>
            </form>
          </div>
          {[
            { t: "Shop", l: ["Footwear", "Fashion", "Accessories", "Tech"] },
            { t: "Company", l: ["About", "Sustainability", "Press", "Careers"] },
            { t: "Help", l: ["Shipping", "Returns", "Size Guide", "Contact"] },
          ].map((c) => (
            <div key={c.t}>
              <h4 className="text-xs uppercase tracking-[0.2em] text-white/50">{c.t}</h4>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                {c.l.map((i) => <li key={i}><a href="#" className="hover:text-[var(--gold)]">{i}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/50">© {new Date().getFullYear()} Mr.Bara. All rights reserved.</p>
          <div className="flex gap-4 text-white/60">
            {[Instagram, Twitter, Facebook, Youtube].map((I, i) => (
              <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 transition hover:border-[var(--gold)] hover:text-[var(--gold)]"><I className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
