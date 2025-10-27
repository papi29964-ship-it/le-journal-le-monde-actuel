import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ChevronRight, Search } from "lucide-react";
import { APP_TITLE } from "@/const";
import Footer from "@/components/Footer";

export default function News() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
    const [page, setPage] = useState(0);

    const { data: categories } = trpc.categories.list.useQuery();
    const { data: articles, isLoading } = searchQuery
        ? trpc.articles.search.useQuery({
            query: searchQuery,
            limit: 12,
            offset: page * 12,
        })
        : selectedCategory
            ? trpc.articles.byCategory.useQuery({
                categoryId: selectedCategory,
                limit: 12,
                offset: page * 12,
            })
            : trpc.articles.list.useQuery({
                limit: 12,
                offset: page * 12,
            });

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setPage(0);
    };

    const items = Array.isArray(articles) ? articles : (articles as any)?.items ?? [];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <Link href="/" className="text-xl font-semibold">
                            {APP_TITLE}
                        </Link>

                        <form onSubmit={handleSearch} className="flex items-center gap-2 w-full sm:w-auto">
                            <Input
                                placeholder="Rechercher..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                aria-label="Rechercher"
                                className="max-w-md"
                            />
                            <Button type="submit" aria-label="Search">
                                <Search size={16} />
                            </Button>
                        </form>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    <aside className="w-full lg:w-64">
                        <Card>
                            <CardHeader>
                                <CardTitle>Catégories</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                    <li>
                                        <button
                                            className={`text-left w-full ${selectedCategory === null ? "font-semibold" : ""}`}
                                            onClick={() => setSelectedCategory(null)}
                                        >
                                            Toutes
                                        </button>
                                    </li>
                                    {categories?.map((c) => (
                                        <li key={c.id}>
                                            <button
                                                className={`text-left w-full ${selectedCategory === c.id ? "font-semibold" : ""}`}
                                                onClick={() => setSelectedCategory(c.id)}
                                            >
                                                {c.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </aside>

                    <section className="flex-1">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {isLoading && <div>Chargement...</div>}
                            {!isLoading && items.length === 0 && <div>Aucun article trouvé.</div>}

                            {items.map((a: any) => (
                                <Card key={a.id}>
                                    <CardHeader>
                                        <CardTitle>{a.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>{a.summary}</CardDescription>
                                        <div className="mt-4 flex justify-end">
                                            <Link href={`/article/${a.slug}`} className="inline-flex items-center gap-2 text-sm">
                                                Lire
                                                <ChevronRight size={16} />
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="mt-6 flex items-center justify-between">
                            <Button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>
                                Précédent
                            </Button>
                            <div>Page {page + 1}</div>
                            <Button onClick={() => setPage((p) => p + 1)}>Suivant</Button>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}
