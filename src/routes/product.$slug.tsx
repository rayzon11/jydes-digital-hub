import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ShoppingCart, Heart, GitCompare, Truck, ShieldCheck, RotateCcw, Check,
  Minus, Plus, ChevronRight, Share2, Zap,
} from "lucide-react";
import { findProduct, products, type Product } from "@/data/catalog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { RatingStars } from "@/components/RatingStars";
import { ProductCard } from "@/components/ProductCard";
import { money, discountPct } from "@/lib/format";
import { useCart, useWishlist, useCompare, useRecent } from "@/stores/shop";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = findProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData?.product
      ? [
          { title: `${loaderData.product.name} — Jydes Digital` },
          { name: "description", content: loaderData.product.shortDescription },
          { property: "og:title", content: loaderData.product.name },
          { property: "og:description", content: loaderData.product.shortDescription },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [{ title: "Product — Jydes Digital" }],
  }),
  notFoundComponent: () => (
    <div className="container-page py-24 text-center">
      <p className="font-display text-2xl">Product not found</p>
      <Link to="/" className="mt-4 inline-block text-electric">← Back to home</Link>
    </div>
  ),
  errorComponent: () => <div className="container-page py-24 text-center">Failed to load product.</div>,
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(product.variants?.find((v) => v.type === "color")?.values[0]);
  const [storage, setStorage] = useState(product.variants?.find((v) => v.type === "storage")?.values[0]);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);

  const add = useCart((s) => s.add);
  const wished = useWishlist((s) => s.has(product.id));
  const toggleWish = useWishlist((s) => s.toggle);
  const compared = useCompare((s) => s.has(product.id));
  const toggleCompare = useCompare((s) => s.toggle);
  const pushRecent = useRecent((s) => s.push);

  useEffect(() => { pushRecent(product.id); }, [product.id, pushRecent]);

  const pct = discountPct(product.price, product.mrp);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <>
      <div className="container-page py-6 md:py-10">
        <nav className="mb-6 flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-electric">Home</Link>
          <ChevronRight size={12} />
          <Link to={"/" + product.category as never} className="capitalize hover:text-electric">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* Gallery */}
          <div className="flex flex-col-reverse gap-4 md:flex-row">
            <div className="flex gap-3 overflow-x-auto md:flex-col">
              {product.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={cn(
                    "h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-muted transition",
                    activeImg === i ? "border-electric" : "border-border hover:border-electric/40",
                  )}
                >
                  <img src={img} alt="" className="h-full w-full object-contain p-2" />
                </button>
              ))}
            </div>
            <div
              className="relative aspect-square flex-1 overflow-hidden rounded-2xl border border-border bg-muted"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
              }}
              onMouseLeave={() => setZoom(null)}
            >
              <img
                src={product.gallery[activeImg]}
                alt={product.name}
                className="h-full w-full object-contain p-8 transition-transform duration-200"
                style={zoom ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
              />
              {pct > 0 && (
                <Badge className="absolute left-4 top-4 bg-destructive">-{pct}% OFF</Badge>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-electric">
                {product.brand} · {product.category}
              </div>
              <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">{product.name}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <RatingStars value={product.rating} count={product.reviewCount} showValue />
                <span className="text-xs text-muted-foreground">· {product.stock > 10 ? "In stock" : `Only ${product.stock} left`}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-muted/40 p-5">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl font-bold text-electric">{money(product.price)}</span>
                {pct > 0 && <span className="text-lg text-muted-foreground line-through">{money(product.mrp)}</span>}
                {pct > 0 && (
                  <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
                    You save {money(product.mrp - product.price)}
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Inclusive of all taxes · 4 payments of {money(product.price / 4)}</p>
            </div>

            <p className="text-sm text-muted-foreground">{product.description}</p>

            <ul className="grid gap-2 text-sm sm:grid-cols-2">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <Check size={14} className="text-electric" /> {h}
                </li>
              ))}
            </ul>

            {product.variants?.map((v) => (
              <div key={v.label}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{v.label}</p>
                <div className="flex flex-wrap gap-2">
                  {v.values.map((val) => {
                    const active = v.type === "color" ? color === val : storage === val;
                    return (
                      <button
                        key={val}
                        onClick={() => (v.type === "color" ? setColor(val) : setStorage(val))}
                        className={cn(
                          "rounded-full border px-4 py-1.5 text-sm font-medium transition",
                          active ? "border-electric bg-electric/10 text-electric" : "border-border hover:border-electric/40",
                        )}
                      >
                        {val}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-12 items-center overflow-hidden rounded-full border border-border">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-full w-12 place-items-center hover:bg-muted"><Minus size={14} /></button>
                <span className="grid h-full w-12 place-items-center font-display font-semibold">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="grid h-full w-12 place-items-center hover:bg-muted"><Plus size={14} /></button>
              </div>
              <Button
                size="lg"
                className="h-12 flex-1 bg-navy text-navy-foreground hover:bg-electric"
                onClick={() => { add(product, qty); toast.success(`${qty} × ${product.name} added`); }}
              >
                <ShoppingCart size={16} /> Add to Cart
              </Button>
              <Button asChild size="lg" className="h-12 flex-1 bg-electric text-electric-foreground hover:bg-electric/90">
                <Link to="/checkout"><Zap size={16} /> Buy Now</Link>
              </Button>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => { toggleWish(product.id); toast.success(wished ? "Removed" : "Wishlisted"); }}>
                <Heart size={14} className={wished ? "fill-destructive text-destructive" : ""} /> Wishlist
              </Button>
              <Button variant="outline" size="sm" onClick={() => { toggleCompare(product.id); toast.success(compared ? "Removed from compare" : "Added to compare"); }}>
                <GitCompare size={14} /> Compare
              </Button>
              <Button variant="outline" size="sm"><Share2 size={14} /> Share</Button>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-border p-3 text-center text-xs">
              <div className="flex flex-col items-center gap-1"><Truck size={18} className="text-electric" /> Free Delivery</div>
              <div className="flex flex-col items-center gap-1"><ShieldCheck size={18} className="text-electric" /> 1-Yr Warranty</div>
              <div className="flex flex-col items-center gap-1"><RotateCcw size={18} className="text-electric" /> 30-Day Returns</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({product.reviewCount})</TabsTrigger>
              <TabsTrigger value="shipping">Shipping</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              <p>{product.description}</p>
              <p className="mt-4">
                Engineered for performance and built to last, the {product.name} represents {product.brand}'s latest commitment to premium craftsmanship.
                Every component has been carefully selected to deliver an experience that exceeds expectations.
              </p>
            </TabsContent>
            <TabsContent value="specs" className="mt-6">
              <div className="overflow-hidden rounded-xl border border-border">
                <table className="w-full text-sm">
                  <tbody>
                    {(Object.entries(product.specs) as [string, string][]).map(([k, v], i) => (
                      <tr key={k} className={i % 2 ? "bg-muted/40" : ""}>
                        <td className="w-1/3 px-4 py-3 font-medium text-muted-foreground">{k}</td>
                        <td className="px-4 py-3">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="mt-6 grid gap-8 md:grid-cols-[280px_1fr]">
              <div className="rounded-2xl border border-border p-6 text-center">
                <p className="font-display text-5xl font-bold">{product.rating.toFixed(1)}</p>
                <RatingStars value={product.rating} size={18} />
                <p className="mt-1 text-xs text-muted-foreground">Based on {product.reviewCount} reviews</p>
                <div className="mt-4 space-y-2 text-left">
                  {[5, 4, 3, 2, 1].map((n) => (
                    <div key={n} className="flex items-center gap-2 text-xs">
                      <span className="w-6">{n}★</span>
                      <Progress value={n === 5 ? 78 : n === 4 ? 15 : n === 3 ? 5 : 1} className="h-1.5" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { n: "Sarah M.", r: 5, t: "Absolutely worth the investment", b: "Stunning build quality and performance. Setup was a breeze and battery life is outstanding." },
                  { n: "James K.", r: 5, t: "Best in class", b: "I've tried several alternatives and this one wins on every metric. Highly recommended." },
                  { n: "Priya R.", r: 4, t: "Great product, fast shipping", b: "Arrived next day, packaging was premium. Knocked one star only for the price tag." },
                ].map((rv) => (
                  <div key={rv.n} className="rounded-xl border border-border p-5">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{rv.n}</p>
                      <RatingStars value={rv.r} />
                    </div>
                    <p className="mt-2 font-display font-semibold">{rv.t}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{rv.b}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="shipping" className="mt-6 max-w-2xl space-y-3 text-sm text-muted-foreground">
              <p><strong className="text-foreground">Free standard shipping</strong> on orders over $99 (2-5 business days).</p>
              <p><strong className="text-foreground">Express shipping</strong> from $14.99 (1-2 business days).</p>
              <p><strong className="text-foreground">30-day returns</strong> — free, no questions asked.</p>
              <p><strong className="text-foreground">International shipping</strong> available to 50+ countries.</p>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related */}
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold">You may also like</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </>
  );
}
