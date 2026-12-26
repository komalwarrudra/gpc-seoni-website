-- Government Polytechnic College, Seoni — Database Schema
-- Import via Hostinger phpMyAdmin into your existing database (safe to run multiple times).

CREATE TABLE IF NOT EXISTS `user` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_user_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `notices` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category` VARCHAR(60) NOT NULL DEFAULT 'General',
  `notice_date` VARCHAR(60) NOT NULL DEFAULT '',
  `title` VARCHAR(255) NOT NULL,
  `summary` TEXT NULL,
  `file_path` VARCHAR(500) NULL,
  `file_type` VARCHAR(20) NOT NULL DEFAULT 'none',
  `external_url` VARCHAR(500) NULL,
  `created_by` VARCHAR(100) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_notices_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `college_events` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category` VARCHAR(60) NOT NULL DEFAULT 'General',
  `event_date` VARCHAR(80) NOT NULL DEFAULT '',
  `title` VARCHAR(255) NOT NULL,
  `summary` TEXT NULL,
  `file_path` VARCHAR(500) NULL,
  `file_type` VARCHAR(20) NOT NULL DEFAULT 'none',
  `external_url` VARCHAR(500) NULL,
  `created_by` VARCHAR(100) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_college_events_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Note: Your legacy `events` table is left untouched.
-- You can import its existing rows into `notices` / `college_events` using the
-- one-click "Import Legacy Rows" button inside admin/adpanel.php after logging in.
