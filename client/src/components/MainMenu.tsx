import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "./ui/button";
import { APP_TITLE } from "@/const";
import { motion, AnimatePresence } from "framer-motion";

export default function MainMenu() {
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [themeColor, setThemeColor] = useState("#1d4ed8"); // Couleur par défaut

    // Animations pour le menu déroulant
    const menuAnimation = {
        initial: { opacity: 0, y: -5, scale: 0.95 },
        animate: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.2 }
        },
        exit: {
            opacity: 0,
            y: -5,
            scale: 0.95,
            transition: { duration: 0.15 }
        }
    };

    // Animation pour les liens du sous-menu
    const itemAnimation = {
        initial: { opacity: 0, x: -10 },
        animate: (index: number) => ({
            opacity: 1,
            x: 0,
            transition: { delay: index * 0.05, duration: 0.2 }
        })
    };

    const categories = {
        "International": [
            { href: "/international/europe", label: "Europe" },
            { href: "/international/ameriques", label: "Amériques" },
            { href: "/international/asie", label: "Asie-Pacifique" },
            { href: "/international/afrique", label: "Afrique" },
            { href: "/international/moyen-orient", label: "Moyen-Orient" },
        ],
        "Politique": [
            { href: "/politique/france", label: "France" },
            { href: "/politique/gouvernement", label: "Gouvernement" },
            { href: "/politique/parlement", label: "Parlement" },
            { href: "/politique/diplomatie", label: "Diplomatie" },
        ],
        "Économie": [
            { href: "/economie/entreprises", label: "Entreprises" },
            { href: "/economie/finance", label: "Finance" },
            { href: "/economie/emploi", label: "Emploi" },
            { href: "/economie/innovation", label: "Innovation" },
        ],
        "Experts": [
            { href: "/experts/analyses", label: "Analyses" },
            { href: "/experts/tribunes", label: "Tribunes" },
            { href: "/experts/interviews", label: "Interviews" },
            { href: "/experts/debats", label: "Débats" },
            { href: "/experts/chroniques", label: "Chroniques" },
        ],
        "La rédaction": [
            { href: "/redaction/direction", label: "Direction de la publication" },
            { href: "/redaction/redacteur-en-chef", label: "Rédaction en chef" },
            { href: "/redaction/secretariat", label: "Secrétariat de rédaction" },
            { href: "/redaction/journalistes", label: "Équipe de journalistes" },
            { href: "/redaction/correspondants", label: "Correspondants à l'étranger" },
            { href: "/redaction/photographes", label: "Photographes et médias" },
            { href: "/redaction/fact-checkers", label: "Cellule de vérification" },
            { href: "/redaction/specialistes", label: "Journalistes spécialisés" },
            { href: "/redaction/contributeurs", label: "Contributeurs réguliers" },
            { hr: true, label: "Nous contacter" },
            { href: "/redaction/proposer-sujet", label: "Proposer un sujet" },
            { href: "/redaction/contact-presse", label: "Contact presse" },
            { href: "/redaction/signaler-erreur", label: "Signaler une erreur" },
            { href: "/redaction/contact-lecteurs", label: "Service lecteurs" },
        ],
    };

    const links = [
        { href: "/international", label: "International", hasSubmenu: true },
        { href: "/politique", label: "Politique", hasSubmenu: true },
        { href: "/economie", label: "Économie", hasSubmenu: true },
        { href: "/societe", label: "Société" },
        { href: "/culture", label: "Culture" },
        { href: "/opinions", label: "Opinions" },
        { href: "/experts", label: "Experts", hasSubmenu: true },
        { href: "/redaction", label: "La rédaction", hasSubmenu: true },
    ];

    return (
        <nav className="bg-white border-b relative" style={{ "--theme-color": themeColor } as any}>
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <a className="text-xl font-bold" style={{ color: themeColor }}>{APP_TITLE}</a>
                    </Link>

                    <ul className="hidden md:flex items-center gap-6 text-sm text-gray-700">
                        {links.map((l) => (
                            <li key={l.href}
                                onMouseEnter={() => l.hasSubmenu && setActiveCategory(l.label)}
                                onMouseLeave={() => setActiveCategory(null)}
                            >
                                <Link href={l.href}>
                                    <a
                                        className="hover:text-[color:var(--theme-color)] transition py-2 inline-block"
                                        onFocus={() => l.hasSubmenu && setActiveCategory(l.label)}
                                        onBlur={(e) => {
                                            // Ne ferme le menu que si on ne passe pas à un élément enfant
                                            const related = e.relatedTarget as HTMLElement;
                                            if (!related?.closest(`li[data-category="${l.label}"]`)) {
                                                setActiveCategory(null);
                                            }
                                        }}
                                        role={l.hasSubmenu ? "button" : undefined}
                                        aria-expanded={l.hasSubmenu ? activeCategory === l.label : undefined}
                                        aria-controls={l.hasSubmenu ? `submenu-${l.label}` : undefined}
                                        onKeyDown={(e) => {
                                            if (l.hasSubmenu && (e.key === "Enter" || e.key === " ")) {
                                                e.preventDefault();
                                                setActiveCategory(activeCategory === l.label ? null : l.label);
                                            }
                                        }}
                                    >
                                        {l.label}
                                        {l.hasSubmenu && (
                                            <span className="ml-1" aria-hidden="true">▼</span>
                                        )}
                                    </a>
                                </Link>
                                {l.hasSubmenu && activeCategory === l.label && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -5, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -5, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute left-0 right-0 mt-2 bg-white shadow-lg border-t"
                                        style={{ zIndex: 50 }}
                                        id={`submenu-${l.label}`}
                                        role="menu"
                                        aria-label={`Sous-menu ${l.label}`}
                                    >
                                        <div className="container mx-auto px-4 py-6">
                                            <div className="grid grid-cols-3 gap-8">
                                                {categories[l.label as keyof typeof categories]?.map((item, index) => (
                                                    <motion.div
                                                        key={item.label}
                                                        initial={{ opacity: 0, x: -20 }}
                                                        animate={{
                                                            opacity: 1,
                                                            x: 0,
                                                            transition: { delay: index * 0.05 }
                                                        }}
                                                    >
                                                        {'hr' in item ? (
                                                            <div className="py-2 my-2 border-t border-gray-200">
                                                                <span className="text-sm font-semibold text-gray-500">{item.label}</span>
                                                            </div>
                                                        ) : (
                                                            <Link href={item.href!}>
                                                                <a
                                                                    className="hover:text-[color:var(--theme-color)] transition"
                                                                    role="menuitem"
                                                                    tabIndex={0}
                                                                >
                                                                    {item.label}
                                                                </a>
                                                            </Link>
                                                        )}
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex items-center gap-3">
                    <div className="hidden sm:block">
                        <input
                            aria-label="Recherche"
                            placeholder="Rechercher"
                            className="px-3 py-2 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-[color:var(--theme-color)]"
                        />
                    </div>

                    <Button asChild style={{ backgroundColor: themeColor }}>
                        <a href="/abonnement">S'abonner</a>
                    </Button>

                    {/* mobile menu toggle */}
                    <div className="md:hidden">
                        <details>
                            <summary
                                className="list-none"
                                role="button"
                                aria-expanded="false"
                                aria-controls="mobile-menu"
                                aria-label="Menu principal"
                            >
                                <Button variant="outline" size="icon">
                                    <span className="sr-only">Menu</span>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-16 6h16" />
                                    </svg>
                                </Button>
                            </summary>
                            <div
                                id="mobile-menu"
                                className="absolute right-0 w-48 py-2 mt-2 bg-white rounded-md shadow-xl z-50"
                                role="menu"
                            >
                                {links.map((l) => (
                                    <Link key={l.href} href={l.href}>
                                        <a
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                            role="menuitem"
                                            tabIndex={0}
                                        >
                                            {l.label}
                                        </a>
                                    </Link>
                                ))}
                            </div>
                        </details>
                    </div>
                </div>
            </div>
        </nav>
    );
}