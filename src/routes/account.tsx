import { createFileRoute, Link } from "@tanstack/react-router";
import { User, Package, MapPin, Heart, LogOut, Check, Truck } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { products } from "@/data/catalog";
import { money } from "@/lib/format";
import { useWishlist } from "@/stores/shop";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "My Account — Jydes Digital" }, { name: "description", content: "Manage your profile, orders, addresses and wishlist." }] }),
  component: AccountPage,
});

const orders = [
  { id: "JD-58210394", date: "2026-06-12", items: 2, total: 1799, status: "shipped", step: 2 },
  { id: "JD-58112201", date: "2026-05-28", items: 1, total: 249, status: "delivered", step: 3 },
  { id: "JD-57998841", date: "2026-04-30", items: 3, total: 1599, status: "delivered", step: 3 },
];

function AccountPage() {
  const wishIds = useWishlist((s) => s.ids);
  const wish = products.filter((p) => wishIds.includes(p.id));

  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="font-display text-3xl font-bold md:text-4xl">My Account</h1>
      <p className="mt-1 text-sm text-muted-foreground">Welcome back, Alex</p>

      <Tabs defaultValue="orders" className="mt-8">
        <TabsList className="flex-wrap">
          <TabsTrigger value="profile"><User size={14} /> Profile</TabsTrigger>
          <TabsTrigger value="orders"><Package size={14} /> Orders</TabsTrigger>
          <TabsTrigger value="addresses"><MapPin size={14} /> Addresses</TabsTrigger>
          <TabsTrigger value="wishlist"><Heart size={14} /> Wishlist</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <div className="grid gap-4 rounded-2xl border border-border bg-card p-6 md:max-w-xl">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-full gradient-accent font-display text-2xl font-bold text-white">A</div>
              <div>
                <p className="font-display text-lg font-bold">Alex Morgan</p>
                <p className="text-sm text-muted-foreground">alex.morgan@example.com</p>
              </div>
            </div>
            <dl className="grid gap-3 border-t border-border pt-4 text-sm">
              <Field label="Phone" value="+1 (555) 555-0100" />
              <Field label="Member since" value="June 2024" />
              <Field label="Loyalty tier" value="Gold · 4,820 points" />
            </dl>
            <div className="flex gap-2">
              <Button variant="outline">Edit profile</Button>
              <Button variant="ghost" className="text-destructive"><LogOut size={14} /> Sign out</Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="orders" className="mt-6 space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display font-bold">{o.id}</p>
                  <p className="text-xs text-muted-foreground">Placed {o.date} · {o.items} item{o.items > 1 ? "s" : ""} · {money(o.total)}</p>
                </div>
                <Badge className={o.status === "delivered" ? "bg-success" : "bg-electric"}>{o.status}</Badge>
              </div>
              <Tracker step={o.step} />
            </div>
          ))}
        </TabsContent>

        <TabsContent value="addresses" className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { label: "Home", addr: "100 Tech Avenue, San Francisco, CA 94105", phone: "+1 555 555-0100", primary: true },
            { label: "Work", addr: "555 Market St, Floor 12, San Francisco, CA 94103", phone: "+1 555 555-0150" },
          ].map((a) => (
            <div key={a.label} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <p className="font-display font-bold">{a.label}</p>
                {a.primary && <Badge variant="secondary">Default</Badge>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{a.addr}</p>
              <p className="text-sm text-muted-foreground">{a.phone}</p>
              <div className="mt-3 flex gap-2"><Button size="sm" variant="outline">Edit</Button><Button size="sm" variant="ghost">Delete</Button></div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="wishlist" className="mt-6">
          {wish.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">Your wishlist is empty.</p>
          ) : (
            <div className="grid gap-3">
              {wish.map((p) => (
                <Link key={p.id} to="/product/$slug" params={{ slug: p.slug }} className="grid grid-cols-[80px_1fr_auto] items-center gap-4 rounded-2xl border border-border bg-card p-4 hover:border-electric/40">
                  <img src={p.image} alt="" className="h-20 w-20 rounded-xl bg-muted object-contain p-2" />
                  <div>
                    <p className="font-display font-semibold">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.brand}</p>
                  </div>
                  <p className="font-display font-bold text-electric">{money(p.price)}</p>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-border/50 pb-2 last:border-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

function Tracker({ step }: { step: number }) {
  const stages = [
    { l: "Ordered", icon: Check },
    { l: "Packed", icon: Package },
    { l: "Shipped", icon: Truck },
    { l: "Delivered", icon: Check },
  ];
  return (
    <div className="mt-5 flex items-center gap-1">
      {stages.map((s, i) => (
        <div key={s.l} className="flex flex-1 items-center">
          <div className={`flex flex-col items-center gap-1 text-xs ${i <= step ? "text-electric" : "text-muted-foreground"}`}>
            <div className={`grid h-8 w-8 place-items-center rounded-full ${i <= step ? "bg-electric text-electric-foreground" : "bg-muted"}`}>
              <s.icon size={14} />
            </div>
            <span>{s.l}</span>
          </div>
          {i < stages.length - 1 && <div className={`mx-2 h-0.5 flex-1 rounded-full ${i < step ? "bg-electric" : "bg-border"}`} />}
        </div>
      ))}
    </div>
  );
}
