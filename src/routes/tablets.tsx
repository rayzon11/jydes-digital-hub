import { createFileRoute } from "@tanstack/react-router";
import { CategoryListing } from "@/components/CategoryListing";

export const Route = createFileRoute("/tablets")({
  head: () => ({
    meta: [
      { title: "Tablets — Jydes Digital" },
      { name: "description", content: "Discover premium tablets — iPad, Galaxy Tab and more." },
      { property: "og:title", content: "Tablets — Jydes Digital" },
      { property: "og:description", content: "Work and play on the go." },
    ],
  }),
  component: () => <CategoryListing category="tablets" title="Tablets" subtitle="Work and play on the go" />,
});
