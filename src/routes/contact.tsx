import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Mail, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — MotoEdge Gear" },
      {
        name: "description",
        content: "Get in touch with MotoEdge Gear. Bangalore showroom, phone, and email support.",
      },
    ],
  }),
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-display text-5xl md:text-6xl mb-3">GET IN TOUCH</h1>
      <p className="text-muted-foreground mb-12">
        Questions about gear, sizing, or orders? We're here to help.
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          {[
            { icon: Phone, label: "Call us", value: "+91 63625 43339", href: "tel:+916362543339" },
            {
              icon: Mail,
              label: "Email",
              value: "support@motoedgegear.in",
              href: "mailto:support@motoedgegear.in",
            },
            { icon: MapPin, label: "Showroom", value: "Bangalore, Karnataka, India" },
            { icon: Clock, label: "Hours", value: "Mon – Sat · 10:00 AM – 8:00 PM" },
          ].map((c) => (
            <div
              key={c.label}
              className="flex items-start gap-4 bg-card border border-border rounded-lg p-5"
            >
              <c.icon className="w-6 h-6 text-primary mt-1 shrink-0" />
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  {c.label}
                </div>
                {c.href ? (
                  <a href={c.href} className="font-medium hover:text-primary">
                    {c.value}
                  </a>
                ) : (
                  <div className="font-medium">{c.value}</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            toast.success("Message sent! We'll get back to you soon.");
            (e.target as HTMLFormElement).reset();
          }}
          className="bg-card border border-border rounded-lg p-6 space-y-4"
        >
          <h2 className="font-display text-2xl">Send a message</h2>
          <input
            required
            placeholder="Your name"
            className="w-full bg-input border border-border rounded px-3 py-2"
          />
          <input
            required
            type="email"
            placeholder="Email"
            className="w-full bg-input border border-border rounded px-3 py-2"
          />
          <input
            placeholder="Phone (optional)"
            className="w-full bg-input border border-border rounded px-3 py-2"
          />
          <textarea
            required
            placeholder="Your message..."
            rows={5}
            className="w-full bg-input border border-border rounded px-3 py-2"
          />
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground font-display tracking-wider py-3 rounded hover:bg-primary/90"
          >
            {sent ? "MESSAGE SENT ✓" : "SEND MESSAGE"}
          </button>
        </form>
      </div>
    </div>
  );
}
