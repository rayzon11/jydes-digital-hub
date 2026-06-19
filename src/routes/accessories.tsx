import { createFileRoute } from "@tanstack/react-router";
import { CategoryListing } from "@/components/CategoryListing";

export const Route = createFileRoute("/accessories")({
  head: () => ({
    meta: [
      { title: "Accessories — Jydes Digital" },
      { name: "description", content: "Headphones, smartwatches, mice, keyboards, hubs and more." },
      { property: "og:title", content: "Accessories — Jydes Digital" },
      { property: "og:description", content: "Everything to complete your setup." },
    ],
  }),
  component: () => <CategoryListing title="Accessories" subtitle="Everything to complete your setup" />,
});
