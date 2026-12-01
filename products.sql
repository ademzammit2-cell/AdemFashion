-- =====================================================
-- products.sql : tables des categories et des produits
-- A importer dans phpMyAdmin (base ademfashion).
-- Attention: re-importer ce fichier REMET les produits a zero
-- (la table users n'est pas touchee).
-- =====================================================
USE ademfashion;

DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug        VARCHAR(30)  NOT NULL UNIQUE,   -- women, men, girls, boys (utilise dans l'adresse ?cat=...)
  name        VARCHAR(60)  NOT NULL,          -- nom affiche
  description VARCHAR(255) NOT NULL DEFAULT ''
);

CREATE TABLE products (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_id INT UNSIGNED NOT NULL,
  name        VARCHAR(120) NOT NULL,
  price       DECIMAL(8,2) NOT NULL,
  image       VARCHAR(255) NOT NULL DEFAULT '',  -- nom du fichier image (ex: wpic1.jpg)
  position    INT UNSIGNED NOT NULL DEFAULT 0,   -- ordre d'affichage dans la page
  created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
  INDEX idx_category_position (category_id, position)
);

INSERT INTO categories (slug, name, description) VALUES
  ('women', 'Women', 'Knitwear, coats and outerwear for every day.'),
  ('men',   'Men',   'Knitwear, jackets and everyday essentials.'),
  ('girls', 'Girls', 'Cozy knits, hoodies and layered looks.'),
  ('boys',  'Boys',  'Cozy sweaters, tees and layered looks.');

-- ---------- WOMEN ----------
INSERT INTO products (category_id, name, price, image, position) VALUES
  ((SELECT id FROM categories WHERE slug='women'), 'Half-Zip Balloon Sleeve Sweater', 75,  'wpic1.jpg', 1),
  ((SELECT id FROM categories WHERE slug='women'), 'Chocolate Belted Cape Coat',      139, 'wpic2.jpg', 2),
  ((SELECT id FROM categories WHERE slug='women'), 'Grey Half-Zip Sweater',           59,  'wpic3.jpg', 3),
  ((SELECT id FROM categories WHERE slug='women'), 'Light Grey Collar Sweater',       55,  'wpic4.jpg', 4),
  ((SELECT id FROM categories WHERE slug='women'), 'Camel Layered Collar Sweater',    65,  'wpic5.jpg', 5),
  ((SELECT id FROM categories WHERE slug='women'), 'Red Belted Cape Coat',            149, 'wpic6.jpg', 6),
  ((SELECT id FROM categories WHERE slug='women'), 'Leather Shearling Aviator Jacket',249, 'wpic7.jpg', 7),
  ((SELECT id FROM categories WHERE slug='women'), 'Black Belted Trench Jacket',      129, 'wpic8.jpg', 8);

-- ---------- MEN ----------
INSERT INTO products (category_id, name, price, image, position) VALUES
  ((SELECT id FROM categories WHERE slug='men'), 'Rugby Stripe Knit Polo',        79,  'mpic1.jpg', 1),
  ((SELECT id FROM categories WHERE slug='men'), 'Corduroy Sherpa Jacket',        149, 'mpic2.jpg', 2),
  ((SELECT id FROM categories WHERE slug='men'), 'Black & White Raglan Sweatshirt',69, 'mpic3.jpg', 3),
  ((SELECT id FROM categories WHERE slug='men'), 'Navy Quarter-Zip Sweater',      85,  'mpic4.jpg', 4),
  ((SELECT id FROM categories WHERE slug='men'), 'Cable Knit Tennis Sweater',     89,  'mpic5.jpg', 5),
  ((SELECT id FROM categories WHERE slug='men'), 'Shawl Collar Cardigan',         99,  'mpic6.jpg', 6),
  ((SELECT id FROM categories WHERE slug='men'), 'Navy Knit Cardigan',            79,  'mpic7.jpg', 7),
  ((SELECT id FROM categories WHERE slug='men'), 'Beige Harrington Jacket',       119, 'mpic8.jpg', 8);

-- ---------- GIRLS ----------
INSERT INTO products (category_id, name, price, image, position) VALUES
  ((SELECT id FROM categories WHERE slug='girls'), 'Bunny Cable Knit Sweater',        59, 'gpic1.jpg', 1),
  ((SELECT id FROM categories WHERE slug='girls'), 'Today Is A New Day Knit Sweater', 55, 'gpic2.jpg', 2),
  ((SELECT id FROM categories WHERE slug='girls'), 'Paris Cropped Zip Hoodie',        49, 'gpic3.jpg', 3),
  ((SELECT id FROM categories WHERE slug='girls'), 'Layered Striped Shirt Sweatshirt',52, 'gpic4.jpg', 4),
  ((SELECT id FROM categories WHERE slug='girls'), 'New York Cropped Zip Hoodie',     49, 'gpic5.jpg', 5),
  ((SELECT id FROM categories WHERE slug='girls'), 'Striped Knit Cardigan',           45, 'gpic6.jpg', 6),
  ((SELECT id FROM categories WHERE slug='girls'), 'Focus Collar Sweatshirt',         39, 'gpic7.jpg', 7),
  ((SELECT id FROM categories WHERE slug='girls'), 'Sage Green Cable Knit Cardigan',  65, 'gpic8.jpg', 8);

-- ---------- BOYS ----------
INSERT INTO products (category_id, name, price, image, position) VALUES
  ((SELECT id FROM categories WHERE slug='boys'), 'Cat Graphic Sweatshirt',           39, 'bpic1.jpg', 1),
  ((SELECT id FROM categories WHERE slug='boys'), 'Cat Intarsia Knit Sweater',        49, 'bpic2.jpg', 2),
  ((SELECT id FROM categories WHERE slug='boys'), 'Teddy Bear Knit Sweater',          55, 'bpic3.jpg', 3),
  ((SELECT id FROM categories WHERE slug='boys'), 'Coffee & Toast Long Sleeve Tee',   29, 'bpic4.jpg', 4),
  ((SELECT id FROM categories WHERE slug='boys'), 'Layered Plaid Collar Sweatshirt',  45, 'bpic5.jpg', 5),
  ((SELECT id FROM categories WHERE slug='boys'), 'Striped Layered Long Sleeve Tee',  32, 'bpic6.jpg', 6),
  ((SELECT id FROM categories WHERE slug='boys'), 'Cartoon Dog Fleece Sweater',       42, 'bpic7.jpg', 7),
  ((SELECT id FROM categories WHERE slug='boys'), 'Bat Emblem Layered Tee',           27, 'bpic8.jpg', 8);
