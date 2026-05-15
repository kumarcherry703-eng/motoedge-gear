import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

export const Route = createFileRoute("/cart")({
  component: CartPage,
  head: () => ({ meta: [{ title: "Cart — MotoEdge Gear" }] }),
});

function CartPage() {
  const { items, remove, setQty, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h1 className="font-display text-3xl mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">Time to gear up.</p>
        <Link
          to="/products"
          className="bg-primary text-primary-foreground px-6 py-3 rounded font-display tracking-wider"
        >
          SHOP NOW
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="font-display text-4xl mb-8">YOUR CART</h1>
      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-3">
          {items.map(({ product, qty }) => (
            <div
              key={product.id}
              className="flex gap-4 bg-card border border-border rounded-lg p-3"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-24 h-24 object-cover rounded"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{product.name}</h3>
                <p className="text-primary font-display text-lg">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => setQty(product.id, qty - 1)}
                    className="p-1 border border-border rounded hover:bg-secondary"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center">{qty}</span>
                  <button
                    onClick={() => setQty(product.id, qty + 1)}
                    className="p-1 border border-border rounded hover:bg-secondary"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <button
                onClick={() => remove(product.id)}
                className="text-muted-foreground hover:text-destructive p-2"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        <aside className="bg-card border border-border rounded-lg p-6 h-fit sticky top-20">
          <h2 className="font-display text-xl mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>FREE</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 mt-3 font-display text-lg">
              <span>Total</span>
              <span className="text-primary">₹{total.toLocaleString("en-IN")}</span>
            </div>
          </div>
          <Link
            to="/checkout"
            className="mt-6 block w-full bg-primary text-primary-foreground text-center py-3 rounded font-display tracking-wider hover:bg-primary/90"
          >
            CHECKOUT
          </Link>
        </aside>
      </div>
    </div>
  );
}
