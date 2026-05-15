import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, featuredProducts, bestValueProducts, newProducts } from "@/data/products";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "MotoEdge Gear — Premium Motorcycle Gear in India" },
      {
        name: "description",
        content:
          "Shop helmets, jackets, gloves, riding boots & accessories from KYT, SMK, Raida, BBG and more.",
      },
    ],
  }),
});

function Section({
  title,
  children,
  link,
}: {
  title: string;
  children: React.ReactNode;
  link?: string;
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-end justify-between mb-6">
        <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
        {link && (
          <Link to={link} className="text-sm text-primary hover:underline">
            View all →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function Index() {
  return (
    <>
      <HeroCarousel />

      <Section title="Shop by Category" link="/products">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to="/products"
              search={{ category: c.slug } as never}
              className="group relative aspect-square rounded-lg overflow-hidden border border-border hover:border-primary transition"
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <span className="absolute bottom-2 left-2 right-2 font-display text-white text-sm md:text-base leading-tight">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Featured Products" link="/products">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-5">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </Section>

      <Section title="Best Value" link="/products">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-5">
          {bestValueProducts.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </Section>

      <Section title="Newly Added" link="/products">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-5">
          {newProducts.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </Section>
    </>
  );
}
