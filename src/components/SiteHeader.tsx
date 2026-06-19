import { Link, useNavigate } from "@tanstack/react-router";
import {
  Search, ShoppingCart, Heart, User, Menu, Truck, Phone,
  ChevronDown, Laptop, Smartphone, Tablet, Gamepad2, Headphones, Watch, Plug, Wifi, X,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { useCart, useWishlist } from "@/stores/shop";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { categories } from "@/data/catalog";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/laptops", label: "Laptops" },
  { to: "/smartphones", label: "Smartphones" },
  { to: "/tablets", label: "Tablets" },
  { to: "/gaming", label: "Gaming" },
  { to: "/accessories", label: "Accessories" },
  { to: "/deals", label: "Deals" },
  { to: "/brands", label: "Brands" },
  { to: "/contact", label: "Contact" },
] as const;

const catIcons: Record<string, typeof Laptop> = {
  laptops: Laptop,
  smartphones: Smartphone,
  tablets: Tablet,
  gaming: Gamepad2,
  headphones: Headphones,
  smartwatches: Watch,
  accessories: Plug,
  networking: Wifi,
};

export function SiteHeader() {
  const cartCount = useCart((s) => s.count());
  const wishCount = useWishlist((s) => s.ids.length);
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) navigate({ to: "/search", search: { q: q.trim() } });
  };

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      {/* Top utility bar */}
      <div className="border-b border-border bg-navy text-navy-foreground">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-[11px]">
            <Truck size={14} className="text-electric" />
            <span className="hidden sm:inline">Free delivery on orders over $99 · 30-day returns</span>
            <span className="sm:hidden">Free delivery $99+</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="https://wa.me/15555550100" target="_blank" rel="noreferrer" className="hidden items-center gap-1.5 hover:text-electric sm:inline-flex">
              <Phone size={12} /> WhatsApp Support
            </a>
            <Link to="/account" className="hidden hover:text-electric sm:inline">Account</Link>
            <Link to="/wishlist" className="hover:text-electric">Wishlist</Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="border-b border-border">
        <div className="container-page grid grid-cols-[auto_1fr_auto] items-center gap-4 py-3 md:gap-6 md:py-4">
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu size={20} />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <MobileNav />
              </SheetContent>
            </Sheet>
            <Logo />
          </div>

          <form onSubmit={submitSearch} className="relative hidden md:flex">
            <div className="flex w-full overflow-hidden rounded-full border border-border bg-muted focus-within:border-electric focus-within:ring-2 focus-within:ring-electric/20">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button type="button" className="flex shrink-0 items-center gap-1.5 border-r border-border bg-background px-4 text-sm text-muted-foreground hover:text-electric">
                    All Categories <ChevronDown size={14} />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  {categories.map((c) => (
                    <DropdownMenuItem key={c.slug} asChild>
                      <Link to={"/" + c.slug as never}>{c.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search for laptops, phones, headphones…"
                className="border-0 bg-transparent text-sm shadow-none focus-visible:ring-0"
              />
              <button type="submit" className="shrink-0 bg-electric px-5 text-electric-foreground transition hover:bg-navy" aria-label="Search">
                <Search size={18} />
              </button>
            </div>
          </form>

          <div className="flex items-center gap-1">
            <Link to="/search" search={{ q: "" }} className="grid h-10 w-10 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-electric md:hidden" aria-label="Search">
              <Search size={18} />
            </Link>
            <Link to="/wishlist" className="relative hidden h-10 w-10 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-electric sm:grid" aria-label="Wishlist">
              <Heart size={18} />
              {wishCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">{wishCount}</span>
              )}
            </Link>
            <Link to="/account" className="hidden h-10 w-10 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-electric sm:grid" aria-label="Account">
              <User size={18} />
            </Link>
            <Link to="/cart" className="relative grid h-10 w-10 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-electric" aria-label="Cart">
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-electric px-1 text-[10px] font-bold text-electric-foreground">{cartCount}</span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Primary nav */}
      <nav className="hidden border-b border-border bg-background lg:block">
        <div className="container-page flex items-center gap-1 overflow-x-auto py-1 no-scrollbar">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to as never}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-electric" }}
              inactiveProps={{ className: "text-foreground" }}
              className="relative whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-medium transition hover:text-electric"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

function MobileNav() {
  return (
    <div className="flex h-full flex-col gap-6 pt-6">
      <Logo />
      <div className="flex flex-col gap-0.5">
        {navLinks.map((l) => (
          <Link
            key={l.to}
            to={l.to as never}
            className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted hover:text-electric"
          >
            {l.label}
          </Link>
        ))}
      </div>
      <div className="mt-auto rounded-xl border border-border p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Shop by category</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {categories.map((c) => {
            const Icon = catIcons[c.slug];
            return (
              <Link key={c.slug} to={"/" + c.slug as never} className="flex items-center gap-2 rounded-md p-2 text-sm hover:bg-muted">
                <Icon size={16} className="text-electric" /> {c.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
