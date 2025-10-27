import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function Confidentialite() {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/">
                        <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">Confidentialité</h1>
                    </Link>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12 max-w-3xl">
                <h2 className="text-3xl font-bold mb-4">Confidentialité</h2>
                <p className="text-gray-700 mb-4">Cette page présente notre politique de confidentialité en français. Pour plus de détails, voir la page Politique de confidentialité.</p>
                <Link href="/privacy"><a className="text-blue-600">Voir la politique de confidentialité (en anglais)</a></Link>
            </main>

            <Footer />
        </div>
    );
}
