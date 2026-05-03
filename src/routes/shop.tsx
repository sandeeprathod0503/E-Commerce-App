import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/shop")({
  component: Shop,
  head: () => ({ meta: [{ title: "Shop — Mr. Bara" }, { name: "description", content: "Browse all premium products." }] }),
});

const CATS = ["All", "Footwear", "Fashion", "Accessories", "Tech"] as const;

function Shop() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [sort, setSort] = useState<"featured" | "low" | "high">("featured");
  const [max, setMax] = useState(10000);

  const filtered = useMemo(() => {
    let r = PRODUCTS.filter((p) =>
      (cat === "All" || p.category === cat) &&
      p.name.toLowerCase().includes(q.toLowerCase()) &&
      p.price <= max
    );
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [q, cat, sort, max]);

  return (
    <>
      <section className="pt-32 pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">All products</p>
          <h1 className="font-display text-5xl font-bold sm:text-6xl">The <span className="text-gradient-gold">Shop</span></h1>

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..."
                className="w-full rounded-full border border-border bg-card py-3 pl-11 pr-4 text-sm focus:border-[var(--gold)] focus:outline-none" />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <select value={sort} onChange={(e) => setSort(e.target.value as "featured" | "low" | "high")}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm focus:outline-none">
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                Max ₹{max.toLocaleString("en-IN")}
                <input type="range" min={1000} max={10000} step={500} value={max} onChange={(e) => setMax(Number(e.target.value))} className="accent-[var(--gold-deep)]" />
              </label>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-sm transition ${cat === c ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">
          {filtered.length === 0 ? (
            <p className="py-20 text-center text-muted-foreground">No products match your filters.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
