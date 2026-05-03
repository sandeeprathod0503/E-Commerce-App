import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatINR } from "@/lib/products";
import { useEffect } from "react";

export function CartDrawer() {
  const { open, setOpen, items, setQty, remove, subtotal, clear } = useCart();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-500 ease-out ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h3 className="text-xl font-display font-bold">Your Cart</h3>
          <button onClick={() => setOpen(false)} aria-label="Close"><X className="h-5 w-5" /></button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-secondary"><ShoppingBag className="h-8 w-8 text-muted-foreground" /></div>
            <p className="text-muted-foreground">Your cart is feeling light.</p>
            <button onClick={() => setOpen(false)} className="rounded-xl bg-foreground px-6 py-3 text-sm font-medium text-background hover:opacity-90">Continue shopping</button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.map((i) => (
                <div key={i.product.id} className="flex gap-4 border-b border-border py-4">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-secondary">
                    <img src={i.product.image} alt={i.product.name} className="h-full w-full object-contain p-2" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <p className="font-medium">{i.product.name}</p>
                      <button onClick={() => remove(i.product.id)} aria-label="Remove"><Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" /></button>
                    </div>
                    <p className="text-sm text-muted-foreground">{i.product.category}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-border">
                        <button onClick={() => setQty(i.product.id, i.qty - 1)} className="p-2"><Minus className="h-3 w-3" /></button>
                        <span className="w-6 text-center text-sm">{i.qty}</span>
                        <button onClick={() => setQty(i.product.id, i.qty + 1)} className="p-2"><Plus className="h-3 w-3" /></button>
                      </div>
                      <p className="font-semibold">{formatINR(i.product.price * i.qty)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border bg-secondary/50 p-6">
              <div className="mb-4 flex justify-between text-sm text-muted-foreground">
                <span>Subtotal</span><span>{formatINR(subtotal)}</span>
              </div>
              <div className="mb-5 flex justify-between text-lg font-semibold">
                <span>Total</span><span>{formatINR(subtotal)}</span>
              </div>
              <button className="w-full rounded-xl bg-foreground py-4 text-sm font-semibold text-background transition hover:opacity-90 btn-glow">Proceed to Checkout</button>
              <button onClick={clear} className="mt-2 w-full text-xs text-muted-foreground hover:text-foreground">Clear cart</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
