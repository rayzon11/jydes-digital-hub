import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useWishlist } from "@/stores/shop";
import { products } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — Jydes Digital" }, { name: "description", content: "Products you saved for later." }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const ids = useWishlist((s) => s.ids);
  const items = products.filter((p) => ids.includes(p.id));
  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="font-display text-3xl font-bold md:text-4xl">My Wishlist</h1>
      <p className="mt-1 text-sm text-muted-foreground">{items.length} item{items.length !== 1 ? "s" : ""} saved</p>
      {items.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-border p-16 text-center">
          <Heart size={36} className="mx-auto text-muted-foreground" />
          <p className="mt-4 font-display text-xl font-bold">Your wishlist is empty</p>
          <p className="mt-1 text-sm text-muted-foreground">Tap the heart on any product to save it here.</p>
          <Button asChild className="mt-6 bg-navy hover:bg-electric"><Link to="/laptops">Browse products</Link></Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
