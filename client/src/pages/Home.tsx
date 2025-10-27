import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ChevronRight, Search, TrendingUp, Zap } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { data: featured, isLoading: featuredLoading } = trpc.articles.featured.useQuery({
    limit: 5,
  });
  const { data: categories } = trpc.categories.list.useQuery();
  const { data: latestArticles } = trpc.articles.list.useQuery({
    limit: 6,
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {APP_LOGO && <img src={APP_LOGO} alt="Logo" className="h-12 w-auto" />}
            <h1 className="text-2xl font-bold text-blue-600 ml-2">{APP_TITLE}</h1>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/actualites" className="text-gray-700 hover:text-blue-600 transition">
              Actualités
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-blue-600 transition">
              Catégories
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 transition">
              À propos
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700">{user?.name}</span>
                <Link href="/profile">
                  <Button variant="outline" size="sm">
                    Profil
                  </Button>
                </Link>
              </div>
            ) : (
              <Button asChild size="sm">
                <a href={getLoginUrl()}>Se connecter</a>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {APP_TITLE}
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-8">
              Journal en ligne indépendant d'information générale et d'analyse. Restez informé des actualités qui façonnent le monde.
            </p>

            {/* Search Bar */}
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Rechercher une actualité..."
                className="bg-white text-gray-900 placeholder-gray-500"
              />
              <Button variant="secondary" size="lg">
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featured && featured.length > 0 && (
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 mb-8">
              <Zap className="h-6 w-6 text-orange-500" />
              <h3 className="text-2xl md:text-3xl font-bold">À la une</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((article) => (
                <Link key={article.id} href={`/article/${article.slug}`}>
                  <Card className="h-full hover:shadow-lg transition cursor-pointer overflow-hidden">
                    {article.coverImage && (
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <CardHeader>
                      <CardTitle className="line-clamp-2">{article.title}</CardTitle>
                      <CardDescription>
                        {new Date(article.publishedAt || new Date()).toLocaleDateString("fr-FR")}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 line-clamp-3">{article.summary}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      {categories && categories.length > 0 && (
        <section className="py-12 md:py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl md:text-3xl font-bold mb-8">Parcourir par catégorie</h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {categories.map((category) => (
                <Link key={category.id} href={`/categories/${category.slug}`}>
                  <Card className="h-full hover:shadow-md transition cursor-pointer text-center p-6">
                    <div
                      className="w-12 h-12 rounded-full mx-auto mb-4"
                      style={{ backgroundColor: category.color || "#0066CC" }}
                    />
                    <h4 className="font-semibold text-gray-900">{category.name}</h4>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Articles */}
      {latestArticles && latestArticles.length > 0 && (
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-blue-600" />
                <h3 className="text-2xl md:text-3xl font-bold">Dernières actualités</h3>
              </div>
              <Link href="/actualites">
                <Button variant="outline" className="gap-2">
                  Voir tout <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {latestArticles.map((article) => (
                <Link key={article.id} href={`/article/${article.slug}`}>
                  <Card className="h-full hover:shadow-lg transition cursor-pointer overflow-hidden flex flex-col">
                    {article.coverImage && (
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        className="w-full h-40 object-cover"
                      />
                    )}
                    <CardHeader>
                      <CardTitle className="line-clamp-2">{article.title}</CardTitle>
                      <CardDescription>
                        {new Date(article.publishedAt || new Date()).toLocaleDateString("fr-FR")}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-gray-600 line-clamp-2">{article.summary}</p>
                    </CardContent>
                    <div className="px-6 pb-6">
                      <Button variant="ghost" className="gap-2 text-blue-600 p-0">
                        Lire la suite <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Signup */}
      <section className="py-12 md:py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ne manquez rien de l'actualité</h3>
          <p className="text-lg text-blue-100 mb-8">
            Inscrivez-vous à notre bulletin d'information et recevez les dernières actualités directement dans votre boîte mail.
          </p>

          <form className="flex gap-2 flex-col sm:flex-row">
            <Input
              type="email"
              placeholder="Votre adresse email"
              className="bg-white text-gray-900 placeholder-gray-500 flex-1"
              required
            />
            <Button variant="secondary" size="lg">
              S'abonner
            </Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      {/* Replaced by shared Footer component */}
      <Footer />
    </div>
  );
}

