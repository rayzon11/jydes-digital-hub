import { createFileRoute, Link } from "@tanstack/react-router";
import { brands, products } from "@/data/catalog";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Shop by Brand — Jydes Digital" },
      { name: "description", content: "Explore products from Apple, Samsung, Dell, HP, Lenovo, Asus and more." },
      { property: "og:title", content: "Shop by Brand — Jydes Digital" },
      { property: "og:description", content: "Trusted brands, authorized retailer." },
    ],
  }),
  component: BrandsPage,
});

function BrandsPage() {
  return (
    <div className="container-page py-12 md:py-16">
      <h1 className="font-display text-4xl font-bold md:text-5xl">Shop by Brand</h1>
      <p className="mt-2 text-muted-foreground">Authorized retailer for the world's leading technology brands.</p>

      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
        {brands.map((b) => {
          const count = products.filter((p) => p.brand === b).length;
          return (
            <Link
              key={b}
              to="/search"
              search={{ q: b }}
              className="group flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-electric/40 hover:shadow-elevated"
            >
              <span className="font-display text-xl font-bold transition group-hover:text-electric md:text-2xl">{b}</span>
              <span className="text-xs text-muted-foreground">{count} product{count !== 1 ? "s" : ""}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
