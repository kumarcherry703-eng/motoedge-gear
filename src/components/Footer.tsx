import { Link } from "@tanstack/react-router";
import { Phone, MapPin, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img
              src={logo}
              alt="MotoEdge"
              className="h-10 w-10 rounded-full bg-white object-cover"
            />
            <span className="font-display text-lg">MOTOEDGE GEAR</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Premium motorcycle gear for the open road.
          </p>
        </div>
        <div>
          <h4 className="font-display text-base mb-3">Shop</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/products" className="hover:text-primary">
                All Products
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                search={{ category: "riding-jackets" } as never}
                className="hover:text-primary"
              >
                Jackets
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                search={{ category: "smk-helmets" } as never}
                className="hover:text-primary"
              >
                Helmets
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-base mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/about" className="hover:text-primary">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-base mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <span>+91 63625 43339</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Bangalore, India</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              <span>support@motoedgegear.in</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} MotoEdge Gear. All rights reserved.
      </div>
    </footer>
  );
}
