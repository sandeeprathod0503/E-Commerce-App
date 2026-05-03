import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function FeaturedProducts() {
  return (
    <section className="bg-secondary/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">Bestsellers</p>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Featured <span className="text-gradient-gold">Picks</span></h2>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PRODUCTS.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}
