import { Link } from "wouter";

export default function Privacy() {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/">
                        <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">Politique de confidentialité</h1>
                    </Link>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12 max-w-3xl">
                <h2 className="text-3xl font-bold mb-4">Politique de confidentialité</h2>

                <p className="text-gray-700 mb-4">Nous respectons votre vie privée. Cette page décrit quelles données nous collectons, pourquoi et comment elles sont utilisées.</p>

                <section className="mb-6">
                    <h3 className="text-xl font-semibold mb-2">Données collectées</h3>
                    <p className="text-gray-700">Exemples : adresses e-mail pour la newsletter, données de compte pour les éditeurs, cookies de session pour l'authentification et l'expérience utilisateur.</p>
                </section>

                <section className="mb-6">
                    <h3 className="text-xl font-semibold mb-2">Utilisation</h3>
                    <p className="text-gray-700">Nous utilisons les données pour l'authentification, l'envoi de newsletters (avec consentement) et l'amélioration du service. Nous ne revendons pas vos données.</p>
                </section>

                <section className="mb-6">
                    <h3 className="text-xl font-semibold mb-2">Cookies</h3>
                    <p className="text-gray-700">Le site utilise des cookies nécessaires au fonctionnement et des cookies analytics (avec opt-out si applicable).</p>
                </section>

                <div className="mt-8">
                    <Link href="/contact">
                        <a className="text-blue-600">Contactez-nous pour toute question sur la vie privée</a>
                    </Link>
                </div>
            </main>
        </div>
    );
}
