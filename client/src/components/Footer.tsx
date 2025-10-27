import { Link } from "wouter";

export default function Footer() {
    const sections = [
        {
            title: "Le journal",
            links: [
                { href: "/a-propos", label: "Qui sommes-nous" },
                { href: "/redaction", label: "La rédaction" },
                { href: "/ethique", label: "Charte éditoriale" },
                { href: "/contact", label: "Contactez-nous" },
            ],
        },
        {
            title: "Nos contenus",
            links: [
                { href: "/abonnement", label: "S'abonner" },
                { href: "/newsletter", label: "Newsletter" },
                { href: "/archives", label: "Archives" },
                { href: "/flux-rss", label: "Flux RSS" },
            ],
        },
        {
            title: "Mentions légales",
            links: [
                { href: "/mentions-legales", label: "Mentions légales" },
                { href: "/confidentialite", label: "Confidentialité" },
                { href: "/cgv", label: "CGV" },
                { href: "/cookies", label: "Cookies" },
            ],
        },
        {
            title: "Suivez-nous",
            links: [
                { href: "https://twitter.com/lemondeactuel", label: "Twitter", external: true },
                { href: "https://facebook.com/lemondeactuel", label: "Facebook", external: true },
                { href: "https://instagram.com/lemondeactuel", label: "Instagram", external: true },
            ],
        },
    ];

    return (
        <footer className="bg-gray-900 text-gray-400 py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {sections.map((section) => (
                        <div key={section.title}>
                            <h4 className="text-white font-bold mb-4">{section.title}</h4>
                            <nav className="space-y-2">
                                {section.links.map((link) =>
                                    ("external" in link && link.external) ? (
                                        <a
                                            key={link.href}
                                            href={link.href}
                                            className="block hover:text-white transition"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {link.label}
                                        </a>
                                    ) : (
                                        <Link key={link.href} href={link.href}>
                                            <a className="block hover:text-white transition">{link.label}</a>
                                        </Link>
                                    )
                                )}
                            </nav>
                        </div>
                    ))}
                </div>
                <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                    <p className="text-sm">© {new Date().getFullYear()} Le Monde Actuel - Tous droits réservés</p>
                </div>
            </div>
        </footer>
    );
}
