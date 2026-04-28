"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

const SLIDES = [
  {
    title: "Inspirations du quotidien",
    text: "Des recettes simples, rapides et savoureuses pour tous les jours. Pas besoin d'être un chef pour se régaler — juste un peu d'envie et les bons ingrédients.",
    image: "/inspiration-cuisine.jpg",
  },
  {
    title: "Recettes de saison",
    text: "Profitez des meilleurs produits du moment. Cuisiner de saison c'est meilleur, moins cher et plus respectueux de l'environnement.",
    image: "/inspiration.jpg",
  },
  {
    title: "Recettes express",
    text: "Pas le temps de cuisiner ? Ces recettes se préparent en moins de 20 minutes. Rapide, bon, efficace.",
    image: "/inspiration-express.jpg",
  },
  {
    title: "Anti-gaspi",
    text: "Cuisinez malin avec les restes de votre frigo. Zéro déchet, 100% saveurs. Parce que bien manger ne devrait pas coûter la planète.",
    image: "/inspiration-antigaspi.jpg",
  },
];

export default function InspirationCarousel() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => goTo((current + 1) % SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, [current]);

  const goTo = (index) => {
    setFading(true);
    setTimeout(() => {
      setCurrent(index);
      setFading(false);
    }, 300);
  };

  const prev = () => goTo((current - 1 + SLIDES.length) % SLIDES.length);
  const next = () => goTo((current + 1) % SLIDES.length);

  return (
    <section className="py-16 px-6 md:px-20" style={{ backgroundColor: "#2b2b2b" }}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-center">

        {/* TEXTE — 1/3 */}
        <div
          className="transition-opacity duration-300"
          style={{ opacity: fading ? 0 : 1 }}
        >
          <h2
            className="text-3xl md:text-4xl font-black mb-4 leading-tight"
            style={{ color: "#8CA05D" }}
          >
            {SLIDES[current].title}
          </h2>
          <p className="text-gray-300 leading-relaxed mb-8">
            {SLIDES[current].text}
          </p>

          {/* Navigation */}
          <div className="flex items-center gap-4">
            <button
              onClick={prev}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ border: "1px solid #555", color: "#aaa" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#8CA05D";
                e.currentTarget.style.color = "#8CA05D";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#555";
                e.currentTarget.style.color = "#aaa";
              }}
            >
              ←
            </button>

            {/* Points */}
            <div className="flex gap-2">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: i === current ? "#8CA05D" : "#555",
                    transform: i === current ? "scale(1.3)" : "scale(1)",
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ border: "1px solid #555", color: "#aaa" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#8CA05D";
                e.currentTarget.style.color = "#8CA05D";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#555";
                e.currentTarget.style.color = "#aaa";
              }}
            >
              →
            </button>
          </div>
        </div>

        {/* IMAGE — 2/3 */}
        <div
          className="md:col-span-2 rounded-xl overflow-hidden transition-opacity duration-300"
          style={{ opacity: fading ? 0 : 1, height: "320px" }}
        >
       <div className="relative w-full h-full">
  <Image src={SLIDES[current].image} alt={SLIDES[current].title} fill className="object-cover" />
</div>
        </div>

      </div>
    </section>
  );
}
