-- Migration: add media, sources, isSponsored to articles; extend users.role enum; add audit_logs table

-- 1) Add columns to articles
ALTER TABLE `articles`
  ADD COLUMN `media` TEXT NULL,
  ADD COLUMN `sources` TEXT NULL,
  ADD COLUMN `isSponsored` TINYINT(1) NOT NULL DEFAULT 0;

-- 2) Extend users.role enum
ALTER TABLE `users`
  MODIFY COLUMN `role` ENUM('user','admin','editor','directeur_de_publication','redacteur_en_chef','secretaire','journaliste') NOT NULL DEFAULT 'user';

-- 3) Create audit_logs table
CREATE TABLE IF NOT EXISTS `audit_logs` (
  `id` INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `userId` INT NOT NULL,
  `action` VARCHAR(100) NOT NULL,
  `meta` TEXT,
  `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
