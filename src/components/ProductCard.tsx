import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import type { Product } from "@/data/products";
import { toast } from "sonner";

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary transition-all hover:-translate-y-1 hover:shadow-xl flex flex-col">
      <Link
        to="/products/$id"
        params={{ id: p.id }}
        className="block aspect-square bg-secondary overflow-hidden"
      >
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <Link to="/products/$id" params={{ id: p.id }}>
          <h3 className="font-semibold text-sm md:text-base line-clamp-1 hover:text-primary">
            {p.name}
          </h3>
        </Link>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2 min-h-[2rem]">
          {p.description}
        </p>
        <div className="flex items-center justify-between mt-3">
          <span className="font-display text-xl text-primary">
            ₹{p.price.toLocaleString("en-IN")}
          </span>
          <button
            onClick={() => {
              add(p);
              toast.success(`${p.name} added to cart`);
            }}
            className="bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-md transition"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
