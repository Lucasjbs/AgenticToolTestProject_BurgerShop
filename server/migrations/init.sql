-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS burger_shop;
USE burger_shop;

-- Drop and recreate tables (optional during dev)
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS burgers;
DROP TABLE IF EXISTS ingredients;
DROP TABLE IF EXISTS burger_ingredients;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS line_items;
DROP TABLE IF EXISTS line_item_ingredients;
SET FOREIGN_KEY_CHECKS = 1;

-- Create burgers table
CREATE TABLE burgers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(45) NOT NULL,
  price FLOAT NOT NULL,
  category VARCHAR(45) NOT NULL,
  description VARCHAR(255),
  image_url VARCHAR(255)
);

-- Create ingredients table
CREATE TABLE ingredients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(45) NOT NULL,
  price FLOAT NOT NULL
);

-- Create burger_ingredients junction table
CREATE TABLE burger_ingredients (
  burger_id INT NOT NULL,
  ingredient_id INT NOT NULL,
  PRIMARY KEY (burger_id, ingredient_id),
  FOREIGN KEY (burger_id) REFERENCES burgers(id) ON DELETE CASCADE,
  FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE CASCADE
);

-- Create orders table
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_token VARCHAR(90) NOT NULL,
  user_name VARCHAR(45) NOT NULL,
  subtotal FLOAT NOT NULL,
  tax FLOAT NOT NULL,
  total FLOAT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
  INDEX(user_token)
);

-- Create line_items table
CREATE TABLE line_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  burger_id INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (burger_id) REFERENCES burgers(id)
);

-- Create line_item_ingredients junction table
CREATE TABLE line_item_ingredients (
  line_item_id INT NOT NULL,
  ingredient_id INT NOT NULL,
  PRIMARY KEY (line_item_id, ingredient_id),
  FOREIGN KEY (line_item_id) REFERENCES line_items(id) ON DELETE CASCADE,
  FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE CASCADE
);


-- Insert primary ingredients
INSERT INTO ingredients (name, price) VALUES 
('Burger Meat', 2.0),
('Lettuce', 0.3),
('Tomato', 0.5),
('Onion', 0.4),
('Cheese', 0.8),
('Bacon', 1.5),
('Eggs', 0.8),
('Fillet Beef', 2.9),
('Zinger Fillet', 2.6),
('Spice', 0.99),
('Barbecue Sauce', 0.99),
('Catchup', 0.99),
('Mayonnaise', 0.99),
('Chicken Meat', 2.2),
('Turkey Meat', 5.8),
('Pepperoni', 2.5);

-- Insert primary burgers
INSERT INTO burgers (name, price, category, description, image_url) VALUES
('Classic Cheeseburger', 3.29, 'classics', 'A classic beef burger with cheese.', 'classic_cheeseburger.jpg'),
('Classic Hamburger', 2.99, 'classics', 'A classic beef burger.', 'classic_hamburger.jpg'),
('Bacon Cheeseburger', 3.99, 'classics', 'A beef burger with cheese and bacon.', 'bacon_cheeseburger.jpg'),
('Fillet Steak Burger', 5.99, 'specials', 'A special fillet beef burger.', 'fillet_burger.jpg'),
('Spicy Caribbean Burger', 5.39, 'specials', 'A special zinger fillet burger with spice.', 'caribbean_burger.jpg'),
('Chicken Sandwich', 4.99, 'alternatives', 'An alternative white meat burger.', 'chicken_burger.jpg'),
('Turkey Burger', 8.69, 'alternatives', 'An alternative turkey meat burger.', 'turkey_burger.jpg'),
('Build-a-burger', 0.00, 'specials', 'Build your own burger.', 'generic_burger.jpg'),
('Fries', 1.99, 'sides', 'A classic side dish.', 'fries.jpg'),
('Baked Potato', 1.89, 'sides', 'A classic side dish.', 'baked_potato.jpg'),
('Onion Rings', 0.99, 'sides', 'A classic side dish.', 'onion_rings.jpg'),
('Cheese Curds', 1.59, 'sides', 'A classic side dish.', 'cheese_curds.jpg');

-- Link burgers to their standard ingredients
INSERT INTO burger_ingredients (burger_id, ingredient_id) VALUES
(1, 1),
(1, 2),
(1, 3),
(1, 4),
(1, 5),
(2, 1),
(2, 2),
(2, 3),
(2, 4),
(3, 1),
(3, 2),
(3, 3),
(3, 4),
(3, 5),
(3, 6),
(4, 2),
(4, 3),
(4, 4),
(4, 7),
(4, 8),
(5, 2),
(5, 3),
(5, 4),
(5, 7),
(5, 9),
(5, 10),
(6, 2),
(6, 3),
(6, 4),
(6, 7),
(6, 14),
(7, 2),
(7, 3),
(7, 4),
(7, 7),
(7, 15);

-- Insert Orders
INSERT INTO orders (user_token, user_name, subtotal, tax, total) VALUES
('34n1r#9tokeng', 'Rose', 32.90, 2.00, 33.56),
('ze@n#9tokg4og', 'Alex', 29.33, 2.00, 29.91),
('r@n#94gt3oken', 'Lucas', 39.45, 2.00, 40.24),
('394gt3okgi4og', 'Jordan', 57.49, 2.00, 58.64),
('n1r#9to4i4bed', 'Ashley', 15.39, 2.00, 15.70),
('34@ng94@n6tia', 'John', 14.61, 2.00, 14.90);

-- Insert line_items
INSERT INTO line_items (order_id, burger_id) VALUES
(1, 1),
(1, 2),
(1, 3),
(2, 2),
(2, 3),
(2, 3),
(2, 5),
(3, 3),
(3, 6),
(4, 3),
(4, 3),
(4, 3),
(4, 7),
(5, 7),
(6, 2),
(6, 3);

-- Insert Line Item Ingredients
INSERT INTO line_item_ingredients (line_item_id, ingredient_id) VALUES 
(1, 1),
(1, 2),
(1, 3),
(1, 4),
(2, 1),
(2, 2),
(2, 3),
(2, 4),
(3, 1),
(3, 2),
(3, 3),
(3, 4),
(3, 5),
(3, 6),
(4, 1),
(4, 2),
(4, 3),
(4, 5),
(5, 1),
(5, 2),
(5, 3),
(5, 5),
(6, 2),
(6, 3),
(6, 5),
(7, 1),
(7, 2),
(7, 4),
(7, 8),
(8, 1),
(8, 2),
(8, 3),
(8, 4),
(8, 5),
(8, 8),
(8, 13),
(9, 1),
(9, 2),
(9, 3),
(9, 6),
(10, 1),
(10, 2),
(10, 3),
(10, 4),
(11, 1),
(11, 2),
(11, 3),
(11, 4),
(11, 5),
(12, 1),
(12, 2),
(12, 3),
(12, 4),
(13, 1),
(13, 2),
(13, 3),
(13, 4),
(14, 1),
(14, 2),
(14, 3),
(14, 4),
(14, 6),
(15, 1),
(15, 2),
(15, 3),
(15, 5),
(16, 1),
(16, 2),
(16, 3);
