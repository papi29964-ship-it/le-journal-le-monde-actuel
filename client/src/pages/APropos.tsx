import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function APropos() {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/">
                        <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">À propos</h1>
                    </Link>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12 max-w-3xl">
                <h2 className="text-3xl font-bold mb-4">Qui sommes-nous</h2>
                <p className="text-gray-700 mb-4">Le Monde Actuel est un journal en ligne indépendant dédié à l'information de qualité. Nous publions des enquêtes, analyses et reportages rédigés par notre équipe éditoriale.</p>
                <Link href="/about">
                    <a className="text-blue-600">Voir la page « About » (duplicate)</a>
                </Link>
            </main>

            <Footer />
        </div>
    );
}
