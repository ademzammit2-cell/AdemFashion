-- Cree la base de donnees et la table des utilisateurs
CREATE DATABASE IF NOT EXISTS ademfashion
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE ademfashion;

CREATE TABLE IF NOT EXISTS users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  first_name    VARCHAR(60)  NOT NULL,
  last_name     VARCHAR(60)  NOT NULL,
  email         VARCHAR(190) NOT NULL UNIQUE,
  country       VARCHAR(80)  NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);
