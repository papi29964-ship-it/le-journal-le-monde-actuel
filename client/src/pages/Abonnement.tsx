import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function Abonnement() {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/">
                        <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">Abonnement</h1>
                    </Link>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12 max-w-3xl">
                <h2 className="text-3xl font-bold mb-4">S'abonner</h2>
                <p className="text-gray-700 mb-4">Pour vous abonner, contactez notre service d'abonnement ou inscrivez-vous à la newsletter.</p>
                <Link href="/newsletter"><a className="text-blue-600">S'inscrire à la newsletter</a></Link>
            </main>

            <Footer />
        </div>
    );
}
