import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { SlidersHorizontal, ChevronRight } from "lucide-react";
import { products, brands, type Category, type Product } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top rated" },
  { value: "newest", label: "Newest" },
];

export function CategoryListing({ category, title, subtitle }: { category?: Category; title: string; subtitle?: string }) {
  const all = useMemo(() => (category ? products.filter((p) => p.category === category) : products), [category]);
  const maxPrice = useMemo(() => Math.max(...all.map((p) => p.price), 1500), [all]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, Math.ceil(maxPrice / 100) * 100]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let list = all.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (selectedBrands.length) list = list.filter((p) => selectedBrands.includes(p.brand));
    switch (sort) {
      case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break;
      case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
      case "rating": list = [...list].sort((a, b) => b.rating - a.rating); break;
      case "newest": list = [...list].reverse(); break;
    }
    return list;
  }, [all, priceRange, selectedBrands, sort]);

  const availableBrands = useMemo(() => Array.from(new Set(all.map((p) => p.brand))), [all]);

  const Sidebar = (
    <FilterSidebar
      brands={availableBrands}
      selectedBrands={selectedBrands}
      setSelectedBrands={setSelectedBrands}
      priceRange={priceRange}
      setPriceRange={setPriceRange}
      maxPrice={Math.ceil(maxPrice / 100) * 100}
    />
  );

  return (
    <div className="container-page py-8 md:py-12">
      <nav className="mb-4 flex items-center gap-1 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-electric">Home</Link>
        <ChevronRight size={12} />
        <span className="text-foreground">{title}</span>
      </nav>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold md:text-4xl">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="lg:hidden">
                <SlidersHorizontal size={14} /> Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 overflow-y-auto">
              <div className="pt-6">{Sidebar}</div>
            </SheetContent>
          </Sheet>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
            <SelectContent>
              {sortOptions.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">{Sidebar}</aside>
        <div>
          <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {all.length} products</span>
          </div>
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center">
              <p className="font-display text-lg font-semibold">No products match your filters</p>
              <p className="mt-1 text-sm text-muted-foreground">Try widening your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterSidebar({
  brands: brs, selectedBrands, setSelectedBrands, priceRange, setPriceRange, maxPrice,
}: {
  brands: string[];
  selectedBrands: string[];
  setSelectedBrands: (b: string[]) => void;
  priceRange: [number, number];
  setPriceRange: (r: [number, number]) => void;
  maxPrice: number;
}) {
  const toggle = (b: string) =>
    setSelectedBrands(selectedBrands.includes(b) ? selectedBrands.filter((x) => x !== b) : [...selectedBrands, b]);

  const specGroups: { title: string; options: string[] }[] = [
    { title: "Processor", options: ["Apple Silicon", "Intel Core Ultra", "AMD Ryzen", "Snapdragon"] },
    { title: "RAM", options: ["8 GB", "16 GB", "32 GB"] },
    { title: "Storage", options: ["256 GB", "512 GB", "1 TB", "2 TB"] },
    { title: "Operating System", options: ["macOS", "Windows 11", "iOS", "Android"] },
  ];

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <p className="font-display font-semibold">Filters</p>
      <Accordion type="multiple" defaultValue={["price", "brand"]} className="mt-3">
        <AccordionItem value="price">
          <AccordionTrigger>Price Range</AccordionTrigger>
          <AccordionContent>
            <div className="px-1 pt-2">
              <Slider
                min={0}
                max={maxPrice}
                step={50}
                value={priceRange}
                onValueChange={(v) => setPriceRange([v[0], v[1]] as [number, number])}
              />
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="rounded-md bg-muted px-2 py-1 font-medium">${priceRange[0]}</span>
                <span className="rounded-md bg-muted px-2 py-1 font-medium">${priceRange[1]}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="brand">
          <AccordionTrigger>Brand</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {brs.map((b) => (
                <label key={b} className="flex cursor-pointer items-center gap-2 text-sm">
                  <Checkbox checked={selectedBrands.includes(b)} onCheckedChange={() => toggle(b)} />
                  {b}
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        {specGroups.map((g) => (
          <AccordionItem key={g.title} value={g.title}>
            <AccordionTrigger>{g.title}</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 text-sm">
                {g.options.map((o) => (
                  <label key={o} className="flex cursor-pointer items-center gap-2">
                    <Checkbox /> {o}
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
