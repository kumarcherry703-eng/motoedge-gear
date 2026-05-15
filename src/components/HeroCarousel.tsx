import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import h1 from "@/assets/hero-1.jpg";
import h2 from "@/assets/hero-2.jpg";
import h3 from "@/assets/hero-3.jpg";
import h4 from "@/assets/hero-4.jpg";
import h5 from "@/assets/hero-5.jpg";

const slides = [
  { img: h1, title: "RIDE THE EDGE", sub: "Premium gear built for every kilometer." },
  { img: h2, title: "HELMETS THAT PROTECT", sub: "KYT, SMK & more — race-grade safety." },
  { img: h3, title: "FULL KIT, ONE PLACE", sub: "Jackets, gloves, boots & armor." },
  { img: h4, title: "ADVENTURE READY", sub: "Touring & off-road essentials." },
  { img: h5, title: "GEAR UP, GEAR PROPER", sub: "Trusted by riders across India." },
];

export function HeroCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="w-full bg-black">
      {/* Same aspect ratio (16:9) on mobile and desktop — no crop, just scaled */}
      <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
        {slides.map((s, idx) => (
          <div
            key={idx}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === idx ? 1 : 0 }}
            aria-hidden={i !== idx}
          >
            <img
              src={s.img}
              alt={s.title}
              className="w-full h-full object-contain bg-black"
              width={1920}
              height={1080}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end items-start p-[3%] md:p-[5%]">
              <h1 className="font-display text-white text-[6vw] leading-none mb-[1vw] drop-shadow-lg">
                {s.title}
              </h1>
              <p className="text-white/90 text-[2vw] mb-[2vw] max-w-[60%]">{s.sub}</p>
              <Link
                to="/products"
                className="bg-primary text-primary-foreground px-[2vw] py-[1vw] font-display text-[2vw] tracking-wider hover:bg-primary/90 transition rounded"
              >
                SHOP NOW
              </Link>
            </div>
          </div>
        ))}
        <div className="absolute bottom-[2%] left-1/2 -translate-x-1/2 flex gap-[1vw] z-10">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className="rounded-full transition-all"
              style={{
                width: i === idx ? "3vw" : "1vw",
                height: "1vw",
                minWidth: i === idx ? 24 : 8,
                minHeight: 8,
                backgroundColor: i === idx ? "var(--color-primary)" : "rgba(255,255,255,0.5)",
              }}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
