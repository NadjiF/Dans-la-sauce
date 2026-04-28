"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

export default function InscriptionPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${STRAPI_URL}/api/auth/local/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok)
        throw new Error(data.error?.message || "Une erreur est survenue");

      alert("Inscription réussie ! Bienvenue dans la sauce 🍝");
      router.push("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ backgroundColor: "#F4F4F2" }}
    >
      <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm w-full max-w-md border border-gray-200">
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black mb-2" style={{ color: "#B08B6B" }}>
            Rejoignez la brigade
          </h1>
          <p className="text-gray-500 text-sm">
            Créez votre compte pour commenter et sauvegarder vos recettes.
          </p>
        </div>

        {/* Erreur */}
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
              Pseudo
            </label>
            <input
              type="text"
              name="username"
              required
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none transition"
              placeholder="Chef Gus"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none transition"
              placeholder="gign@cuisine.fr"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              name="password"
              required
              minLength={6}
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none transition"
              placeholder="••••••••"
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full text-white font-black py-4 rounded-lg uppercase tracking-widest transition disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "#8CA05D" }}
          >
            {loading ? "Chargement..." : "S'inscrire"}
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-500">
          Déjà un compte ?{" "}
          <Link
            href="/connexion"
            className="font-bold hover:underline"
            style={{ color: "#518999" }}
          >
            Se connecter
          </Link>
        </div>
      </div>
    </div>
  );
}
