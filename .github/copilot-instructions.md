# Instructions pour les agents IA - Le Monde Actuel

Ce guide fournit les informations essentielles pour être rapidement productif dans cette base de code.

## Architecture Globale

- Application web full-stack React/TypeScript avec serveur tRPC
- Structure en 4 dossiers principaux :
  - `client/` : Application React (Vite)
  - `server/` : Serveur tRPC 
  - `shared/` : Types et constantes partagés
  - `drizzle/` : Schéma et migrations de base de données

### Points d'intégration clés

1. API tRPC (`server/routers.ts`) : Point central de communication client-serveur
2. Contexte d'authentification (`client/_core/hooks/useAuth.ts`) : Gestion de l'état utilisateur
3. Base de données MySQL via Drizzle ORM (`server/db.ts`)

## Workflows Développeur

### Installation & Démarrage
```powershell
# Installation
pnpm install

# Démarrage dev
$env:NODE_ENV = "development"
pnpm exec tsx watch server/_core/index.ts
```

### Base de données
- Utilise Drizzle ORM avec MySQL
- Définir DATABASE_URL avant d'exécuter les migrations
- Les appels DB sont paresseux (fonctionnent même sans connexion)

## Patterns Spécifiques

### Gestion des États
- Utilise des hooks personnalisés dans `client/hooks/`
- Pattern de composition dans `useComposition.ts`

### Interface Utilisateur
- Composants UI réutilisables dans `client/components/ui/`
- Structure de page cohérente via `DashboardLayout.tsx`

### Points d'attention
- Le contexte serveur est partagé entre `server/_core/context.ts` et `server/_core/trpc.ts`
- Les types partagés sont dans `shared/types.ts`
- Les migrations doivent être exécutées après les modifications du schéma

## Fichiers Critiques
- `server/_core/index.ts` : Point d'entrée serveur
- `client/App.tsx` : Point d'entrée client
- `drizzle/schema.ts` : Schéma de base de données
- `server/routers.ts` : Définition des routes API