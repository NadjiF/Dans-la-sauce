import Link from "next/link";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

async function getRecetteEnAvant() {
  const res = await fetch(
    `${STRAPI_URL}/api/recettes?filters[EnAvant][$eq]=true&populate=*&pagination[limit]=1`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return null;
  const json = await res.json();
  return json.data[0] || null;
}

export default async function WelcomeSection() {
  const recette = await getRecetteEnAvant();

  const titre = recette?.Titre || "Découvrez nos recettes";
  const imageUrl = recette?.Image?.formats?.large?.url || recette?.Image?.url;
  const fullImageUrl = imageUrl ? `${STRAPI_URL}${imageUrl}` : null;
  const slug = recette?.Slug || null;

  return (
    <section className="px-6 md:px-20 py-12" style={{ backgroundColor: "#2b2b2b" }}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* GAUCHE : Recette du moment */}
        <div>
          {/* Photo */}
          <div className="relative overflow-hidden h-72 md:h-80" style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}>
            {fullImageUrl ? (
              <img src={fullImageUrl} alt={titre} className="w-full h-full object-cover absolute inset-0" />
            ) : (
              <div className="w-full h-full bg-gray-300" />
            )}
            {/* Dégradé */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65), transparent)" }} />
            {/* Badge */}
            <span
              className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full"
              style={{ backgroundColor: "#EAF2E3", color: "#5A7A3A" }}
            >
              Recette du moment
            </span>
            {/* Titre dans la photo */}
            <h2 className="absolute bottom-3 left-3 right-3 font-black text-white text-xl leading-tight">
              {titre}
            </h2>
          </div>

          {/* Lien en dessous à droite */}
          {slug && (
            <div className="flex justify-end mt-3">
              <Link
                href={`/recette/${slug}`}
                className="text-xs font-bold uppercase tracking-widest underline transition-colors duration-200 hover:text-[#8CA05D]"
                style={{ color: "#518999" }}
              >
                Voir la recette →
              </Link>
            </div>
          )}
        </div>

        {/* DROITE : Texte de bienvenue */}
        <div>
          
          <h1 className="font-black text-2xl md:text-3xl text-white mb-6 leading-tight">
            Bienvenue dans la sauce !
          </h1>
          <div className="text-gray-300 text-sm leading-relaxed space-y-4">
            <p>
              Ici, on cuisine ce qu'on aime. De bons petits plats qui font plaisir, qui respectent les saisons, le portefeuille et le contenu du frigo.
            </p>
            <p>Le concept tient en trois idées simples :</p>
            <p>
              Des recettes de saison, parce que cuisiner avec ce que la nature offre au bon moment, c'est meilleur, moins cher, et ça permet de varier toute l'année sans jamais tourner en rond.
            </p>
            <p>
              Des recettes express, pour les soirs où on n'a pas le temps de passer trois heures derrière les fourneaux mais qu'on refuse quand même de manger des pâtes au beurre (encore).
            </p>
            <p>
              Des recettes anti-gaspi, parce que rien ne se perd en cuisine, que ce soit pour un bouillon, un gratin ou un plat en sauce. C'est souvent là, d'ailleurs, que naissent les meilleures idées.
            </p>
            <p className="font-bold text-white">
              Bref, on met les mains dans la sauce et on y prend goût.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
