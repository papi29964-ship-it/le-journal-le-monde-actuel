import React from 'react';
import { Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Globe, Briefcase, BookOpen, Film, Heart } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import { Breadcrumb } from "@/components/ui/breadcrumb-simple";
import { CategorySkeleton } from "@/components/ui/category-skeleton";

const ICON_MAP: Record<string, any> = {
    politique: Globe,
    economie: Briefcase,
    culture: BookOpen,
    sport: Film,
    sante: Heart,
};

export default function Categories() {
    const { data: categories, isLoading } = trpc.categories.list.useQuery();

    const fallback = [
        { id: 1, name: 'Politique', slug: 'politique', description: 'Actualités politiques nationales et internationales' },
        { id: 2, name: 'Économie', slug: 'economie', description: 'Analyses économiques et financières' },
        { id: 3, name: 'Culture', slug: 'culture', description: 'Art, littérature et événements culturels' },
        { id: 4, name: 'Sport', slug: 'sport', description: "Résultats et événements sportifs" },
        { id: 5, name: 'Santé', slug: 'sante', description: 'Santé publique et conseils médicaux' },
    ];

    const list = categories && categories.length > 0 ? categories : fallback;

    return (
        <div className="container mx-auto p-4">
            <div className="mb-6">
                <Breadcrumb
                    items={[
                        { label: "Accueil", href: "/" },
                        { label: "Catégories" },
                    ]}
                />
                <h1 className="text-2xl font-bold mt-4">Catégories</h1>
            </div>

            <AnimatePresence mode="wait">
                {isLoading ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <CategorySkeleton />
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {list.map((c: any) => {
                            const Icon = ICON_MAP[c.slug] ?? BookOpen;
                            return (
                                <Link key={c.id} href={`/categories/${c.slug}`}>
                                    <a className="block p-4 border rounded-lg shadow hover:shadow-md transition">
                                        <div className="flex items-center gap-4">
                                            <Icon className="w-8 h-8 text-blue-600" />
                                            <div>
                                                <h2 className="text-xl font-semibold">{c.name}</h2>
                                                <p className="text-sm text-gray-600">{c.description}</p>
                                            </div>
                                        </div>
                                    </a>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}