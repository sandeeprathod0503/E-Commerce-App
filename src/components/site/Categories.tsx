import fashion from "@/assets/cat-fashion.jpg";
import footwear from "@/assets/cat-footwear.jpg";
import tech from "@/assets/cat-tech.jpg";
import accessories from "@/assets/cat-accessories.jpg";
import { Link } from "@tanstack/react-router";

const CATS = [
  { name: "Footwear", count: 24, image: footwear, span: "lg:col-span-2 lg:row-span-2" },
  { name: "Fashion", count: 38, image: fashion, span: "" },
  { name: "Accessories", count: 19, image: accessories, span: "" },
  { name: "Tech", count: 12, image: tech, span: "lg:col-span-2" },
];

export function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12 flex items-end justify-between">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">Shop by category</p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Curated <span className="text-gradient-gold">Collections</span></h2>
        </div>
        <Link to="/shop" className="hidden text-sm font-medium nav-link sm:block">View all →</Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:auto-rows-[220px] lg:grid-cols-4">
        {CATS.map((c) => (
          <Link key={c.name} to="/shop"
            className={`group relative overflow-hidden rounded-2xl shadow-card ${c.span}`}>
            <img src={c.image} alt={c.name} loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-500 group-hover:from-black/85" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <p className="text-xs uppercase tracking-widest opacity-80">{c.count} products</p>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">{c.name}</h3>
              <span className="mt-2 inline-block text-sm opacity-0 transition-all duration-500 group-hover:opacity-100">Explore →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
