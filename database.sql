-- ========================================
-- BASE DE DONNÉES AFIFIFAFOOD
-- Restaurant Management System
-- ========================================

-- Créer la base de données
CREATE DATABASE IF NOT EXISTS afififafood CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE afififafood;

-- ========================================
-- TABLE: users (Utilisateurs)
-- ========================================
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('Admin', 'Caissier') NOT NULL DEFAULT 'Caissier',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    is_active BOOLEAN DEFAULT TRUE,
    INDEX idx_username (username),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insérer l'admin par défaut (mot de passe: admin123)
INSERT INTO users (username, password, role) VALUES 
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin');

-- ========================================
-- TABLE: menu_items (Articles du menu)
-- ========================================
CREATE TABLE IF NOT EXISTS menu_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    price INT NOT NULL,
    category ENUM('Spaghetti', 'Café', 'Boissons', 'Eau', 'Garba') NOT NULL,
    stock INT DEFAULT 0,
    min_stock INT DEFAULT 10,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_availability (is_available),
    INDEX idx_stock (stock)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insérer les articles par défaut
INSERT INTO menu_items (name, price, category, stock, min_stock) VALUES
-- Spaghetti
('Spaghetti Rognon', 500, 'Spaghetti', 50, 10),
('Spaghetti Viande', 700, 'Spaghetti', 50, 10),
('Spaghetti Œuf', 500, 'Spaghetti', 50, 10),
('Spaghetti Rognon Œuf', 700, 'Spaghetti', 50, 10),
('Spaghetti Sardine', 700, 'Spaghetti', 50, 10),
('Rognon Simple', 500, 'Spaghetti', 50, 10),
('Omelette', 300, 'Spaghetti', 50, 10),
('Petit Pois Rognon', 700, 'Spaghetti', 50, 10),
('Petit Pois Viande', 1000, 'Spaghetti', 50, 10),

-- Café
('Petite Tasse', 200, 'Café', 100, 20),
('Grande Tasse', 300, 'Café', 100, 20),
('Les 100F', 100, 'Café', 100, 20),
('Capuccino', 500, 'Café', 80, 15),

-- Boissons
('Coca-Cola Canette', 300, 'Boissons', 120, 30),
('Fanta Canette', 300, 'Boissons', 120, 30),
('Sprite Canette', 300, 'Boissons', 120, 30),
('Coca Petit Bidon', 500, 'Boissons', 80, 20),
('Fanta Petit Bidon', 500, 'Boissons', 80, 20),
('Jus Cocktail', 400, 'Boissons', 60, 15),

-- Eau
('Eau Minérale Petit', 200, 'Eau', 150, 40),
('Eau Minérale Gros', 400, 'Eau', 100, 25),
('Eau Gazeuse', 350, 'Eau', 80, 20),

-- Garba
('Garba Attiéké Poisson', 800, 'Garba', 40, 10),
('Garba Attiéké Poulet', 1000, 'Garba', 40, 10),
('Garba Simple', 500, 'Garba', 50, 15);

-- ========================================
-- TABLE: orders (Commandes)
-- ========================================
CREATE TABLE IF NOT EXISTS orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    total INT NOT NULL,
    payment_method ENUM('Espèces', 'Mobile Money', 'Carte') DEFAULT 'Espèces',
    status ENUM('En cours', 'Validée', 'Annulée') DEFAULT 'Validée',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_date (created_at),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- TABLE: order_items (Détails des commandes)
