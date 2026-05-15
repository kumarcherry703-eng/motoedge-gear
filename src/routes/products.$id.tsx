import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, ShoppingCart, Check, ArrowLeft } from "lucide-react";
import { getProduct, getRelated, CATEGORIES } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { ProductCard } from "@/components/ProductCard";
import { toast } from "sonner";

export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  component: ProductDetail,
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — MotoEdge Gear` },
          { name: "description", content: loaderData.product.description },
        ]
      : [{ title: "Product — MotoEdge Gear" }],
  }),
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const related = getRelated(product);
  const categoryName =
    CATEGORIES.find((c) => c.slug === product.category)?.name ?? product.category;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>
        <span>/</span>
        <Link to="/products" className="hover:text-primary">
          Shop
        </Link>
        <span>/</span>
        <span className="text-foreground truncate">{product.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-square object-cover"
          />
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-primary mb-2">
            {product.brand} · {categoryName}
          </div>
          <h1 className="font-display text-3xl md:text-5xl mb-3">{product.name}</h1>
          <p className="text-muted-foreground mb-6">{product.description}</p>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-4xl text-primary">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            <span className="text-sm text-muted-foreground">incl. of all taxes</span>
          </div>

          <div className="bg-card border border-border rounded-lg p-5 mb-6">
            <h3 className="font-display text-lg mb-3">Key Features</h3>
            <ul className="space-y-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-border rounded-md">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2 hover:bg-secondary"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="p-2 hover:bg-secondary">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => {
                add(product, qty);
                toast.success(`${product.name} × ${qty} added to cart`);
              }}
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 px-6 rounded-md font-display tracking-wider hover:bg-primary/90"
            >
              <ShoppingCart className="w-5 h-5" /> ADD TO CART
            </button>
          </div>

          <Link
            to="/checkout"
            className="block w-full text-center border border-primary text-primary py-3 rounded-md font-display tracking-wider hover:bg-primary hover:text-primary-foreground transition"
          >
            BUY NOW
          </Link>

          <div className="mt-8">
            <h3 className="font-display text-lg mb-2">Description</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.longDescription}
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl md:text-3xl">Related Products</h2>
            <Link
              to="/products"
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4 rotate-180" /> View all
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {related.map((r) => (
              <ProductCard key={r.id} p={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
