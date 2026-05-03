import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, User, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";

export function Navbar() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/", label: "Home" },
    { to: "/shop", label: "Shop" },
    { to: "/shop", label: "Footwear" },
    { to: "/shop", label: "Accessories" },
  ] as const;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass border-b border-border/60 py-3" : "bg-transparent py-5"}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <button onClick={() => setMobile(true)} className="flex items-center gap-2 md:hidden text-foreground" aria-label="Open menu">
          <Menu className="h-6 w-6" />
        </button>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((l, i) => (
            <Link key={i} to={l.to} className="nav-link text-foreground/80 hover:text-foreground">{l.label}</Link>
          ))}
        </div>

        <Link to="/" className="absolute left-1/2 -translate-x-1/2 font-display text-2xl font-bold tracking-tight">
          Mr.<span className="text-gradient-gold">Bara</span>
        </Link>

        <div className="flex items-center gap-5">
          <button className="hidden sm:block text-foreground/80 hover:text-foreground" aria-label="Search"><Search className="h-5 w-5" /></button>
          <button className="hidden sm:block text-foreground/80 hover:text-foreground" aria-label="Account"><User className="h-5 w-5" /></button>
          <button onClick={() => setOpen(true)} className="relative text-foreground/80 hover:text-foreground" aria-label="Open cart">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-[var(--gold-deep)] text-[10px] font-bold text-white">{count}</span>
            )}
          </button>
        </div>
      </nav>

      {mobile && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur md:hidden">
          <div className="flex items-center justify-between px-6 py-5">
            <span className="font-display text-2xl font-bold">Mr.<span className="text-gradient-gold">Bara</span></span>
            <button onClick={() => setMobile(false)} aria-label="Close menu"><X className="h-6 w-6" /></button>
          </div>
          <div className="flex flex-col gap-6 px-8 pt-12 text-2xl font-display">
            {links.map((l, i) => (
              <Link key={i} to={l.to} onClick={() => setMobile(false)} className="hover:text-gradient-gold">{l.label}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
