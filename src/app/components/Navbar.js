"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const checkLogin = () => {
    const username = localStorage.getItem("username");
    const jwt = localStorage.getItem("jwt");
    setUser(username && jwt ? username : null);
  };

  useEffect(() => {
    checkLogin();
    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("username");
    setUser(null);
    window.dispatchEvent(new Event("storage"));
    alert("Vous avez été déconnecté 👋");
    router.push("/");
  };

  return (
    <>
      {/* ===== MENU — sticky, reste en haut au scroll ===== */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between gap-6">
          {/* GAUCHE : Navigation */}
          <nav className="flex items-center gap-6">
            <Link
              href="/recettes"
              className="text-xs font-bold uppercase tracking-widest text-gray-600 hover:text-gray-900 transition"
            >
              Toutes les recettes
            </Link>

            {/* Dropdown catégories */}
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-gray-600 hover:text-gray-900 transition"
              >
                Catégories
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {menuOpen && (
                <div className="absolute top-8 left-0 bg-white border border-gray-200 rounded-xl shadow-lg py-2 w-48 z-50">
                  <Link
                    href="/recettes?cat=Entrée"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setMenuOpen(false)}
                  >
                    Entrées
                  </Link>
                  <Link
                    href="/recettes?cat=Plat principal"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setMenuOpen(false)}
                  >
                    Plats principaux
                  </Link>
                  <Link
                    href="/recettes?cat=Sucré"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setMenuOpen(false)}
                  >
                    Sucré
                  </Link>
                  <Link
                    href="/recettes?cat=Les bases"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setMenuOpen(false)}
                  >
                    Les bases
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="#contact"
              className="text-xs font-bold uppercase tracking-widest text-gray-600 hover:text-gray-900 transition"
            >
              Nous contacter
            </Link>
          </nav>

          {/* CENTRE : Barre de recherche */}
          <div className="flex items-center border border-gray-300 rounded-full px-4 py-1.5 gap-2 w-full max-w-xs hover:border-gray-400 transition">
            <input
              type="text"
              placeholder="Rechercher"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && search.trim()) {
                  router.push(
                    `/recettes?search=${encodeURIComponent(search.trim())}`,
                  );
                  setSearch("");
                  setMenuOpen(false);
                }
              }}
              className="bg-transparent text-sm outline-none w-full text-gray-700 placeholder-gray-400"
            />
            <svg
              className="w-4 h-4 text-gray-400 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
              />
            </svg>
          </div>

          {/* DROITE : Connexion */}
          <div className="flex items-center gap-4 shrink-0">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-gray-700 text-xs font-bold uppercase tracking-widest">
                  Chef {user} 👨‍🍳
                </span>
                <button
                  onClick={handleLogout}
                  className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-gray-900 transition"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <Link
                href="/connexion"
                className="text-xs font-bold uppercase tracking-widest text-gray-600 hover:text-gray-900 transition"
              >
                Connexion
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ===== LOGO — défile avec la page ===== */}
      <div className="bg-white border-b border-gray-100 flex items-center justify-center py-1">
        <Link href="/">
          <Image
            src="/logo.jpg"
            alt="Dans la sauce"
            width={1024}
            height={559}
            className="h-44 w-auto"
          />
        </Link>
      </div>
    </>
  );
}
