import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { Users, Target, Lightbulb, Award } from "lucide-react";
import Footer from "@/components/Footer";

export default function About() {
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
            <Link href="/about" className="text-blue-600 font-semibold">
              À propos
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">À propos de nous</h2>
          <p className="text-blue-100">Découvrez la mission et les valeurs du Monde-Actuel</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Introduction */}
        <section className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Notre histoire</h2>
          <p className="text-lg text-gray-700 mb-4">
            Le Monde-Actuel est un journal en ligne indépendant fondé avec une mission claire : fournir une information générale de qualité, fiable et accessible à tous. Dans un contexte où la désinformation prolifère, nous nous engageons à offrir des analyses approfondies et des reportages rigoureux.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            Notre plateforme couvre l'ensemble des actualités nationales et internationales, des enjeux politiques aux développements technologiques, en passant par les questions de société qui façonnent notre époque. Nous croyons que l'information est un droit fondamental et que chacun mérite d'accéder à des contenus de qualité.
          </p>
          <p className="text-lg text-gray-700">
            Depuis nos débuts, nous avons pour objectif de devenir une référence en matière d'information indépendante et d'analyse pertinente, en mettant l'accent sur la rigueur journalistique et l'intégrité éditoriale.
          </p>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">Nos valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Independence */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-center mb-4">
                  <Lightbulb className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-center">Indépendance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Nous sommes une publication indépendante, libre de toute influence politique ou commerciale excessive.
                </p>
              </CardContent>
            </Card>

            {/* Accuracy */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-center mb-4">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-center">Rigueur</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Chaque article est vérifié et sourcé pour garantir l'exactitude et la fiabilité de nos informations.
                </p>
              </CardContent>
            </Card>

            {/* Accessibility */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-center mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-center">Accessibilité</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Nous nous efforçons de rendre l'information accessible à tous, quel que soit le contexte ou la région.
                </p>
              </CardContent>
            </Card>

            {/* Excellence */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-center mb-4">
                  <Award className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-center">Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Nous visons l'excellence dans nos contenus, notre design et notre service aux lecteurs.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="max-w-4xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <Card className="border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="text-2xl">Notre mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Fournir une information générale de qualité, vérifiée et analysée, pour permettre aux citoyens de comprendre les enjeux qui façonnent le monde. Nous nous engageons à maintenir les plus hauts standards de journalisme éthique et responsable.
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="text-2xl">Notre vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Devenir une plateforme de référence pour l'information indépendante et l'analyse pertinente, reconnue pour sa rigueur, son intégrité et son engagement envers la vérité. Une source fiable où chacun peut se former une opinion éclairée.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Categorie */}
        <section className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Nos rubriques</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <div>
                <h4 className="font-semibold text-gray-900">Politique</h4>
                <p className="text-gray-600 text-sm">Analyses politiques nationales et internationales</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <div>
                <h4 className="font-semibold text-gray-900">Économie</h4>
                <p className="text-gray-600 text-sm">Nouvelles économiques, marchés et finance</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <div>
                <h4 className="font-semibold text-gray-900">Société</h4>
                <p className="text-gray-600 text-sm">Faits de société, culture et tendances</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <div>
                <h4 className="font-semibold text-gray-900">Technologie</h4>
                <p className="text-gray-600 text-sm">Innovation, digital et sciences</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <div>
                <h4 className="font-semibold text-gray-900">Environnement</h4>
                <p className="text-gray-600 text-sm">Écologie et développement durable</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <div>
                <h4 className="font-semibold text-gray-900">Sports</h4>
                <p className="text-gray-600 text-sm">Actualités et événements sportifs</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <div>
                <h4 className="font-semibold text-gray-900">Santé</h4>
                <p className="text-gray-600 text-sm">Bien-être, médecine et santé publique</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <div>
                <h4 className="font-semibold text-gray-900">Divertissement</h4>
                <p className="text-gray-600 text-sm">Cinéma, musique et arts</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <div>
                <h4 className="font-semibold text-gray-900">International</h4>
                <p className="text-gray-600 text-sm">Nouvelles du monde</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <div>
                <h4 className="font-semibold text-gray-900">Opinions</h4>
                <p className="text-gray-600 text-sm">Chroniques, tribunes et analyses</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-blue-600 text-white rounded-lg p-12 text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Restez informé</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Inscrivez-vous à notre newsletter pour recevoir les dernières actualités
          </p>
          <Link href="/">
            <Button variant="secondary" size="lg">
              S'abonner à la newsletter
            </Button>
          </Link>
        </section>
      </div>

      <Footer />
    </div>
  );
}

