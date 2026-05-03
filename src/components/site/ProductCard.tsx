import { Link } from "@tanstack/react-router";
import { Star, ShoppingBag } from "lucide-react";
import { type Product, formatINR } from "@/lib/products";
import { useCart } from "@/lib/cart";

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-soft">
      <Link to="/product/$id" params={{ id: p.id }} className="relative aspect-square overflow-hidden bg-secondary">
        <img src={p.image} alt={p.name} loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-6 transition-transform duration-700 group-hover:scale-110" />
        {p.oldPrice && (
          <span className="absolute left-3 top-3 rounded-full bg-foreground px-3 py-1 text-[10px] font-bold uppercase text-background">Sale</span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{p.category}</p>
        <h3 className="mt-1 font-display text-lg font-semibold leading-tight">{p.name}</h3>
        <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-[var(--gold)] text-[var(--gold)]" />
          <span className="font-medium text-foreground">{p.rating}</span>
          <span>({p.reviews})</span>
        </div>
        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <p className="font-display text-xl font-bold">{formatINR(p.price)}</p>
            {p.oldPrice && <p className="text-xs text-muted-foreground line-through">{formatINR(p.oldPrice)}</p>}
          </div>
          <button onClick={() => add(p)}
            className="grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-foreground text-background opacity-0 transition-all duration-300 hover:bg-[var(--gold-deep)] group-hover:translate-y-0 group-hover:opacity-100"
            aria-label="Add to cart">
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
