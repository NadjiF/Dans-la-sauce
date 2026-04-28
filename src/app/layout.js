import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "../app/components/Navbar";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

// === SEO GLOBAL ===
export const metadata = {
  title: {
    default: "Dans la sauce — Blog cuisine de dernière minute",
    template: "%s | Dans la sauce", // Ex: "Tajine d'automne | Dans la sauce"
  },
  description:
    "Des recettes simples, rapides et savoureuses pour tous les jours. Pas besoin d'être un chef pour se régaler.",
  keywords: [
    "recettes",
    "cuisine",
    "blog cuisine",
    "recettes faciles",
    "cuisine rapide",
  ],
  authors: [{ name: "Dans la sauce" }],
  creator: "Dans la sauce",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Dans la sauce",
    title: "Dans la sauce — Blog cuisine de dernière minute",
    description:
      "Des recettes simples, rapides et savoureuses pour tous les jours.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dans la sauce — Blog cuisine de dernière minute",
    description:
      "Des recettes simples, rapides et savoureuses pour tous les jours.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${jakarta.variable} font-sans ...`}>
        <Navbar />
        <main className="flex-grow">{children}</main>
      </body>
    </html>
  );
}
