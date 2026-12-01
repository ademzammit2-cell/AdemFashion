ALTER TABLE users
  ADD COLUMN phone VARCHAR(30) NULL,
  ADD COLUMN address VARCHAR(255) NULL,
  ADD COLUMN loyalty_points INT NOT NULL DEFAULT 0,
  ADD COLUMN pending_wheel_discount TINYINT UNSIGNED NOT NULL DEFAULT 0;

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_code VARCHAR(40) NOT NULL UNIQUE,
  user_id INT NULL,
  customer_first_name VARCHAR(60) NOT NULL,
  customer_last_name VARCHAR(60) NOT NULL,
  customer_email VARCHAR(190) NOT NULL,
  customer_phone VARCHAR(30) NOT NULL,
  customer_country VARCHAR(80) NOT NULL,
  customer_address VARCHAR(255) NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  loyalty_discount_pct TINYINT UNSIGNED NOT NULL DEFAULT 0,
  wheel_discount_pct TINYINT UNSIGNED NOT NULL DEFAULT 0,
  total_paid DECIMAL(10,2) NOT NULL,
  points_earned INT NOT NULL DEFAULT 0,
  wheel_spun TINYINT(1) NOT NULL DEFAULT 0,
  items_json JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_orders_user (user_id)
);
