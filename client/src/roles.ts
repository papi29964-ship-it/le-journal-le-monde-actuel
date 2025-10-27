// Rôles pour les intervenants qui peuvent publier
export const ROLES = {
    DIRECTEUR_DE_PUBLICATION: "directeur_de_publication",
    REDACTEUR_EN_CHEF: "redacteur_en_chef",
    SECRETAIRE: "secretaire",
    JOURNALISTE: "journaliste",
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];

// Usage: import { ROLES } from '@/roles'; check role equality or use in UI/permissions
