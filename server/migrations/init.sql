-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS burger_shop;
USE burger_shop;

-- Drop and recreate tables (optional during dev)
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS burgers;
DROP TABLE IF EXISTS ingredients;
DROP TABLE IF EXISTS burger_ingredients;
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

-- Create junction table
CREATE TABLE burger_ingredients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  burger_id INT NOT NULL,
  ingredient_id INT NOT NULL,
  FOREIGN KEY (burger_id) REFERENCES burgers(id),
  FOREIGN KEY (ingredient_id) REFERENCES ingredients(id)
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
('Turkey Burger', 8.69, 'alternatives', 'An alternative turkey meat burger.', 'turkey_burger.jpg');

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
