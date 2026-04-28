import Link from "next/link";
import Comments from "@/app/components/Comments";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

async function getRecipeBySlug(slug) {
  const res = await fetch(
    `${STRAPI_URL}/api/recettes?filters[Slug][$eq]=${slug}&populate=*`,
    { next: { revalidate: 3600 } },
  );
  if (!res.ok) return null;
  const json = await res.json();
  return json.data[0];
}

function getRichText(blocks) {
  if (!blocks) return "";
  return blocks
    .map((block) => block.children.map((child) => child.text).join(""))
    .join("\n");
}

// === SEO DYNAMIQUE ===
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) return { title: "Recette introuvable" };

  const titre = recipe.Titre || "Recette";
  const imageUrl = recipe.Image?.formats?.medium?.url || recipe.Image?.url;
  const fullImageUrl = imageUrl ? `${STRAPI_URL}${imageUrl}` : null;
  const ingredients = getRichText(recipe.Ingredients)
    .split("\n")
    .filter((l) => l.trim())
    .slice(0, 3)
    .join(", ");
  const description = ingredients
    ? `Recette de ${titre} : ${ingredients}...`
    : `Découvrez la recette ${titre} sur Dans la sauce.`;

  return {
    title: titre,
    description,
    openGraph: {
      title: titre,
      description,
      type: "article",
      locale: "fr_FR",
      siteName: "Dans la sauce",
      ...(fullImageUrl && {
        images: [{ url: fullImageUrl, width: 750, height: 500, alt: titre }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: titre,
      description,
      ...(fullImageUrl && { images: [fullImageUrl] }),
    },
  };
}

export default async function RecipePage({ params }) {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);

  if (!recipe) {
    return (
      <div className="p-10 text-center text-gray-500">
        Recette introuvable 😢
      </div>
    );
  }

  const titre = recipe.Titre || "Sans titre";
  const imageUrl = recipe.Image?.url;
  const fullImageUrl = imageUrl ? `${STRAPI_URL}${imageUrl}` : null;
  const categorie = recipe.Categorie?.trim() || null;
  const temps = recipe.Temps?.trim() || null;

  const ingredients = getRichText(recipe.Ingredients)
    .split("\n")
    .filter((l) => l.trim());
  const etapes = getRichText(recipe.Etapes)
    .split("\n")
    .filter((l) => l.trim());

  const mid = Math.ceil(ingredients.length / 2);
  const ingredientsCol1 = ingredients.slice(0, mid);
  const ingredientsCol2 = ingredients.slice(mid);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: titre,
    author: { "@type": "Organization", name: "Dans la sauce" },
    recipeIngredient: ingredients,
    recipeInstructions: etapes.map((etape, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: etape,
    })),
    ...(fullImageUrl && { image: fullImageUrl }),
  };

  return (
    <article
      className="min-h-screen font-sans"
      style={{ backgroundColor: "#F4F4F2" }}
    >
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ===== SECTION PRINCIPALE ===== */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12 items-start">
        {/* IMAGE */}
        <div
          className="relative overflow-hidden h-[480px] bg-gray-100"
          style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
        >
          {fullImageUrl ? (
            <img
              src={fullImageUrl}
              alt={titre}
              className="w-full h-full object-cover absolute inset-0"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              Pas d'image
            </div>
          )}
        </div>

        {/* INFOS */}
        <div className="flex flex-col gap-6 pt-4">
          {/* Titre + bouton retour */}
          <div className="flex items-start justify-between gap-4">
            <h1
              className="text-4xl md:text-5xl font-black leading-tight"
              style={{ color: "#B08B6B" }}
            >
              {titre}
            </h1>
            <Link
              href="/recettes"
              className="shrink-0 w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-500 hover:border-[#8CA05D] hover:text-[#8CA05D] transition"
              title="Retour"
            >
              ←
            </Link>
          </div>

          <hr className="border-gray-200" />

          {/* Badge catégorie + temps */}
          <div className="flex items-center gap-4 flex-wrap">
            {categorie && (
              <span className="border border-gray-800 text-gray-800 text-sm font-semibold px-4 py-1.5 rounded-full">
                {categorie}
              </span>
            )}
            {temps && (
              <span className="flex items-center gap-2 text-gray-500 text-sm">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" strokeWidth="2" />
                  <path strokeLinecap="round" strokeWidth="2" d="M12 6v6l4 2" />
                </svg>
                {temps}
              </span>
            )}
          </div>

          <hr className="border-gray-200" />

          {/* Ingrédients */}
          <div>
            <h2
              className="text-2xl font-black mb-4"
              style={{ color: "#8CA05D" }}
            >
              Ingrédients
            </h2>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2">
              <ul className="space-y-2">
                {ingredientsCol1.map((ing, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-gray-700 text-sm"
                  >
                    <span className="text-gray-400 mt-1">•</span>
                    {ing}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {ingredientsCol2.map((ing, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-gray-700 text-sm"
                  >
                    <span className="text-gray-400 mt-1">•</span>
                    {ing}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bouton plus de recettes */}
          <div className="mt-4">
            <Link
              href="/recettes"
              className="inline-block font-black uppercase tracking-widest px-8 py-3 rounded-full transition text-sm border-2 border-gray-900 text-gray-900 bg-white hover:bg-[#518999] hover:border-[#518999] hover:text-white"
            >
              Plus de recettes
            </Link>
          </div>
        </div>
      </section>

      {/* ===== ÉTAPES ===== */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-black mb-8" style={{ color: "#B08B6B" }}>
          Les étapes
        </h2>
        <div
          className="bg-white p-8 md:p-12 max-w-2xl space-y-6"
          style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
        >
          {etapes.map((etape, i) => (
            <p key={i} className="text-gray-700 leading-relaxed">
              {etape}
            </p>
          ))}
        </div>
      </section>

      {/* ===== COMMENTAIRES ===== */}
      <Comments recipeId={recipe.documentId} />

      {/* ===== FOOTER ===== */}
      <footer className="bg-white py-12 px-10 md:px-20 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-16 divide-y md:divide-y-0 md:divide-x divide-gray-300">
          <span
            className="font-black text-2xl pb-8 md:pb-0 md:pr-16"
            style={{ color: "#518999" }}
          >
            Dans la sauce
          </span>
          <div className="flex flex-col items-center gap-3 py-8 md:py-0 md:px-16">
            <span className="text-gray-600 font-semibold text-sm uppercase tracking-widest">
              Sur les réseaux
            </span>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-red-500 transition"
              aria-label="Pinterest"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
              </svg>
            </a>
          </div>
          <div
            className="flex flex-col items-center gap-3 pt-8 md:pt-0 md:pl-16"
            id="contact"
          >
            <span className="text-gray-600 font-semibold text-sm uppercase tracking-widest">
              Contact
            </span>
            <a
              href="mailto:tonmail@gmail.com"
              className="text-gray-500 hover:text-gray-800 transition flex items-center gap-2 text-sm font-medium"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              tonmail@gmail.com
            </a>
          </div>
        </div>
        <p className="text-center text-gray-400 text-xs mt-8">
          © 2026 Dans la sauce - Tous droits réservés
        </p>
      </footer>
    </article>
  );
}
