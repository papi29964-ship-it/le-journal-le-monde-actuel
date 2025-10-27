import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function CGV() {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/">
                        <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">Conditions générales</h1>
                    </Link>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12 max-w-3xl">
                <h2 className="text-3xl font-bold mb-4">Conditions générales de vente (CGV)</h2>
                <p className="text-gray-700 mb-4">Informations sur les conditions générales liées aux services payants ou aux abonnements.</p>
            </main>

            <Footer />
        </div>
    );
}
