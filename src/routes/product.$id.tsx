import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Star, Minus, Plus, ShoppingBag, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { PRODUCTS, formatINR } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { useCart } from "@/lib/cart";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/product/$id")({
  component: ProductPage,
  loader: ({ params }) => {
    const p = PRODUCTS.find((x) => x.id === params.id);
    if (!p) throw notFound();
    return p;
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <p className="text-muted-foreground">Product not found.</p>
        <Link to="/shop" className="mt-4 inline-block underline">Back to shop</Link>
      </div>
    </div>
  ),
  errorComponent: ({ error }) => <div className="p-20 text-center">{error.message}</div>,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);
  const { add } = useCart();
  const gallery = [p.image, p.image, p.image];
  const related = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4);

  return (
    <>
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-6">
          <nav className="mb-8 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link> / <Link to="/shop" className="hover:text-foreground">Shop</Link> / <span className="text-foreground">{p.name}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-secondary">
                <img src={gallery[active]} alt={p.name} className="absolute inset-0 h-full w-full object-contain p-12" />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {gallery.map((g, i) => (
                  <button key={i} onClick={() => setActive(i)}
                    className={`aspect-square overflow-hidden rounded-xl border-2 bg-secondary transition ${active === i ? "border-foreground" : "border-transparent"}`}>
                    <img src={g} alt="" className="h-full w-full object-contain p-3" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{p.category}</p>
              <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">{p.name}</h1>
              <div className="mt-3 flex items-center gap-2 text-sm">
                <div className="flex text-[var(--gold)]">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <span className="font-medium">{p.rating}</span>
                <span className="text-muted-foreground">({p.reviews} reviews)</span>
              </div>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-display text-4xl font-bold">{formatINR(p.price)}</span>
                {p.oldPrice && <span className="text-lg text-muted-foreground line-through">{formatINR(p.oldPrice)}</span>}
              </div>

              <p className="mt-6 leading-relaxed text-foreground/70">{p.tagline} Crafted with the finest materials and obsessive attention to detail. Every piece is built to be loved for years, not seasons.</p>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex items-center rounded-full border border-border">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3"><Minus className="h-4 w-4" /></button>
                  <span className="w-10 text-center font-semibold">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="p-3"><Plus className="h-4 w-4" /></button>
                </div>
                <button onClick={() => add(p, qty)} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background btn-glow">
                  <ShoppingBag className="h-4 w-4" /> Add to Cart
                </button>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-3 text-center text-xs">
                {[{ I: Truck, t: "Free Shipping" }, { I: RotateCcw, t: "30-Day Returns" }, { I: ShieldCheck, t: "Secure Payment" }].map(({ I, t }) => (
                  <div key={t} className="rounded-2xl border border-border p-4">
                    <I className="mx-auto mb-2 h-5 w-5 text-[var(--gold-deep)]" />
                    <p className="text-muted-foreground">{t}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-10 font-display text-3xl font-bold">You may also <span className="text-gradient-gold">like</span></h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => <ProductCard key={r.id} p={r} />)}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
