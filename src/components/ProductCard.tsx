import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Eye, GitCompare } from "lucide-react";
import type { Product } from "@/data/catalog";
import { money, discountPct } from "@/lib/format";
import { useCart, useWishlist, useCompare } from "@/stores/shop";
import { RatingStars } from "./RatingStars";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function ProductCard({ product, onQuickView }: { product: Product; onQuickView?: (p: Product) => void }) {
  const add = useCart((s) => s.add);
  const wished = useWishlist((s) => s.has(product.id));
  const toggleWish = useWishlist((s) => s.toggle);
  const compared = useCompare((s) => s.has(product.id));
  const toggleCompare = useCompare((s) => s.toggle);
  const pct = discountPct(product.price, product.mrp);

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-electric/40 hover:shadow-elevated">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Link to="/product/$slug" params={{ slug: product.slug }} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={800}
            height={800}
            className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
          />
        </Link>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {pct > 0 && (
            <Badge className="bg-destructive text-destructive-foreground hover:bg-destructive">-{pct}%</Badge>
          )}
          {product.badge && (
            <Badge className="bg-electric text-electric-foreground hover:bg-electric">{product.badge}</Badge>
          )}
        </div>

        {/* Side actions */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWish(product.id);
              toast.success(wished ? "Removed from wishlist" : "Added to wishlist");
            }}
            className={cn(
              "grid h-9 w-9 place-items-center rounded-full bg-background/90 shadow-card backdrop-blur transition hover:bg-electric hover:text-electric-foreground",
              wished && "bg-destructive text-destructive-foreground",
            )}
            aria-label="Wishlist"
          >
            <Heart size={16} className={wished ? "fill-current" : ""} />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              onQuickView?.(product);
            }}
            className="grid h-9 w-9 place-items-center rounded-full bg-background/90 shadow-card backdrop-blur transition hover:bg-electric hover:text-electric-foreground"
            aria-label="Quick view"
          >
            <Eye size={16} />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleCompare(product.id);
              toast.success(compared ? "Removed from compare" : "Added to compare");
            }}
            className={cn(
              "grid h-9 w-9 place-items-center rounded-full bg-background/90 shadow-card backdrop-blur transition hover:bg-electric hover:text-electric-foreground",
              compared && "bg-electric text-electric-foreground",
            )}
            aria-label="Compare"
          >
            <GitCompare size={16} />
          </button>
        </div>

        {/* Quick add bar */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
          <Button
            size="sm"
            className="w-full bg-navy text-navy-foreground hover:bg-electric"
            onClick={(e) => {
              e.preventDefault();
              add(product);
              toast.success(`${product.name} added to cart`);
            }}
          >
            <ShoppingCart size={14} /> Add to cart
          </Button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{product.brand}</div>
        <Link to="/product/$slug" params={{ slug: product.slug }} className="line-clamp-2 font-display font-semibold text-foreground hover:text-electric">
          {product.name}
        </Link>
        <RatingStars value={product.rating} count={product.reviewCount} />
        <div className="mt-auto flex items-baseline gap-2">
          <span className="font-display text-lg font-bold text-foreground">{money(product.price)}</span>
          {pct > 0 && <span className="text-sm text-muted-foreground line-through">{money(product.mrp)}</span>}
        </div>
      </div>
    </div>
  );
}