-- ========================================
CREATE TABLE IF NOT EXISTS order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    menu_item_id INT NOT NULL,
    item_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price INT NOT NULL,
    quantity INT NOT NULL,
    subtotal INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE CASCADE,
    INDEX idx_order (order_id),
    INDEX idx_menu_item (menu_item_id),
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- TABLE: stock_movements (Mouvements de stock)
-- ========================================
CREATE TABLE IF NOT EXISTS stock_movements (
    id INT PRIMARY KEY AUTO_INCREMENT,
    menu_item_id INT NOT NULL,
    type ENUM('Entrée', 'Sortie', 'Ajustement') NOT NULL,
    quantity INT NOT NULL,
    reason VARCHAR(255),
    user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_menu_item (menu_item_id),
    INDEX idx_type (type),
    INDEX idx_date (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- VUES UTILES
-- ========================================

-- Vue: Stock faible
CREATE OR REPLACE VIEW low_stock_items AS
SELECT 
    id,
    name,
    category,
    stock,
    min_stock,
    (min_stock - stock) AS deficit
FROM menu_items
WHERE stock <= min_stock AND is_available = TRUE
ORDER BY deficit DESC;

-- Vue: Statistiques du jour
CREATE OR REPLACE VIEW daily_stats AS
SELECT 
    DATE(created_at) AS date,
    COUNT(*) AS total_orders,
    SUM(total) AS total_sales,
    AVG(total) AS avg_basket
FROM orders
WHERE status = 'Validée'
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Vue: Top ventes
CREATE OR REPLACE VIEW top_selling_items AS
SELECT 
    oi.item_name,
    oi.category,
    SUM(oi.quantity) AS total_quantity,
    SUM(oi.subtotal) AS total_revenue,
    COUNT(DISTINCT oi.order_id) AS order_count
FROM order_items oi
JOIN orders o ON oi.order_id = o.id
WHERE o.status = 'Validée'
GROUP BY oi.menu_item_id, oi.item_name, oi.category
ORDER BY total_revenue DESC;

-- ========================================
-- TRIGGERS
-- ========================================

-- Trigger: Mettre à jour le stock après une commande
DELIMITER $$

CREATE TRIGGER after_order_item_insert
AFTER INSERT ON order_items
FOR EACH ROW
BEGIN
    UPDATE menu_items 
    SET stock = stock - NEW.quantity 
    WHERE id = NEW.menu_item_id;
    
    INSERT INTO stock_movements (menu_item_id, type, quantity, reason, user_id)
    SELECT NEW.menu_item_id, 'Sortie', NEW.quantity, 'Vente', o.user_id
    FROM orders o WHERE o.id = NEW.order_id;
END$$

DELIMITER ;

-- ========================================
-- PROCÉDURES STOCKÉES
-- ========================================

DELIMITER $$

-- Procédure: Réapprovisionner un article
CREATE PROCEDURE restock_item(
    IN p_menu_item_id INT,
    IN p_quantity INT,
    IN p_user_id INT
)
BEGIN
    UPDATE menu_items 
    SET stock = stock + p_quantity 
    WHERE id = p_menu_item_id;
    
    INSERT INTO stock_movements (menu_item_id, type, quantity, reason, user_id)
    VALUES (p_menu_item_id, 'Entrée', p_quantity, 'Réapprovisionnement', p_user_id);
END$$

-- Procédure: Obtenir les statistiques d'une période
CREATE PROCEDURE get_period_stats(
    IN p_start_date DATE,
    IN p_end_date DATE
)
BEGIN
    SELECT 
        DATE(created_at) AS date,
        COUNT(*) AS orders_count,
        SUM(total) AS total_sales,
        AVG(total) AS avg_basket,
        MIN(total) AS min_order,
        MAX(total) AS max_order
    FROM orders
    WHERE DATE(created_at) BETWEEN p_start_date AND p_end_date
        AND status = 'Validée'
    GROUP BY DATE(created_at)
    ORDER BY date;
END$$

-- Procédure: Top articles par catégorie
CREATE PROCEDURE get_top_items_by_category(
    IN p_category VARCHAR(50),
    IN p_limit INT
)
BEGIN
    SELECT 
        oi.item_name,
        SUM(oi.quantity) AS total_sold,
        SUM(oi.subtotal) AS total_revenue
    FROM order_items oi
    JOIN orders o ON oi.order_id = o.id
    WHERE oi.category = p_category AND o.status = 'Validée'
    GROUP BY oi.menu_item_id, oi.item_name
    ORDER BY total_revenue DESC
    LIMIT p_limit;
END$$

DELIMITER ;

-- ========================================
-- INDEX POUR PERFORMANCE
-- ========================================

-- Index composites pour les requêtes fréquentes
CREATE INDEX idx_orders_user_date ON orders(user_id, created_at);
CREATE INDEX idx_order_items_order_item ON order_items(order_id, menu_item_id);
CREATE INDEX idx_menu_category_available ON menu_items(category, is_available);

-- ========================================
-- PERMISSIONS (Exemple)
-- ========================================

-- Créer un utilisateur pour l'application
-- GRANT ALL PRIVILEGES ON afififafood.* TO 'afififafood_user'@'localhost' IDENTIFIED BY 'VotreMDP123!';
-- FLUSH PRIVILEGES;

-- ========================================
-- DONNÉES DE TEST (Optionnel)
-- ========================================

-- Commandes de test
-- INSERT INTO orders (user_id, total) VALUES (1, 1500);
-- INSERT INTO order_items (order_id, menu_item_id, item_name, category, price, quantity, subtotal) 
-- VALUES (1, 1, 'Spaghetti Rognon', 'Spaghetti', 500, 2, 1000);

-- ========================================
-- FIN DU SCRIPT
-- ========================================
