import { createFileRoute } from "@tanstack/react-router";
import { Search, Bell, Home, Grid3x3, ShoppingBag, Heart, User, ChevronRight, Star, Plus, Minus, ArrowLeft, MapPin, CreditCard, Check } from "lucide-react";
import { PhoneFrame } from "@/components/PhoneFrame";
import { products, categories } from "@/data/catalog";
import { money } from "@/lib/format";
import heroDevices from "@/assets/hero-devices.jpg";

export const Route = createFileRoute("/mobile-app")({
  head: () => ({
    meta: [
      { title: "Mobile App — Jydes Digital" },
      { name: "description", content: "Shop on the go with the Jydes Digital mobile app. Available on iOS & Android." },
      { property: "og:title", content: "Jydes Digital Mobile App" },
      { property: "og:description", content: "Premium mobile shopping experience with AI search, wishlist and one-tap checkout." },
    ],
  }),
  component: MobileAppPage,
});

function MobileAppPage() {
  return (
    <>
      <section className="gradient-hero py-16 text-white md:py-24">
        <div className="container-page text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric">Mobile App</p>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-6xl">Tech, in your pocket.</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/70">A premium iOS-grade experience designed for one-handed use. Browse, compare and buy in seconds.</p>
          <div className="mt-6 flex justify-center gap-3">
            <a href="#" className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-navy">📱 Download for iOS</a>
            <a href="#" className="rounded-2xl border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white">🤖 Get on Android</a>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-16 md:py-24">
        <div className="container-page">
          <div className="flex gap-8 overflow-x-auto pb-8 no-scrollbar md:grid md:grid-cols-3 md:overflow-visible lg:grid-cols-4">
            <PhoneFrame label="Home"><HomeScreen /></PhoneFrame>
            <PhoneFrame label="Categories"><CategoriesScreen /></PhoneFrame>
            <PhoneFrame label="Listing"><ListingScreen /></PhoneFrame>
            <PhoneFrame label="Product"><ProductScreen /></PhoneFrame>
            <PhoneFrame label="Cart"><CartScreen /></PhoneFrame>
            <PhoneFrame label="Checkout"><CheckoutScreen /></PhoneFrame>
            <PhoneFrame label="Account"><AccountScreen /></PhoneFrame>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- Screens ---------- */

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-4 text-[10px] font-semibold text-foreground">
      <span>9:41</span>
      <span>●●●● 5G ▮</span>
    </div>
  );
}
function TabBar({ active = "home" }: { active?: string }) {
  const items = [
    { k: "home", icon: Home, l: "Home" },
    { k: "cat", icon: Grid3x3, l: "Browse" },
    { k: "cart", icon: ShoppingBag, l: "Cart" },
    { k: "wish", icon: Heart, l: "Saved" },
    { k: "me", icon: User, l: "Me" },
  ];
  return (
    <div className="sticky bottom-0 mt-auto grid grid-cols-5 gap-1 border-t border-border bg-background/95 px-2 pb-4 pt-2 backdrop-blur">
      {items.map((it) => (
        <button key={it.k} className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] ${active === it.k ? "text-electric" : "text-muted-foreground"}`}>
          <it.icon size={18} />
          {it.l}
        </button>
      ))}
    </div>
  );
}

function HomeScreen() {
  const featured = products.slice(0, 4);
  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="px-4 pb-2 pt-3">
        <p className="text-xs text-muted-foreground">Good morning</p>
        <div className="mt-1 flex items-center justify-between">
          <p className="font-display text-lg font-bold">Alex 👋</p>
          <div className="flex items-center gap-2">
            <button className="grid h-9 w-9 place-items-center rounded-full bg-muted"><Bell size={14} /></button>
            <div className="grid h-9 w-9 place-items-center rounded-full gradient-accent text-xs font-bold text-white">A</div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-full bg-muted px-3 py-2.5 text-xs text-muted-foreground">
          <Search size={14} /> Search 10,000+ products
        </div>
      </div>
      <div className="px-4">
        <div className="relative overflow-hidden rounded-2xl gradient-hero p-4 text-white">
          <p className="text-[10px] font-bold uppercase tracking-wider text-electric">Flash Deal</p>
          <p className="mt-1 font-display text-lg font-bold leading-tight">Save up to 30% on laptops</p>
          <button className="mt-2 rounded-full bg-electric px-3 py-1 text-[10px] font-semibold">Shop Now</button>
          <img src={heroDevices} alt="" className="absolute -right-4 -top-2 h-24 w-32 object-contain opacity-70" />
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between px-4">
        <p className="font-display text-sm font-bold">Categories</p>
        <span className="text-[10px] text-electric">See all</span>
      </div>
      <div className="grid grid-cols-4 gap-3 px-4 pt-2">
        {categories.slice(0, 8).map((c) => (
          <div key={c.slug} className="flex flex-col items-center gap-1">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-muted">
              <img src={c.image} alt="" className="h-full w-full object-contain p-1.5" />
            </div>
            <p className="text-[9px] text-foreground">{c.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between px-4">
        <p className="font-display text-sm font-bold">Featured</p>
        <span className="text-[10px] text-electric">More</span>
      </div>
      <div className="grid grid-cols-2 gap-2 p-4 pt-2">
        {featured.map((p) => (
          <div key={p.id} className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="aspect-square bg-muted"><img src={p.image} alt="" className="h-full w-full object-contain p-2" /></div>
            <div className="p-2">
              <p className="line-clamp-1 text-[10px] font-semibold">{p.name}</p>
              <p className="text-[11px] font-bold text-electric">{money(p.price)}</p>
            </div>
          </div>
        ))}
      </div>
      <TabBar active="home" />
    </div>
  );
}

function CategoriesScreen() {
  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="px-4 pb-3 pt-3">
        <p className="font-display text-xl font-bold">Categories</p>
        <div className="mt-2 flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-xs text-muted-foreground">
          <Search size={14} /> Search categories
        </div>
      </div>
      <div className="space-y-2 px-4">
        {categories.map((c) => (
          <div key={c.slug} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-muted">
              <img src={c.image} alt="" className="h-full w-full object-contain p-1.5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display text-sm font-semibold">{c.label}</p>
              <p className="line-clamp-1 text-[10px] text-muted-foreground">{c.description}</p>
            </div>
            <ChevronRight size={16} className="text-muted-foreground" />
          </div>
        ))}
      </div>
      <TabBar active="cat" />
    </div>
  );
}

function ListingScreen() {
  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="flex items-center gap-2 px-4 pb-2 pt-3">
        <button><ArrowLeft size={16} /></button>
        <p className="font-display font-bold">Laptops</p>
        <span className="ml-auto text-[10px] text-muted-foreground">{products.filter(p => p.category === "laptops").length} items</span>
      </div>
      <div className="flex gap-2 overflow-x-auto px-4 pb-2 no-scrollbar">
        {["All", "Apple", "Dell", "HP", "Lenovo"].map((b, i) => (
          <button key={b} className={`shrink-0 rounded-full px-3 py-1 text-[10px] ${i === 0 ? "bg-navy text-navy-foreground" : "bg-muted text-foreground"}`}>{b}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 px-4">
        {products.filter(p => p.category === "laptops").map((p) => (
          <div key={p.id} className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="aspect-square bg-muted"><img src={p.image} alt="" className="h-full w-full object-contain p-2" /></div>
            <div className="p-2">
              <p className="line-clamp-1 text-[10px] text-muted-foreground">{p.brand}</p>
              <p className="line-clamp-1 text-[11px] font-semibold">{p.name}</p>
              <div className="mt-1 flex items-center gap-1 text-[10px]">
                <Star size={9} className="fill-warning text-warning" /> {p.rating}
              </div>
              <p className="mt-0.5 text-[12px] font-bold text-electric">{money(p.price)}</p>
            </div>
          </div>
        ))}
      </div>
      <TabBar active="cat" />
    </div>
  );
}

function ProductScreen() {
  const p = products[4]; // iPhone
  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="relative aspect-square bg-muted">
        <button className="absolute left-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-background/80 backdrop-blur"><ArrowLeft size={16} /></button>
        <button className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-background/80 backdrop-blur"><Heart size={16} /></button>
        <img src={p.image} alt="" className="h-full w-full object-contain p-6" />
      </div>
      <div className="flex-1 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-electric">{p.brand}</p>
        <p className="mt-1 font-display text-lg font-bold">{p.name}</p>
        <div className="mt-1 flex items-center gap-1 text-[11px]">
          <Star size={11} className="fill-warning text-warning" /> {p.rating} <span className="text-muted-foreground">({p.reviewCount})</span>
        </div>
        <p className="mt-2 font-display text-2xl font-bold text-electric">{money(p.price)}</p>
        <div className="mt-3 flex gap-1.5">
          {["Natural", "Black", "White", "Desert"].map((c, i) => (
            <button key={c} className={`rounded-full border px-3 py-1 text-[10px] ${i === 0 ? "border-electric bg-electric/10 text-electric" : "border-border"}`}>{c}</button>
          ))}
        </div>
        <p className="mt-3 line-clamp-3 text-[11px] text-muted-foreground">{p.description}</p>
      </div>
      <div className="border-t border-border p-4">
        <div className="flex gap-2">
          <button className="flex-1 rounded-full border border-navy py-2.5 text-xs font-semibold text-navy">Add to cart</button>
          <button className="flex-1 rounded-full bg-electric py-2.5 text-xs font-semibold text-electric-foreground">Buy now</button>
        </div>
      </div>
    </div>
  );
}

function CartScreen() {
  const items = products.slice(0, 3);
  const total = items.reduce((s, p) => s + p.price, 0);
  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="flex items-center gap-2 px-4 pb-2 pt-3">
        <button><ArrowLeft size={16} /></button>
        <p className="font-display font-bold">Cart</p>
        <span className="ml-auto text-[10px] text-muted-foreground">{items.length} items</span>
      </div>
      <div className="flex-1 space-y-2 px-4">
        {items.map((p) => (
          <div key={p.id} className="flex gap-3 rounded-2xl border border-border bg-card p-3">
            <img src={p.image} alt="" className="h-16 w-16 rounded-lg bg-muted object-contain p-1" />
            <div className="flex-1 min-w-0">
              <p className="line-clamp-1 text-[11px] font-semibold">{p.name}</p>
              <p className="text-[10px] text-muted-foreground">{p.brand}</p>
              <p className="mt-1 text-[12px] font-bold text-electric">{money(p.price)}</p>
            </div>
            <div className="flex flex-col items-center justify-between">
              <div className="flex items-center gap-1.5 rounded-full border border-border px-1.5 py-0.5">
                <button><Minus size={10} /></button><span className="text-[10px] font-bold">1</span><button><Plus size={10} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-border p-4">
        <div className="mb-2 flex justify-between text-[11px]">
          <span className="text-muted-foreground">Total</span>
          <span className="font-display text-lg font-bold text-electric">{money(total)}</span>
        </div>
        <button className="w-full rounded-full bg-navy py-2.5 text-xs font-semibold text-navy-foreground">Checkout →</button>
      </div>
    </div>
  );
}

function CheckoutScreen() {
  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="flex items-center gap-2 px-4 pb-2 pt-3">
        <button><ArrowLeft size={16} /></button>
        <p className="font-display font-bold">Checkout</p>
      </div>
      <div className="flex-1 space-y-3 px-4 pt-2">
        <div className="rounded-2xl border border-border bg-card p-3">
          <div className="flex items-center gap-2 text-[11px] font-semibold"><MapPin size={12} className="text-electric" /> Deliver to</div>
          <p className="mt-1 text-[11px]">Alex Morgan</p>
          <p className="text-[10px] text-muted-foreground">100 Tech Avenue, SF 94105</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-3">
          <div className="flex items-center gap-2 text-[11px] font-semibold"><CreditCard size={12} className="text-electric" /> Payment</div>
          <p className="mt-1 text-[11px]">•••• •••• •••• 4242</p>
          <p className="text-[10px] text-muted-foreground">Apple Pay · Visa</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-3 text-[11px]">
          <p className="font-semibold">Order summary</p>
          <div className="mt-2 space-y-1 text-muted-foreground">
            <div className="flex justify-between"><span>Subtotal</span><span className="text-foreground">$2,747</span></div>
            <div className="flex justify-between"><span>Shipping</span><span className="text-success">Free</span></div>
            <div className="flex justify-between"><span>Tax</span><span className="text-foreground">$219</span></div>
            <div className="flex justify-between border-t border-border pt-2 font-display text-sm font-bold text-foreground"><span>Total</span><span className="text-electric">$2,966</span></div>
          </div>
        </div>
      </div>
      <div className="p-4">
        <button className="flex w-full items-center justify-center gap-1 rounded-full bg-electric py-2.5 text-xs font-semibold text-electric-foreground">
          <Check size={14} /> Place Order
        </button>
      </div>
    </div>
  );
}

function AccountScreen() {
  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="px-4 pb-4 pt-3">
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-full gradient-accent font-display text-xl font-bold text-white">A</div>
          <div>
            <p className="font-display font-bold">Alex Morgan</p>
            <p className="text-[10px] text-muted-foreground">alex.morgan@example.com</p>
            <span className="mt-1 inline-block rounded-full bg-warning/20 px-2 py-0.5 text-[9px] font-semibold text-warning">Gold · 4,820 pts</span>
          </div>
        </div>
      </div>
      <div className="mx-4 grid grid-cols-3 gap-2 rounded-2xl border border-border bg-card p-3 text-center">
        {[{ n: 12, l: "Orders" }, { n: 8, l: "Wishlist" }, { n: 3, l: "Reviews" }].map((s) => (
          <div key={s.l}>
            <p className="font-display text-lg font-bold">{s.n}</p>
            <p className="text-[10px] text-muted-foreground">{s.l}</p>
          </div>
        ))}
      </div>
      <div className="space-y-1.5 px-4 pt-4">
        {[
          { icon: ShoppingBag, l: "My Orders" },
          { icon: Heart, l: "Wishlist" },
          { icon: MapPin, l: "Addresses" },
          { icon: CreditCard, l: "Payment Methods" },
          { icon: Bell, l: "Notifications" },
          { icon: User, l: "Account Settings" },
        ].map((row) => (
          <div key={row.l} className="flex items-center gap-3 rounded-xl bg-card p-3">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-muted text-electric"><row.icon size={14} /></div>
            <span className="flex-1 text-[12px]">{row.l}</span>
            <ChevronRight size={14} className="text-muted-foreground" />
          </div>
        ))}
      </div>
      <TabBar active="me" />
    </div>
  );
}
