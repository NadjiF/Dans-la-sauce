"use client";

import Link from "next/link";

const SECTIONS = [
  { titre: "Plats principaux", categorie: "Plat principal" },
  { titre: "Les bases", categorie: "Les bases" },
  { titre: "Sucré", categorie: "Sucré" },
  { titre: "Entrées", categorie: "Entrée" },
];

function normalise(str) {
  return str?.trim().toLowerCase() ?? "";
}

function RecetteCard({ recipe, strapiUrl }) {
  const titre = recipe.Titre || "Sans titre";
  const imageUrl = recipe.Image?.formats?.medium?.url || recipe.Image?.url;
  const fullImageUrl = imageUrl ? `${strapiUrl}${imageUrl}` : null;

  return (
    <div className="flex flex-col">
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
            <img
              src={fullImageUrl}
              alt={titre}
              className="w-full h-full object-cover absolute inset-0"
            />
          ) : (
            <div className="w-full h-44 bg-gray-200" />
          )}
        </div>
      </Link>
      <Link href={`/recette/${recipe.Slug}`}>
        <h3 className="font-black text-base text-gray-900 pt-3 pb-1 hover:text-[#518999] transition-colors">
          {titre}
        </h3>
      </Link>
    </div>
  );
}

export default function RecettesHero({ recipes, strapiUrl }) {
  const sectionsWithRecipes = SECTIONS.filter(({ categorie }) =>
    recipes.some((r) => normalise(r.Categorie) === normalise(categorie))
  );

  return (
    <section className="py-8 px-6 md:px-20" style={{ backgroundColor: "#F4F4F2" }}>
      <div className="max-w-7xl mx-auto">

        {sectionsWithRecipes.map(({ titre, categorie }, index) => {
          const sectionRecipes = recipes
            .filter((r) => normalise(r.Categorie) === normalise(categorie))
            .slice(0, 4);

          return (
            <div key={categorie}>

              {/* Première section : titre simple à gauche */}
              {index === 0 ? (
                <div className="flex items-center py-10">
    <div className="flex-grow border-t border-gray-300" />
    <h2
      className="mx-6 text-2xl md:text-3xl font-black"
      style={{ color: "#B08B6B" }}
    >
      {titre}
    </h2>
    <div className="flex-grow border-t border-gray-300" />
  </div>
              ) : (
                /* Sections suivantes : séparateur avec titre centré */
                <div className="flex items-center py-10">
                  <div className="flex-grow border-t border-gray-300" />
                  <h2
                    className="mx-6 text-2xl md:text-3xl font-black"
                    style={{ color: "#B08B6B" }}
                  >
                    {titre}
                  </h2>
                  <div className="flex-grow border-t border-gray-300" />
                </div>
              )}

              {/* Grille 4 recettes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {sectionRecipes.map((recipe) => (
                  <RecetteCard
                    key={recipe.id}
                    recipe={recipe}
                    strapiUrl={strapiUrl}
                  />
                ))}
              </div>

              {/* Voir tout centré sous chaque section */}
              <div className={`flex mt-6 ${index === 0 ? "justify-end" : "justify-center"}`}>
                <Link
                  href={`/recettes?cat=${encodeURIComponent(categorie)}`}
                  className="text-xs font-bold uppercase tracking-widest transition-all duration-200"
                  style={{ color: "#518999" }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  Voir tout →
                </Link>
              </div>

            </div>
          );
        })}

        {/* Bouton toutes les recettes */}
        <div className="flex justify-center pt-12">
          <Link
            href="/recettes"
            className="font-black uppercase tracking-widest px-12 py-4 rounded-full transition-all duration-200"
            style={{
              border: "2px solid #1a1a1a",
              color: "#1a1a1a",
              backgroundColor: "white",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#518999";
              e.currentTarget.style.borderColor = "#518999";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.borderColor = "#1a1a1a";
              e.currentTarget.style.color = "#1a1a1a";
            }}
          >
            Toutes les recettes
          </Link>
        </div>

      </div>
    </section>
  );
}
