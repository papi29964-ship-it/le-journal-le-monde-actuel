import React from 'react';
import { useRoute, Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion, AnimatePresence } from "framer-motion";
import { Breadcrumb } from "@/components/ui/breadcrumb-simple";
import { CategoryDetailSkeleton } from "@/components/ui/category-skeleton";

export default function CategoryArticles() {
    const [match, params] = useRoute('/categories/:slug');
    const slug = params?.slug as string | undefined;

    const { data: category, isLoading: catLoading } = trpc.categories.bySlug.useQuery(
        { slug: slug || '' },
        { enabled: !!slug }
    );

    const categoryId = category?.id ?? null;

    const { data: articles, isLoading: articlesLoading } = trpc.articles.byCategory.useQuery(
        { categoryId: categoryId || 0, limit: 20, offset: 0 },
        { enabled: !!categoryId }
    );

    if (!match) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="container mx-auto p-4"
            >
                <h1 className="text-2xl font-bold text-red-600">Catégorie introuvable</h1>
            </motion.div>
        );
    }

    return (
        <div className="container mx-auto p-4">
            <div className="mb-6">
                <Breadcrumb
                    items={[
                        { label: "Accueil", href: "/" },
                        { label: "Catégories", href: "/categories" },
                        { label: catLoading ? "..." : category?.name || "Non trouvée" },
                    ]}
                />
            </div>

            <AnimatePresence mode="wait">
                {catLoading ? (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <CategoryDetailSkeleton />
                    </motion.div>
                ) : !category ? (
                    <motion.div
                        key="not-found"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <p className="text-red-600">Catégorie non trouvée.</p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <header className="mb-6">
                            <h1 className="text-2xl font-bold">{category.name}</h1>
                            <p className="text-sm text-gray-600 mt-1">Articles dans la catégorie « {category.name} »</p>
                        </header>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <AnimatePresence mode="popLayout">
                                {articlesLoading ? (
                                    Array.from({ length: 3 }).map((_, i) => (
                                        <motion.div
                                            key={`skeleton-${i}`}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                        >
                                            <Card className="h-48">
                                                <CardContent className="p-4">
                                                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-4 animate-pulse" />
                                                    <div className="h-20 bg-gray-100 rounded animate-pulse" />
                                                </CardContent>
                                            </Card>
                                        </motion.div>
                                    ))
                                ) : !articles?.length ? (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="col-span-full text-center py-8"
                                    >
                                        <p className="text-gray-600">Aucun article trouvé dans cette catégorie.</p>
                                    </motion.div>
                                ) : (
                                    articles.map((article) => (
                                        <motion.div
                                            key={article.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            whileHover={{ scale: 1.02 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <Link href={`/articles/${article.slug}`}>
                                                <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow">
                                                    <CardHeader>
                                                        <CardTitle className="text-lg">{article.title}</CardTitle>
                                                    </CardHeader>
                                                    <CardContent>
                                                        <p className="text-sm text-gray-600 line-clamp-3">
                                                            {article.summary ? article.summary : 'Aucun résumé disponible.'}
                                                        </p>
                                                    </CardContent>
                                                </Card>
                                            </Link>
                                        </motion.div>
                                    ))
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
    // ...fin du composant, tout le code dupliqué et mal placé est supprimé
}
