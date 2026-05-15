import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";

const schema = z.object({
  category: fallback(z.string(), "all").default("all"),
  sort: fallback(z.enum(["featured", "price-asc", "price-desc", "name"]), "featured").default(
    "featured",
  ),
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/products/")({
  validateSearch: zodValidator(schema),
  component: ProductsPage,
  head: () => ({
    meta: [
      { title: "Shop — MotoEdge Gear" },
      {
        name: "description",
        content: "Browse all motorcycle gear: helmets, jackets, gloves, boots and more.",
      },
    ],
  }),
});

function ProductsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [maxPrice, setMaxPrice] = useState<number>(30000);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => p.price <= maxPrice);
    if (search.category !== "all") list = list.filter((p) => p.category === search.category);
    if (search.q) list = list.filter((p) => p.name.toLowerCase().includes(search.q.toLowerCase()));
    switch (search.sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "name":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return list;
  }, [search, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-display text-4xl md:text-5xl mb-2">Shop All Gear</h1>
      <p className="text-muted-foreground mb-8">{filtered.length} products</p>

      <div className="grid lg:grid-cols-[260px_1fr] gap-8">
        <aside className="space-y-6">
          <div>
            <label className="text-sm font-semibold block mb-2">Search</label>
            <input
              type="text"
              defaultValue={search.q}
              onChange={(e) => navigate({ search: (p) => ({ ...p, q: e.target.value }) })}
              placeholder="Search products..."
              className="w-full bg-input border border-border rounded px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-semibold block mb-2">Category</label>
            <select
              value={search.category}
              onChange={(e) => navigate({ search: (p) => ({ ...p, category: e.target.value }) })}
              className="w-full bg-input border border-border rounded px-3 py-2 text-sm"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold block mb-2">Sort By</label>
            <select
              value={search.sort}
              onChange={(e) =>
                navigate({ search: (p) => ({ ...p, sort: e.target.value as never }) })
              }
              className="w-full bg-input border border-border rounded px-3 py-2 text-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold block mb-2">
              Max Price: ₹{maxPrice.toLocaleString("en-IN")}
            </label>
            <input
              type="range"
              min={500}
              max={30000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <p className="text-muted-foreground">No products match your filters.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
              {filtered.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
