import { createFileRoute } from "@tanstack/react-router";
import { Zap } from "lucide-react";
import { deals } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { FlashCountdown } from "@/components/FlashCountdown";

export const Route = createFileRoute("/deals")({
  head: () => ({
    meta: [
      { title: "Flash Deals — Jydes Digital" },
      { name: "description", content: "Limited-time deals on laptops, smartphones and accessories." },
      { property: "og:title", content: "Flash Deals — Jydes Digital" },
      { property: "og:description", content: "Save up to 30% on premium electronics." },
    ],
  }),
  component: DealsPage,
});

function DealsPage() {
  const d = deals();
  return (
    <>
      <section className="gradient-hero py-12 text-white md:py-20">
        <div className="container-page text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-electric/40 bg-electric/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-electric">
            <Zap size={12} className="fill-electric" /> Flash Deals
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-6xl">Save up to 30% today</h1>
          <p className="mx-auto mt-3 max-w-xl text-white/70">Limited-time offers on premium electronics. Hurry — these prices vanish soon.</p>
          {d[0]?.dealEndsAt && (
            <div className="mt-6 inline-block">
              <FlashCountdown endsAt={d[0].dealEndsAt} />
            </div>
          )}
        </div>
      </section>
      <div className="container-page py-12">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {d.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </>
  );
}
