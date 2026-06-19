import { createFileRoute } from "@tanstack/react-router";
import { CategoryListing } from "@/components/CategoryListing";

export const Route = createFileRoute("/gaming")({
  head: () => ({
    meta: [
      { title: "Gaming — Jydes Digital" },
      { name: "description", content: "Consoles, controllers, keyboards and gaming gear." },
      { property: "og:title", content: "Gaming — Jydes Digital" },
      { property: "og:description", content: "Next-gen gaming experiences." },
    ],
  }),
  component: () => <CategoryListing category="gaming" title="Gaming" subtitle="Next-gen gaming experiences" />,
});
