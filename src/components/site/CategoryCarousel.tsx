import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function CategoryCarousel() {
  const items = [...PRODUCTS, ...PRODUCTS.slice(0, 2)];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">Trending now</p>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Just <span className="text-gradient-gold">Dropped</span></h2>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">← drag to scroll →</p>
        </div>
      </div>
      <div className="scroll-snap-x flex gap-6 overflow-x-auto px-6 pb-4 sm:px-[calc((100vw-80rem)/2+1.5rem)]">
        {items.map((p, i) => (
          <div key={`${p.id}-${i}`} className="snap-card w-[280px] shrink-0 sm:w-[320px]">
            <ProductCard p={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
