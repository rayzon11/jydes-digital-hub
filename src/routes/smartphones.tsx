import { createFileRoute } from "@tanstack/react-router";
import { CategoryListing } from "@/components/CategoryListing";

export const Route = createFileRoute("/smartphones")({
  head: () => ({
    meta: [
      { title: "Smartphones — Jydes Digital" },
      { name: "description", content: "Shop flagship smartphones from Apple, Samsung, Google, Xiaomi and more." },
      { property: "og:title", content: "Smartphones — Jydes Digital" },
      { property: "og:description", content: "Latest flagships from every brand." },
    ],
  }),
  component: () => <CategoryListing category="smartphones" title="Smartphones" subtitle="Latest flagships from every brand" />,
});
