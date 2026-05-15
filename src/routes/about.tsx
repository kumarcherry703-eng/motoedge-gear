import { createFileRoute } from "@tanstack/react-router";
import { Shield, Truck, Award, Headphones } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — MotoEdge Gear" },
      {
        name: "description",
        content:
          "MotoEdge Gear is India's destination for premium motorcycle riding gear and accessories.",
      },
    ],
  }),
});

function About() {
  const features = [
    {
      icon: Shield,
      title: "Authentic Gear",
      text: "Only genuine products from trusted brands like KYT, SMK, Raida, BBG and Cramster.",
    },
    {
      icon: Truck,
      title: "Pan-India Delivery",
      text: "Fast, tracked shipping straight from our Bangalore warehouse to your doorstep.",
    },
    {
      icon: Award,
      title: "Rider Approved",
      text: "Hand-picked by riders, for riders. Every product is tested for the Indian roads.",
    },
    {
      icon: Headphones,
      title: "Expert Support",
      text: "Need help choosing? Our team has decades of riding experience.",
    },
  ];
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="font-display text-5xl md:text-6xl mb-6">
        RIDE WITH <span className="text-primary">CONFIDENCE</span>
      </h1>
      <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
        MotoEdge Gear was born out of one simple belief — every rider deserves protection that
        doesn't compromise. From daily commutes through Bangalore traffic to multi-day Himalayan
        tours, we curate gear that performs when it matters most.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-16">
        {features.map((f) => (
          <div key={f.title} className="bg-card border border-border rounded-lg p-6">
            <f.icon className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-display text-xl mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.text}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-primary/20 to-transparent border border-primary/30 rounded-lg p-8">
        <h2 className="font-display text-3xl mb-3">Our Mission</h2>
        <p className="text-muted-foreground">
          Equip every Indian rider with world-class protective gear at honest prices, backed by
          service that truly cares. Whether you're a weekend warrior or a daily commuter, MotoEdge
          Gear is your edge on the road.
        </p>
      </div>
    </div>
  );
}
