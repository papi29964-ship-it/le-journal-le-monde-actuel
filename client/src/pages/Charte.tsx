import { Link } from "wouter";

export default function Charte() {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/">
                        <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">Charte éditoriale</h1>
                    </Link>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12 max-w-3xl">
                <h2 className="text-3xl font-bold mb-4">Charte éditoriale</h2>

                <section className="mb-8">
                    <h3 className="text-xl font-semibold mb-2">Mission et angle éditorial</h3>
                    <p className="text-gray-700">Notre mission est de fournir une information fiable, vérifiée et accessible. Nous couvrons l'actualité nationale et internationale, les enjeux politiques, économiques, sociaux, ainsi que des dossiers et enquêtes approfondies.</p>
                </section>

                <section className="mb-8">
                    <h3 className="text-xl font-semibold mb-2">Vérification des sources</h3>
                    <ul className="list-disc ml-5 text-gray-700">
                        <li>Toute information publiée doit être sourcée et, lorsque possible, confirmée par au moins une source indépendante.</li>
                        <li>Les communiqués et dépêches d'agence sont clairement identifiés.</li>
                        <li>Les contributions citoyennes sont modérées et vérifiées avant publication.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h3 className="text-xl font-semibold mb-2">Politique de rectification</h3>
                    <p className="text-gray-700">Si une erreur est constatée, nous la corrigeons rapidement et publions une note de rectification visible. Nous indiquons la nature de la correction et la date de modification.</p>
                </section>

                <section className="mb-8">
                    <h3 className="text-xl font-semibold mb-2">Publireportages et contenus sponsorisés</h3>
                    <p className="text-gray-700">Tout contenu sponsorisé est labellisé de manière claire ("Publireportage", "Sponsorisé"). Nous conservons une séparation stricte entre rédaction et partenariats commerciaux.</p>
                </section>

                <section className="mb-8">
                    <h3 className="text-xl font-semibold mb-2">Multimédia</h3>
                    <p className="text-gray-700">Les photos, vidéos et infographies sont accompagnées de crédits. Les ressources externes (podcasts, vidéos externes) sont intégrées avec indication de la source.</p>
                </section>

                <section className="mb-8">
                    <h3 className="text-xl font-semibold mb-2">Contact et signalement</h3>
                    <p className="text-gray-700">Pour signaler une erreur ou soumettre une correction : utilisez la page Contact ou écrivez à <a href="mailto:contact@example.com" className="text-blue-600">contact@example.com</a>. Nous répondons dans les meilleurs délais.</p>
                </section>

                <div className="mt-8">
                    <Link href="/">
                        <a className="text-blue-600">Retour à l'accueil</a>
                    </Link>
                </div>
            </main>
        </div>
    );
}
