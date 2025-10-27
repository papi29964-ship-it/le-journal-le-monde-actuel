import { useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import Footer from "@/components/Footer";
import { Share2, Bookmark, MessageSquare, ChevronRight } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useState } from "react";

export default function Article() {
  const { slug } = useParams<{ slug: string }>();
  const { user, isAuthenticated } = useAuth();
  const [commentText, setCommentText] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  const { data: article, isLoading } = trpc.articles.bySlug.useQuery(
    { slug: slug || "" },
    { enabled: !!slug }
  );

  const { data: comments } = trpc.comments.list.useQuery(
    { articleId: article?.id || 0, limit: 20 },
    { enabled: !!article?.id }
  );

  const saveArticleMutation = trpc.savedArticles.save.useMutation();
  const createCommentMutation = trpc.comments.create.useMutation();

  const handleSaveArticle = async () => {
    if (!article?.id) return;
    await saveArticleMutation.mutateAsync({ articleId: article.id });
    setIsSaved(true);
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!article?.id || !commentText?.trim()) return;

    await createCommentMutation.mutateAsync({
      articleId: article.id,
      content: commentText || "",
    });

    setCommentText("");
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: article?.title || "",
        text: article?.summary || "",
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(window.location.href);
      alert("Lien copié dans le presse-papiers");
    }
  };

  // Mobile / low-bandwidth friendly share links for common channels
  const buildShareLinks = () => {
    const url = window.location.href;
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(article?.title || "");
    const encodedText = encodeURIComponent(`${article?.title || ""}\n${article?.summary || ""}\n${url}`);

    return {
      whatsapp: `https://api.whatsapp.com/send?text=${encodedText}`,
      telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      sms: `sms:?body=${encodedText}`,
    };
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Chargement de l'article...</div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Article non trouvé</h1>
        <Link href="/actualites">
          <Button>Retour aux actualités</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">Le Monde-Actuel</h1>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/actualites" className="text-gray-700 hover:text-blue-600">
              Actualités
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-blue-600">
              Catégories
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600">
              À propos
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* Article Content */}
      <article className="container mx-auto px-4 py-12 max-w-3xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-blue-600">
            Accueil
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/actualites" className="hover:text-blue-600">
            Actualités
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900 font-semibold line-clamp-1">{article.title}</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">{article.title}</h1>

        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-8 pb-8 border-b">
          <span className="text-sm">
            {new Date(article.publishedAt || new Date()).toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span className="text-sm">•</span>
          <span className="text-sm">Temps de lecture: ~5 min</span>
          <span className="text-sm">•</span>
          <span className="text-sm flex items-center gap-1">
            <MessageSquare className="h-4 w-4" />
            {comments?.length || 0} commentaires
          </span>
        </div>

        {/* Media (video/audio) and Cover Image */}
        {/* media is optional in the current API types; cast to any to avoid TS errors until schema is extended */}
        {((article as any)?.media?.type === "video") && (article as any).media?.src && (
          <video controls src={(article as any).media.src} className="w-full h-auto rounded-lg mb-8" />
        )}
        {((article as any)?.media?.type === "audio") && (article as any).media?.src && (
          <audio controls src={(article as any).media.src} className="w-full mb-8" />
        )}

        {article.coverImage && (
          <img
            src={article.coverImage}
            alt={article.title}
            loading="lazy"
            className="w-full h-auto object-cover rounded-lg mb-8"
          />
        )}

        {/* Article Summary */}
        {article.summary && (
          <p className="text-xl text-gray-700 italic mb-8 p-6 bg-blue-50 border-l-4 border-blue-600 rounded">
            {article.summary}
          </p>
        )}

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
            {article.content || ""}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-12 pb-12 border-b">
          <Button
            variant="outline"
            className="gap-2"
            onClick={handleShare}
          >
            <Share2 className="h-4 w-4" />
            Partager
          </Button>

          {/* Quick-share buttons for widely used messaging platforms (mobile friendly) */}
          {article && (
            (() => {
              const links = buildShareLinks();
              return (
                <>
                  <Button
                    variant="ghost"
                    className="gap-2"
                    onClick={() => window.open(links.whatsapp, "_blank", "noopener")}
                    aria-label="Partager sur WhatsApp"
                  >
                    WhatsApp
                  </Button>

                  <Button
                    variant="ghost"
                    className="gap-2"
                    onClick={() => window.open(links.telegram, "_blank", "noopener")}
                    aria-label="Partager sur Telegram"
                  >
                    Telegram
                  </Button>

                  <Button
                    variant="ghost"
                    className="gap-2"
                    onClick={() => window.open(links.facebook, "_blank", "noopener")}
                    aria-label="Partager sur Facebook"
                  >
                    Facebook
                  </Button>

                  <Button
                    variant="ghost"
                    className="gap-2"
                    onClick={() => { window.location.href = links.sms }}
                    aria-label="Envoyer par SMS"
                  >
                    SMS
                  </Button>
                </>
              );
            })()
          )}

          {isAuthenticated && (
            <Button
              variant="outline"
              className="gap-2"
              onClick={handleSaveArticle}
            >
              <Bookmark className="h-4 w-4" />
              Sauvegarder
            </Button>
          )}
        </div>

        {/* Comments Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-8">Commentaires</h2>

          {isAuthenticated ? (
            <form onSubmit={handleSubmitComment} className="mb-8 p-6 bg-white rounded-lg shadow">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Partagez votre avis..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 mb-4"
                rows={4}
              />
              <Button type="submit" disabled={!commentText?.trim()}>
                Publier le commentaire
              </Button>
            </form>
          ) : (
            <div className="p-6 bg-blue-50 rounded-lg mb-8 text-center">
              <p className="text-gray-700 mb-4">Connectez-vous pour laisser un commentaire</p>
              <Link href="/login">
                <Button>Se connecter</Button>
              </Link>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-6">
            {comments && comments.length > 0 ? (
              comments.map((comment) => (
                <Card key={comment.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">Utilisateur #{comment.userId}</CardTitle>
                      <span className="text-sm text-gray-600">
                        {new Date(comment.createdAt).toLocaleDateString("fr-FR")}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{comment.content}</p>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-gray-500 text-center py-8">Aucun commentaire pour le moment</p>
            )}
          </div>
        </section>
      </article>

      {/* Footer */}
      <Footer />
    </div>
  );
}

