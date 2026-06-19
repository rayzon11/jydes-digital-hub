import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X, ShoppingBag, ArrowRight, Tag } from "lucide-react";
import { useCart } from "@/stores/shop";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { money } from "@/lib/format";
import { useState } from "react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Shopping Cart — Jydes Digital" }, { name: "description", content: "Review your cart and proceed to secure checkout." }] }),
  component: CartPage,
});

function CartPage() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const subtotal = useCart((s) => s.subtotal());
  const [promo, setPromo] = useState("");
  const shipping = subtotal > 99 || subtotal === 0 ? 0 : 14.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (!items.length) {
    return (
      <div className="container-page py-24 text-center">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-muted">
          <ShoppingBag size={36} className="text-muted-foreground" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">Looks like you haven't added anything yet.</p>
        <Button asChild className="mt-6 bg-navy hover:bg-electric"><Link to="/laptops">Start shopping</Link></Button>
      </div>
    );
  }

  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Shopping Cart</h1>
      <p className="mt-1 text-sm text-muted-foreground">{items.length} item{items.length > 1 ? "s" : ""} in your cart</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-3">
          {items.map(({ product, qty }) => (
            <div key={product.id} className="grid grid-cols-[100px_1fr_auto] gap-4 rounded-2xl border border-border bg-card p-4">
              <Link to="/product/$slug" params={{ slug: product.slug }} className="aspect-square overflow-hidden rounded-xl bg-muted">
                <img src={product.image} alt={product.name} className="h-full w-full object-contain p-2" />
              </Link>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{product.brand}</p>
                <Link to="/product/$slug" params={{ slug: product.slug }} className="font-display font-semibold hover:text-electric">{product.name}</Link>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-1">{product.shortDescription}</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex h-9 items-center overflow-hidden rounded-full border border-border">
                    <button onClick={() => setQty(product.id, qty - 1)} className="grid h-full w-9 place-items-center hover:bg-muted"><Minus size={12} /></button>
                    <span className="w-9 text-center text-sm font-semibold">{qty}</span>
                    <button onClick={() => setQty(product.id, qty + 1)} className="grid h-full w-9 place-items-center hover:bg-muted"><Plus size={12} /></button>
                  </div>
                  <button onClick={() => remove(product.id)} className="text-xs text-muted-foreground hover:text-destructive">Remove</button>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button onClick={() => remove(product.id)} className="text-muted-foreground hover:text-destructive"><X size={16} /></button>
                <p className="font-display text-lg font-bold">{money(product.price * qty)}</p>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit space-y-4 rounded-2xl border border-border bg-card p-6">
          <p className="font-display text-lg font-bold">Order Summary</p>
          <div className="flex gap-2">
            <Input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo code" />
            <Button variant="outline"><Tag size={14} /> Apply</Button>
          </div>
          <div className="space-y-2 border-t border-border pt-4 text-sm">
            <Row label="Subtotal" value={money(subtotal)} />
            <Row label="Shipping" value={shipping === 0 ? "Free" : money(shipping)} />
            <Row label="Estimated tax" value={money(tax)} />
            <div className="flex justify-between border-t border-border pt-3 font-display text-lg font-bold">
              <span>Total</span><span className="text-electric">{money(total)}</span>
            </div>
          </div>
          <Button asChild size="lg" className="w-full bg-navy hover:bg-electric">
            <Link to="/checkout">Proceed to Checkout <ArrowRight size={16} /></Link>
          </Button>
          <p className="text-center text-xs text-muted-foreground">Secure checkout · 256-bit SSL</p>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-muted-foreground"><span>{label}</span><span className="text-foreground">{value}</span></div>;
}
