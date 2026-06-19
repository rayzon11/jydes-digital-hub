import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Truck, ShieldCheck, CreditCard, RotateCcw, Sparkles, Zap, ChevronRight } from "lucide-react";
import { useState } from "react";
import { products, categories, featured, bestSellers, deals, brands } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { FlashCountdown } from "@/components/FlashCountdown";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { RatingStars } from "@/components/RatingStars";
import { money, discountPct } from "@/lib/format";
import { useCart, useRecent } from "@/stores/shop";
import { toast } from "sonner";
import heroDevices from "@/assets/hero-devices.jpg";
import type { Product } from "@/data/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jydes Digital — Premium Electronics, Laptops & Smartphones" },
      { name: "description", content: "Shop premium laptops, smartphones, tablets, gaming gear and accessories with free delivery, 1-year warranty and easy returns." },
      { property: "og:title", content: "Jydes Digital — Powerful Technology. Endless Possibilities." },
      { property: "og:description", content: "Discover premium laptops, smartphones, gaming devices and accessories at unbeatable prices." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [qv, setQv] = useState<Product | null>(null);
  const recentIds = useRecent((s) => s.ids);
  const recentProducts = recentIds.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[];

  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryShowcase />
      <FeaturedProducts onQuickView={setQv} />
      <FlashDeals onQuickView={setQv} />
      <BestSellers onQuickView={setQv} />
      <BrandsStrip />
      {recentProducts.length > 0 && <Rail title="Recently Viewed" products={recentProducts} onQuickView={setQv} />}
      <Rail title="Recommended for You" products={products.slice(8, 16)} onQuickView={setQv} />
      <QuickView product={qv} onClose={() => setQv(null)} />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden gradient-hero text-white">
      <div className="absolute inset-0 opacity-20" aria-hidden>
        <div className="absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-electric blur-[120px]" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-electric/60 blur-[140px]" />
      </div>
      <div className="container-page relative grid items-center gap-10 py-16 md:grid-cols-2 md:py-24 lg:py-32">
        <div className="flex flex-col gap-6 animate-fade-in-up">
          <Badge className="w-fit border border-electric/40 bg-electric/10 text-electric hover:bg-electric/20">
            <Sparkles size={12} className="mr-1" /> New Arrivals · 2026
          </Badge>
          <h1 className="text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Powerful Technology.
            <br />
            <span className="bg-gradient-to-r from-white to-electric bg-clip-text text-transparent">Endless Possibilities.</span>
          </h1>
          <p className="max-w-md text-base text-white/70 md:text-lg">
            Discover premium laptops, smartphones, gaming devices and accessories at unbeatable prices — backed by free delivery and a 1-year warranty.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full bg-electric text-electric-foreground hover:bg-electric/90">
              <Link to="/laptops">Shop Now <ArrowRight size={16} /></Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full border-white/30 bg-white/5 text-white hover:bg-white/10 hover:text-white">
              <Link to="/deals">Explore Deals</Link>
            </Button>
          </div>
          <div className="mt-2 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm">
            <div>
              <div className="font-display text-2xl font-bold text-electric">50K+</div>
              <div className="text-xs text-white/60">Happy customers</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-electric">10K+</div>
              <div className="text-xs text-white/60">Products</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-electric">4.9★</div>
              <div className="text-xs text-white/60">Avg. rating</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 -m-8 rounded-[3rem] bg-electric/20 blur-3xl" aria-hidden />
          <img
            src={heroDevices}
            alt="Premium laptop and smartphone with electric blue rim lighting"
            width={1280}
            height={1024}
            className="relative w-full rounded-3xl object-cover shadow-glow"
          />
          <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-white/10 bg-navy/90 p-4 backdrop-blur md:block">
            <div className="flex items-center gap-2 text-xs text-electric">
              <Zap size={14} className="fill-electric" /> FLASH DEAL
            </div>
            <p className="mt-1 font-display text-lg font-bold">Save up to 30%</p>
            <p className="text-xs text-white/60">on selected laptops</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    { icon: Truck, title: "Free Delivery", desc: "On orders over $99" },
    { icon: ShieldCheck, title: "1-Year Warranty", desc: "On every product" },
    { icon: CreditCard, title: "Secure Payments", desc: "256-bit SSL encryption" },
    { icon: RotateCcw, title: "Easy Returns", desc: "30-day money back" },
  ];
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="container-page grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border md:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-3 bg-background p-5">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-electric/10 text-electric">
              <it.icon size={20} />
            </div>
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold">{it.title}</p>
              <p className="text-xs text-muted-foreground">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CategoryShowcase() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-page">
        <SectionHeader eyebrow="Browse" title="Shop by Category" linkTo="/brands" linkLabel="View all" />
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to={"/" + c.slug as never}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-electric/40 hover:shadow-elevated"
            >
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={c.image}
                  alt={c.label}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/95 to-transparent p-4">
                <p className="font-display text-sm font-semibold md:text-base">{c.label}</p>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{c.description}</p>
                <div className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-electric opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Shop now <ChevronRight size={12} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts({ onQuickView }: { onQuickView: (p: Product) => void }) {
  const f = featured();
  const laptops = f.filter((p) => p.category === "laptops");
  const phones = f.filter((p) => p.category === "smartphones");
  return (
    <section className="py-16 md:py-20">
      <div className="container-page">
        <SectionHeader eyebrow="Hand-picked" title="Featured Products" linkTo="/laptops" linkLabel="See more" />
        <Tabs defaultValue="laptops" className="mt-8">
          <TabsList className="bg-muted">
            <TabsTrigger value="laptops">Laptops</TabsTrigger>
            <TabsTrigger value="phones">Smartphones</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
          </TabsList>
          <TabsContent value="laptops" className="mt-6">
            <ProductGrid items={laptops} onQuickView={onQuickView} />
          </TabsContent>
          <TabsContent value="phones" className="mt-6">
            <ProductGrid items={phones} onQuickView={onQuickView} />
          </TabsContent>
          <TabsContent value="all" className="mt-6">
            <ProductGrid items={f} onQuickView={onQuickView} />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function ProductGrid({ items, onQuickView }: { items: Product[]; onQuickView: (p: Product) => void }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {items.map((p) => <ProductCard key={p.id} product={p} onQuickView={onQuickView} />)}
    </div>
  );
}

function FlashDeals({ onQuickView }: { onQuickView: (p: Product) => void }) {
  const d = deals();
  if (!d.length) return null;
  return (
    <section className="py-12">
      <div className="container-page">
        <div className="overflow-hidden rounded-3xl gradient-hero p-8 text-white md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <Badge className="border border-electric/40 bg-electric/10 text-electric hover:bg-electric/20">
                <Zap size={12} className="mr-1 fill-electric" /> Flash Deals
              </Badge>
              <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">Limited-time savings</h2>
              <p className="mt-1 text-sm text-white/70">Don't miss out — these deals end soon.</p>
            </div>
            {d[0]?.dealEndsAt && (
              <div>
                <p className="text-xs uppercase tracking-wider text-white/60">Ends in</p>
                <FlashCountdown endsAt={d[0].dealEndsAt} className="mt-2" />
              </div>
            )}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {d.slice(0, 4).map((p) => (
              <div key={p.id} className="rounded-2xl bg-background">
                <ProductCard product={p} onQuickView={onQuickView} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BestSellers({ onQuickView }: { onQuickView: (p: Product) => void }) {
  return <Rail title="Best Sellers" eyebrow="Trending now" products={bestSellers()} onQuickView={onQuickView} />;
}

function Rail({ title, eyebrow, products: items, onQuickView }: { title: string; eyebrow?: string; products: Product[]; onQuickView: (p: Product) => void }) {
  if (!items.length) return null;
  return (
    <section className="py-12">
      <div className="container-page">
        <SectionHeader eyebrow={eyebrow ?? "Recommended"} title={title} />
        <div className="mt-8 flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {items.map((p) => (
            <div key={p.id} className="w-[260px] shrink-0 md:w-[280px]">
              <ProductCard product={p} onQuickView={onQuickView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandsStrip() {
  return (
    <section className="border-y border-border bg-muted/40 py-12">
      <div className="container-page">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Trusted brands · Authorized retailer
        </p>
        <div className="mt-6 grid grid-cols-3 gap-6 md:grid-cols-5 lg:grid-cols-10">
          {brands.slice(0, 10).map((b) => (
            <div key={b} className="grid place-items-center text-center">
              <span className="font-display text-lg font-bold tracking-tight text-muted-foreground transition hover:text-foreground md:text-xl">
                {b}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, linkTo, linkLabel }: { eyebrow?: string; title: string; linkTo?: string; linkLabel?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric">{eyebrow}</p>}
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight md:text-4xl">{title}</h2>
      </div>
      {linkTo && (
        <Link to={linkTo as never} className="inline-flex items-center gap-1 text-sm font-medium text-electric hover:underline">
          {linkLabel} <ArrowRight size={14} />
        </Link>
      )}
    </div>
  );
}

function QuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const add = useCart((s) => s.add);
  if (!product) return null;
  const pct = discountPct(product.price, product.mrp);
  return (
    <Dialog open={!!product} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-3xl gap-0 overflow-hidden p-0">
        <div className="grid md:grid-cols-2">
          <div className="aspect-square bg-muted">
            <img src={product.image} alt={product.name} className="h-full w-full object-contain p-6" />
          </div>
          <div className="flex flex-col gap-3 p-6">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{product.brand}</div>
            <h3 className="font-display text-2xl font-bold">{product.name}</h3>
            <RatingStars value={product.rating} count={product.reviewCount} showValue />
            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-electric">{money(product.price)}</span>
              {pct > 0 && <span className="text-muted-foreground line-through">{money(product.mrp)}</span>}
              {pct > 0 && <Badge className="bg-destructive">-{pct}%</Badge>}
            </div>
            <p className="text-sm text-muted-foreground">{product.description}</p>
            <ul className="space-y-1.5 text-sm">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-electric" /> {h}</li>
              ))}
            </ul>
            <div className="mt-auto flex gap-2 pt-4">
              <Button
                className="flex-1 bg-navy text-navy-foreground hover:bg-electric"
                onClick={() => { add(product); toast.success("Added to cart"); onClose(); }}
              >
                Add to Cart
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <Link to="/product/$slug" params={{ slug: product.slug }}>View details</Link>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
