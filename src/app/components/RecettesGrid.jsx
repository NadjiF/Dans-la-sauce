"use client";


import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";


const CATEGORIES = ["Entrée", "Plat principal", "Sucré", "Les bases"];

function normalise(str) {
  return str?.trim().toLowerCase() ?? "";
}

export default function RecettesGrid({ recipes, strapiUrl, initialFilter }) {
  const searchParams = useSearchParams();
  const cat = searchParams.get("cat");
  const search = searchParams.get("search");

  const [activeFilter, setActiveFilter] = useState(cat || initialFilter || null);

  useEffect(() => {
    setActiveFilter(cat || null);
  }, [cat]);

  const filtered = recipes.filter((r) => {
    const matchCat = activeFilter ? normalise(r.Categorie) === normalise(activeFilter) : true;
    const matchSearch = search ? r.Titre?.toLowerCase().includes(search.toLowerCase()) : true;
    return matchCat && matchSearch;
  });

  return (
    <section className="py-16 px-6 md:px-20" style={{ backgroundColor: "#F4F4F2" }}>
      <div className="max-w-7xl mx-auto">

        {/* Titre */}
        <h1 className="text-5xl font-black mb-8" style={{ color: "#B08B6B" }}>
          Les recettes
        </h1>

        {/* Filtres — texte seul */}
        <div className="flex flex-wrap gap-10 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(activeFilter === cat ? null : cat)}
              className="text-xs font-bold uppercase tracking-widest transition-all duration-200"
              style={{
                background: "none",
                border: "none",
                color: activeFilter === cat ? "#518999" : "#1a1a1a",
                cursor: "pointer",
                padding: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#518999";
              }}
              onMouseLeave={(e) => {
                if (activeFilter !== cat) {
                  e.currentTarget.style.color = "#1a1a1a";
                }
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grille */}
        {filtered.length === 0 ? (
          <p className="text-gray-500 italic">Aucune recette dans cette catégorie.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((recipe) => {
              const titre = recipe.Titre || "Sans titre";
              const imageUrl =
                recipe.Image?.formats?.medium?.url || recipe.Image?.url;
              const fullImageUrl = imageUrl ? `${strapiUrl}${imageUrl}` : null;

              return (
                <div key={recipe.id} className="flex flex-col">
                  {/* Photo */}
                  <Link
                    href={`/recette/${recipe.Slug}`}
                    className="overflow-hidden hover:scale-[1.03] transition-all duration-300"
                    style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = "0 8px 24px rgba(81,137,153,0.25)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.08)";
                    }}
                  >
                    <div className="relative h-44">
                      {fullImageUrl ? (
                       <img src={fullImageUrl} alt={titre} className="w-full h-full object-cover absolute inset-0" />
                      ) : (
                        <div className="w-full h-44 bg-gray-200" />
                      )}
                      <span
                        className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full"
                        style={{ backgroundColor: "#EAF2E3", color: "#5A7A3A" }}
                      >
                        {recipe.Categorie?.trim() || "Recette"}
                      </span>
                    </div>
                  </Link>

                  {/* Titre en dessous */}
                  <Link href={`/recette/${recipe.Slug}`}>
                    <h2 className="font-black text-base text-gray-900 pt-3 pb-1 hover:text-[#518999] transition-colors">
                      {titre}
                    </h2>
                  </Link>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
