"use client";

import { useState, useEffect } from "react";

export default function Comments({ recipeId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [user, setUser] = useState(null);

  // 1. Charger les commentaires
  // 1. Charger les commentaires (VERSION DEBUG)
  useEffect(() => {
    const username = localStorage.getItem("username");
    if (username) setUser(username);

    console.log("🧐 ID RECETTE REÇU :", recipeId);

    // 👇 LA CORRECTION EST ICI : on filtre sur [documentId] car recipeId est un code (ama0...)
    fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/commentaires?filters[recette][documentId][$eq]=${recipeId}&populate=users_permissions_user`,
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("📦 RÉPONSE API :", data);
        setComments(data.data || []);
      })
      .catch((err) => console.error(err));
  }, [recipeId]);

  // 2. Envoyer un commentaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("jwt");

    // On n'envoie PAS l'utilisateur, le backend le prend du token
    if (!token) return alert("Connectez-vous !");

    try {
      const res = await fetch("http://localhost:1337/api/commentaires", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          data: {
            contenu: newComment,
            recette: recipeId, // Doit être le Document ID (ex: "ama0...")
          },
        }),
      });

      if (res.ok) {
        window.location.reload();
      } else {
        const error = await res.json();
        alert("Erreur : " + JSON.stringify(error));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="mt-16 border-t border-sauce-accent/10 pt-10">
      <h3 className="font-serif text-2xl text-sauce-accent mb-8">
        Commentaires ({comments.length})
      </h3>

      <div className="space-y-6 mb-12">
        {comments.length === 0 ? (
          <p className="text-gray-400 italic text-sm">
            Soyez le premier à donner votre avis !
          </p>
        ) : (
          comments.map((com) => {
            // 👇 CORRECTION 3 : On crée un raccourci pour lire l'auteur plus facilement
            // Strapi v5 met parfois les relations directes ou imbriquées, on gère les deux cas
            const authorData =
              com.users_permissions_user ||
              com.attributes?.users_permissions_user?.data?.attributes;
            const authorName = authorData?.username || "Anonyme";

            return (
              <div
                key={com.id || com.documentId}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-sauce-bg rounded-full flex items-center justify-center text-xs font-bold text-sauce-accent uppercase">
                    {authorName.charAt(0)}
                  </div>
                  <span className="font-bold text-sm text-sauce-accent">
                    {authorName}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {com.contenu || com.attributes?.contenu}
                </p>
              </div>
            );
          })
        )}
      </div>

      {/* FORMULAIRE */}
      {user ? (
        <form onSubmit={handleSubmit} className="bg-sauce-bg/30 p-6 rounded-xl">
          <label className="block text-xs font-bold uppercase tracking-widest text-sauce-accent mb-2">
            Écrire en tant que {user}
          </label>
          <textarea
            className="w-full p-4 rounded-lg border border-sauce-accent/20 focus:outline-none focus:ring-2 focus:ring-sauce-accent text-sm mb-4"
            rows="3"
            placeholder="Votre avis..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            required
          ></textarea>
          <button className="bg-sauce-accent text-white px-6 py-2 rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-opacity-90 transition">
            Envoyer
          </button>
        </form>
      ) : (
        <div className="bg-gray-50 p-6 rounded-xl text-center">
          <p className="text-gray-500 text-sm mb-4">
            Connectez-vous pour rejoindre la discussion.
          </p>
          <a
            href="/connexion"
            className="text-sauce-accent font-bold underline"
          >
            Se connecter
          </a>
        </div>
      )}
    </div>
  );
}
