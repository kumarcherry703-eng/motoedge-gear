import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  component: Checkout,
  head: () => ({ meta: [{ title: "Checkout — MotoEdge Gear" }] }),
});

function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [done, setDone] = useState<string | null>(null);
  const [method, setMethod] = useState("upi");

  if (items.length === 0 && !done) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <p className="text-muted-foreground mb-4">Your cart is empty.</p>
        <button
          onClick={() => navigate({ to: "/products" })}
          className="bg-primary text-primary-foreground px-5 py-2 rounded"
        >
          Shop now
        </button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <CheckCircle2 className="w-20 h-20 mx-auto text-primary mb-4" />
        <h1 className="font-display text-4xl mb-2">ORDER PLACED!</h1>
        <p className="text-muted-foreground mb-2">Thank you for your purchase.</p>
        <p className="text-sm">
          Order ID: <span className="font-mono text-primary">{done}</span>
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          A confirmation has been sent. Estimated delivery: 4–7 business days.
        </p>
        <button
          onClick={() => navigate({ to: "/" })}
          className="mt-8 bg-primary text-primary-foreground px-6 py-3 rounded font-display tracking-wider"
        >
          CONTINUE SHOPPING
        </button>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = "MEG" + Math.random().toString(36).slice(2, 9).toUpperCase();
    clear();
    setDone(id);
    toast.success("Payment successful");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="font-display text-4xl mb-8">CHECKOUT</h1>
      <form onSubmit={submit} className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-6">
          <section className="bg-card border border-border rounded-lg p-6">
            <h2 className="font-display text-xl mb-4">Shipping Details</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                required
                placeholder="Full Name"
                className="bg-input border border-border rounded px-3 py-2"
              />
              <input
                required
                type="tel"
                placeholder="Phone"
                className="bg-input border border-border rounded px-3 py-2"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="sm:col-span-2 bg-input border border-border rounded px-3 py-2"
              />
              <input
                required
                placeholder="Address"
                className="sm:col-span-2 bg-input border border-border rounded px-3 py-2"
              />
              <input
                required
                placeholder="City"
                className="bg-input border border-border rounded px-3 py-2"
              />
              <input
                required
                placeholder="Pincode"
                className="bg-input border border-border rounded px-3 py-2"
              />
            </div>
          </section>

          <section className="bg-card border border-border rounded-lg p-6">
            <h2 className="font-display text-xl mb-4">Payment Method</h2>
            <div className="space-y-2">
              {[
                { id: "upi", label: "UPI (GPay / PhonePe / Paytm)" },
                { id: "card", label: "Credit / Debit Card" },
                { id: "cod", label: "Cash on Delivery" },
              ].map((m) => (
                <label
                  key={m.id}
                  className={`flex items-center gap-3 p-3 border rounded cursor-pointer ${method === m.id ? "border-primary bg-primary/10" : "border-border"}`}
                >
                  <input
                    type="radio"
                    name="pm"
                    value={m.id}
                    checked={method === m.id}
                    onChange={() => setMethod(m.id)}
                    className="accent-primary"
                  />
                  <span>{m.label}</span>
                </label>
              ))}
            </div>
            {method === "card" && (
              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                <input
                  required
                  placeholder="Card Number"
                  className="sm:col-span-2 bg-input border border-border rounded px-3 py-2"
                />
                <input
                  required
                  placeholder="MM/YY"
                  className="bg-input border border-border rounded px-3 py-2"
                />
                <input
                  required
                  placeholder="CVV"
                  className="bg-input border border-border rounded px-3 py-2"
                />
              </div>
            )}
            {method === "upi" && (
              <input
                required
                placeholder="yourname@upi"
                className="mt-4 w-full bg-input border border-border rounded px-3 py-2"
              />
            )}
          </section>
        </div>

        <aside className="bg-card border border-border rounded-lg p-6 h-fit lg:sticky lg:top-20">
          <h2 className="font-display text-xl mb-4">Summary</h2>
          <div className="space-y-2 text-sm max-h-60 overflow-auto mb-3">
            {items.map(({ product, qty }) => (
              <div key={product.id} className="flex justify-between gap-3">
                <span className="truncate">
                  {product.name} × {qty}
                </span>
                <span>₹{(product.price * qty).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-3 flex justify-between font-display text-lg">
            <span>Total</span>
            <span className="text-primary">₹{total.toLocaleString("en-IN")}</span>
          </div>
          <button
            type="submit"
            className="mt-6 w-full bg-primary text-primary-foreground py-3 rounded font-display tracking-wider hover:bg-primary/90"
          >
            PLACE ORDER
          </button>
        </aside>
      </form>
    </div>
  );
}
