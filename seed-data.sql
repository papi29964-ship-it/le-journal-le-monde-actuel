-- Insert categories
INSERT INTO categories (name, slug, description, icon, color) VALUES
('Politique', 'politique', 'Analyses politiques nationales et internationales', '🏛️', '#0066CC'),
('Économie', 'economie', 'Nouvelles économiques, marchés et finance', '💰', '#10B981'),
('Société', 'societe', 'Faits de société, culture et tendances', '👥', '#F59E0B'),
('Technologie', 'technologie', 'Innovation, digital et sciences', '🚀', '#8B5CF6'),
('Environnement', 'environnement', 'Écologie et développement durable', '🌍', '#059669'),
('Sports', 'sports', 'Actualités et événements sportifs', '⚽', '#EF4444'),
('Santé', 'sante', 'Bien-être, médecine et santé publique', '🏥', '#EC4899'),
('Divertissement', 'divertissement', 'Cinéma, musique et arts', '🎬', '#F97316'),
('International', 'international', 'Nouvelles du monde', '🌐', '#0EA5E9'),
('Opinions', 'opinions', 'Chroniques, tribunes et analyses', '💭', '#6366F1');

-- Insert sample articles
INSERT INTO articles (title, slug, content, summary, coverImage, categoryId, authorId, status, featured, publishedAt) VALUES
('Les enjeux politiques de 2024', 'enjeux-politiques-2024', 'Cet article explore les principaux enjeux politiques qui marqueront l\'année 2024...', 'Découvrez les principaux enjeux politiques qui façonneront l\'année 2024', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800', 1, 1, 'published', 1, NOW()),
('La croissance économique mondiale ralentit', 'croissance-economique-ralentit', 'Les derniers chiffres montrent un ralentissement de la croissance économique mondiale...', 'Analyse des derniers indicateurs économiques mondiaux', 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800', 2, 1, 'published', 1, NOW()),
('Nouvelles tendances technologiques', 'tendances-technologiques', 'L\'intelligence artificielle et le machine learning dominent le paysage technologique...', 'Découvrez les tendances technologiques qui transforment notre monde', 'https://images.unsplash.com/photo-1677442d019cecf8d69ee898e7ee019a2a6e42f25?w=800', 4, 1, 'published', 1, NOW()),
('Changement climatique : appel à l\'action', 'changement-climatique-action', 'Les scientifiques appellent à une action immédiate contre le changement climatique...', 'Les experts alertent sur l\'urgence de lutter contre le changement climatique', 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800', 5, 1, 'published', 1, NOW()),
('Le sport, vecteur de paix et d\'unité', 'sport-paix-unite', 'Le sport continue de jouer un rôle crucial dans la promotion de la paix...', 'Comment le sport contribue à l\'unité et à la paix dans le monde', 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800', 6, 1, 'published', 0, NOW()),
('Santé mentale : un enjeu majeur', 'sante-mentale-enjeu', 'La santé mentale est devenue un enjeu majeur de santé publique...', 'Pourquoi la santé mentale est au cœur des préoccupations actuelles', 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800', 7, 1, 'published', 0, NOW());

-- Insert tags
INSERT INTO tags (name, slug) VALUES
('actualités', 'actualites'),
('analyse', 'analyse'),
('international', 'international'),
('politique', 'politique'),
('économie', 'economie'),
('technologie', 'technologie'),
('environnement', 'environnement'),
('santé', 'sante');
