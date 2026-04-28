import RecettesGrid from "../components/RecettesGrid";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

export const metadata = {
  title: "Les recettes",
  description:
    "Toutes les recettes du blog Dans la sauce — simples, rapides et savoureuses.",
};

async function getAllRecipes() {
  const res = await fetch(
    `${STRAPI_URL}/api/recettes?populate=*&pagination[pageSize]=100`,
    { next: { revalidate: 3600 } },
  );
  if (!res.ok) throw new Error("Erreur Strapi");
  const json = await res.json();
  return json.data;
}

export default async function RecettesPage({ searchParams }) {
  const cat = (await searchParams)?.cat || null;
  let recipes = [];
  try {
    recipes = await getAllRecipes();
  } catch (error) {
    console.error(error);
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F4F4F2" }}>
      <RecettesGrid
        recipes={recipes}
        strapiUrl={STRAPI_URL}
        initialFilter={cat}
      />

      {/* FOOTER */}
      <footer className="bg-white py-12 px-10 md:px-20 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-16 divide-y md:divide-y-0 md:divide-x divide-gray-300">
          <span
            className="font-black text-2xl pb-8 md:pb-0 md:pr-16"
            style={{ color: "#B08B6B" }}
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
    </div>
  );
}
