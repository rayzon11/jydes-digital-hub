import { createFileRoute, Link } from "@tanstack/react-router";
import { X, GitCompare, Check, Minus } from "lucide-react";
import { useCompare, useCart } from "@/stores/shop";
import { products } from "@/data/catalog";
import { Button } from "@/components/ui/button";
import { money } from "@/lib/format";
import { RatingStars } from "@/components/RatingStars";
import { toast } from "sonner";

export const Route = createFileRoute("/compare")({
  head: () => ({ meta: [{ title: "Compare Products — Jydes Digital" }, { name: "description", content: "Side-by-side comparison of up to 4 products." }] }),
  component: ComparePage,
});

function ComparePage() {
  const ids = useCompare((s) => s.ids);
  const toggle = useCompare((s) => s.toggle);
  const items = products.filter((p) => ids.includes(p.id));
  const add = useCart((s) => s.add);

  if (!items.length) {
    return (
      <div className="container-page py-24 text-center">
        <GitCompare size={36} className="mx-auto text-muted-foreground" />
        <h1 className="mt-4 font-display text-2xl font-bold">Nothing to compare yet</h1>
        <p className="mt-1 text-sm text-muted-foreground">Add up to 4 products from the listings using the compare icon.</p>
        <Button asChild className="mt-6 bg-navy hover:bg-electric"><Link to="/laptops">Browse products</Link></Button>
      </div>
    );
  }

  const specKeys = Array.from(new Set(items.flatMap((p) => Object.keys(p.specs))));

  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Compare Products</h1>
      <p className="mt-1 text-sm text-muted-foreground">{items.length} of 4 selected</p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[700px] border-separate border-spacing-x-3">
          <thead>
            <tr>
              <th className="w-32" />
              {items.map((p) => (
                <th key={p.id} className="text-left">
                  <div className="rounded-2xl border border-border bg-card p-4">
                    <button onClick={() => toggle(p.id)} className="ml-auto block text-muted-foreground hover:text-destructive"><X size={14} /></button>
                    <img src={p.image} alt="" className="mx-auto h-32 w-32 object-contain" />
                    <Link to="/product/$slug" params={{ slug: p.slug }} className="mt-2 line-clamp-2 block font-display font-semibold hover:text-electric">{p.name}</Link>
                    <p className="mt-1 font-display text-lg font-bold text-electric">{money(p.price)}</p>
                    <Button size="sm" className="mt-2 w-full bg-navy hover:bg-electric" onClick={() => { add(p); toast.success("Added"); }}>Add to cart</Button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm">
            <Row label="Brand">{items.map((p) => <td key={p.id} className="py-3">{p.brand}</td>)}</Row>
            <Row label="Rating">{items.map((p) => <td key={p.id} className="py-3"><RatingStars value={p.rating} count={p.reviewCount} /></td>)}</Row>
            <Row label="In stock">{items.map((p) => <td key={p.id} className="py-3">{p.stock > 0 ? <Check size={14} className="text-success" /> : <Minus size={14} />}</td>)}</Row>
            {specKeys.map((k) => (
              <Row key={k} label={k}>
                {items.map((p) => <td key={p.id} className="border-t border-border py-3">{p.specs[k] ?? "—"}</td>)}
              </Row>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <tr>
      <td className="border-t border-border py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</td>
      {children}
    </tr>
  );
}
