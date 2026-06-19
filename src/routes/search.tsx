import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, Search as SearchIcon } from "lucide-react";
import { z } from "zod";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { products } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { Input } from "@/components/ui/input";

const schema = z.object({ q: fallback(z.string(), "").default("") });

export const Route = createFileRoute("/search")({
  validateSearch: zodValidator(schema),
  head: () => ({ meta: [{ title: "Search — Jydes Digital" }, { name: "description", content: "AI-powered product search." }] }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  const [value, setValue] = useState(q);

  const query = q.toLowerCase().trim();
  const results = query
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.shortDescription.toLowerCase().includes(query),
      )
    : [];

  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Search</h1>
      <form
        onSubmit={(e) => { e.preventDefault(); navigate({ to: "/search", search: { q: value } }); }}
        className="mt-6 flex max-w-2xl gap-2"
      >
        <div className="relative flex-1">
          <SearchIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Try 'gaming laptop with RTX' or 'noise cancelling headphones'…" className="pl-9" />
        </div>
      </form>

      {query && (
        <>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-electric/30 bg-electric/5 p-5">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full gradient-accent text-white">
              <Sparkles size={16} />
            </div>
            <div>
              <p className="font-display font-semibold text-electric">AI search summary</p>
              <p className="mt-1 text-sm text-foreground">
                Found {results.length} product{results.length !== 1 ? "s" : ""} matching "{q}". Based on your query, you might also like{" "}
                <span className="font-medium">flagship smartphones</span> and <span className="font-medium">premium audio gear</span>.
              </p>
            </div>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">{results.length} result{results.length !== 1 ? "s" : ""}</p>
          {results.length === 0 ? (
            <p className="mt-12 rounded-2xl border border-dashed border-border p-16 text-center text-muted-foreground">No matches found. Try a different keyword.</p>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </>
      )}
    </div>
  );
}
