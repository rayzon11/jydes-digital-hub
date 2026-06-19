import { createFileRoute } from "@tanstack/react-router";
import { CategoryListing } from "@/components/CategoryListing";

export const Route = createFileRoute("/laptops")({
  head: () => ({
    meta: [
      { title: "Laptops — Jydes Digital" },
      { name: "description", content: "Shop the latest laptops from Apple, Dell, HP, Lenovo and more — ultrabooks, gaming and creator machines." },
      { property: "og:title", content: "Premium Laptops — Jydes Digital" },
      { property: "og:description", content: "From ultrabooks to creator powerhouses." },
    ],
  }),
  component: () => <CategoryListing category="laptops" title="Laptops" subtitle="From ultrabooks to creator powerhouses" />,
});
