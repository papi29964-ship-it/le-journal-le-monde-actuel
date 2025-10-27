# Architecture - Le Monde-Actuel

## Vue d'ensemble
Le Monde-Actuel est un journal en ligne indépendant d'information générale et d'analyse, avec un design professionnel, moderne et attractif, accessible sur mobile et PC.

## Structure des rubriques

### 1. **Accueil (Home)**
- Hero section avec actualités principales
- Carrousel des articles à la une
- Sections par catégories principales
- Newsletter subscription
- Appels à l'action

### 2. **Actualités (News)**
- Fil d'actualité en temps réel
- Filtrage par catégories
- Recherche d'articles
- Articles en vedette
- Pagination et chargement infini

### 3. **Catégories principales**
- **Politique** : Analyses politiques nationales et internationales
- **Économie** : Nouvelles économiques, marchés, finance
- **Société** : Faits de société, culture, tendances
- **Technologie** : Innovation, digital, sciences
- **Environnement** : Écologie, développement durable
- **Sports** : Actualités sportives, événements
- **Santé** : Bien-être, médecine, santé publique
- **Divertissement** : Cinéma, musique, arts
- **International** : Nouvelles du monde
- **Opinions** : Chroniques, tribunes, analyses

### 4. **Articles détaillés**
- Vue complète de l'article
- Métadonnées (auteur, date, catégorie)
- Partage sur réseaux sociaux
- Articles connexes
- Commentaires (si activé)
- Système de notation

### 5. **À propos**
- Présentation du journal
- Ligne éditoriale
- Équipe de rédaction
- Valeurs et missions

### 6. **Contact**
- Formulaire de contact
- Informations de contact (+235 69 86 40 54)
- Adresse email
- Réseaux sociaux
- Localisation

### 7. **Abonnement/Newsletter**
- Inscription à la newsletter
- Gestion des préférences
- Notifications des nouvelles actualités

### 8. **Recherche avancée**
- Recherche par mots-clés
- Filtrage par date
- Filtrage par catégorie
- Filtrage par auteur

### 9. **Espace utilisateur (si authentifié)**
- Profil utilisateur
- Articles sauvegardés
- Historique de lecture
- Préférences de contenu

### 10. **Admin (pour rédacteurs)**
- Tableau de bord des articles
- Création/édition d'articles
- Gestion des catégories
- Modération des commentaires
- Analytics

## Modèle de données

### Articles
- ID, titre, contenu, résumé
- Auteur, date de publication
- Catégorie, tags
- Image de couverture
- Nombre de vues, partages
- Statut (brouillon, publié, archivé)

### Catégories
- ID, nom, slug
- Description, icône
- Couleur d'accent

### Utilisateurs
- ID, email, nom
- Rôle (lecteur, rédacteur, admin)
- Préférences de notification

### Commentaires (optionnel)
- ID, contenu, auteur
- Article associé
- Date de création
- Statut (approuvé, en attente, rejeté)

## Design et UX

### Palette de couleurs
- Couleur primaire : Bleu professionnel (#0066CC)
- Couleur secondaire : Gris moderne (#333333)
- Accents : Orange/Rouge pour les actualités urgentes
- Fond : Blanc/Gris clair pour la lisibilité

### Typographie
- Titres : Police sans-serif moderne (Inter, Poppins)
- Corps : Police lisible (Inter, Roboto)
- Taille de base : 16px sur mobile, 18px sur desktop

### Responsive Design
- Mobile-first approach
- Breakpoints : 640px, 768px, 1024px, 1280px
- Navigation adaptative (burger menu sur mobile)
- Images responsives

### Accessibilité
- Contraste suffisant
- Navigation au clavier
- Alt text pour les images
- Structure sémantique HTML

## Technologie

### Frontend
- React 19 avec Vite
- Tailwind CSS 4 pour le styling
- Composants shadcn/ui
- Wouter pour le routage

### Backend
- Express 4 avec tRPC
- MySQL/TiDB pour la base de données
- Drizzle ORM pour les requêtes
- Authentification OAuth Manus

### Déploiement
- Hébergement sur Manus
- HTTPS automatique
- CDN pour les assets statiques
- S3 pour le stockage des images

## Flux de contenu

1. **Création** : Rédacteur crée un article via l'admin
2. **Révision** : Modérateur valide le contenu
3. **Publication** : Article publié et visible sur le site
4. **Distribution** : Notification aux abonnés de la newsletter
5. **Analytics** : Suivi des vues et engagement

## Fonctionnalités principales

- ✅ Affichage des actualités
- ✅ Recherche et filtrage
- ✅ Responsive design
- ✅ Gestion des articles (admin)
- ✅ Système de catégories
- ✅ Partage sur réseaux sociaux
- ✅ Newsletter
- ✅ Formulaire de contact
- ✅ Analytics de base
- ✅ SEO optimisé

## Prochaines étapes

1. Créer le schéma de base de données
2. Développer l'interface utilisateur
3. Implémenter les procédures tRPC
4. Intégrer les formulaires de contact et newsletter
5. Tester et optimiser

