// ======== SIMULATION DE BASE DE DONNÉES MYSQL ========
// En production, cela serait remplacé par des appels API vers un backend PHP/MySQL

// Initialisation du LocalStorage comme base de données
function initDB() {
    if (!localStorage.getItem('afififafood_users')) {
        const defaultUsers = [
            { id: 1, username: 'admin', password: 'admin123', role: 'Admin' }
        ];
        localStorage.setItem('afififafood_users', JSON.stringify(defaultUsers));
    }
    
    if (!localStorage.getItem('afififafood_menu')) {
        const defaultMenu = [
            // Spaghetti
            { id: 1, name: 'Spaghetti Rognon', price: 500, category: 'Spaghetti', stock: 50, minStock: 10 },
            { id: 2, name: 'Spaghetti Viande', price: 700, category: 'Spaghetti', stock: 50, minStock: 10 },
            { id: 3, name: 'Spaghetti Œuf', price: 500, category: 'Spaghetti', stock: 50, minStock: 10 },
            { id: 4, name: 'Spaghetti Rognon Œuf', price: 700, category: 'Spaghetti', stock: 50, minStock: 10 },
            { id: 5, name: 'Spaghetti Sardine', price: 700, category: 'Spaghetti', stock: 50, minStock: 10 },
            { id: 6, name: 'Rognon Simple', price: 500, category: 'Spaghetti', stock: 50, minStock: 10 },
            { id: 7, name: 'Omelette', price: 300, category: 'Spaghetti', stock: 50, minStock: 10 },
            { id: 8, name: 'Petit Pois Rognon', price: 700, category: 'Spaghetti', stock: 50, minStock: 10 },
            { id: 9, name: 'Petit Pois Viande', price: 1000, category: 'Spaghetti', stock: 50, minStock: 10 },
            
            // Café
            { id: 10, name: 'Petite Tasse', price: 200, category: 'Café', stock: 100, minStock: 20 },
            { id: 11, name: 'Grande Tasse', price: 300, category: 'Café', stock: 100, minStock: 20 },
            { id: 12, name: 'Les 100F', price: 100, category: 'Café', stock: 100, minStock: 20 },
            { id: 13, name: 'Capuccino', price: 500, category: 'Café', stock: 80, minStock: 15 },
            
            // Boissons
            { id: 14, name: 'Coca-Cola Canette', price: 300, category: 'Boissons', stock: 120, minStock: 30 },
            { id: 15, name: 'Fanta Canette', price: 300, category: 'Boissons', stock: 120, minStock: 30 },
            { id: 16, name: 'Sprite Canette', price: 300, category: 'Boissons', stock: 120, minStock: 30 },
            { id: 17, name: 'Coca Petit Bidon', price: 500, category: 'Boissons', stock: 80, minStock: 20 },
            { id: 18, name: 'Fanta Petit Bidon', price: 500, category: 'Boissons', stock: 80, minStock: 20 },
            { id: 19, name: 'Jus Cocktail', price: 400, category: 'Boissons', stock: 60, minStock: 15 },
            
            // Eau
            { id: 20, name: 'Eau Minérale Petit', price: 200, category: 'Eau', stock: 150, minStock: 40 },
            { id: 21, name: 'Eau Minérale Gros', price: 400, category: 'Eau', stock: 100, minStock: 25 },
            { id: 22, name: 'Eau Gazeuse', price: 350, category: 'Eau', stock: 80, minStock: 20 },
            
            // Garba
            { id: 23, name: 'Garba Attiéké Poisson', price: 800, category: 'Garba', stock: 40, minStock: 10 },
            { id: 24, name: 'Garba Attiéké Poulet', price: 1000, category: 'Garba', stock: 40, minStock: 10 },
            { id: 25, name: 'Garba Simple', price: 500, category: 'Garba', stock: 50, minStock: 15 }
        ];
        localStorage.setItem('afififafood_menu', JSON.stringify(defaultMenu));
    }
    
    if (!localStorage.getItem('afififafood_orders')) {
        localStorage.setItem('afififafood_orders', JSON.stringify([]));
    }
}

// ======== GESTION DE L'AUTHENTIFICATION ========
let currentUser = null;

function showLogin() {
    document.getElementById('loginForm').classList.add('active');
    document.getElementById('registerForm').classList.remove('active');
}

function showRegister() {
    document.getElementById('registerForm').classList.add('active');
    document.getElementById('loginForm').classList.remove('active');
}

function login(event) {
    event.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = JSON.parse(localStorage.getItem('afififafood_users'));
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        showMainApp();
    } else {
        alert('Nom d\'utilisateur ou mot de passe incorrect !');
    }
}

function register(event) {
    event.preventDefault();
    const username = document.getElementById('regUsername').value;
    const password = document.getElementById('regPassword').value;
    const role = document.getElementById('regRole').value;
    
    const users = JSON.parse(localStorage.getItem('afififafood_users'));
    
    if (users.find(u => u.username === username)) {
        alert('Ce nom d\'utilisateur existe déjà !');
        return;
    }
    
    const newUser = {
        id: users.length + 1,
        username,
        password,
        role
    };
    
    users.push(newUser);
    localStorage.setItem('afififafood_users', JSON.stringify(users));
    
    alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
    showLogin();
    document.getElementById('regUsername').value = '';
    document.getElementById('regPassword').value = '';
}

function showMainApp() {
    document.getElementById('authPage').style.display = 'none';
    document.getElementById('mainApp').style.display = 'flex';
    document.getElementById('userInfo').textContent = `${currentUser.username} (${currentUser.role})`;
    
    // Afficher/masquer les options admin
    if (currentUser.role === 'Admin') {
        document.getElementById('userManagementNav').style.display = 'flex';
        document.getElementById('addMenuItemBtn').style.display = 'block';
        document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'block');
    } else {
        document.getElementById('userManagementNav').style.display = 'none';
        document.getElementById('addMenuItemBtn').style.display = 'none';
        document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');
    }
    
    updateCurrentDate();
    loadMenuItems();
    loadDashboard();
}

function logout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        currentUser = null;
        sessionStorage.removeItem('currentUser');
        document.getElementById('authPage').style.display = 'flex';
        document.getElementById('mainApp').style.display = 'none';
        cart = [];
    }
}

// ======== NAVIGATION ========
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    
    document.getElementById(`page-${pageName}`).classList.add('active');
    document.querySelector(`[data-page="${pageName}"]`).classList.add('active');
    
    // Charger les données spécifiques à la page
    switch(pageName) {
        case 'accueil':
            loadDashboard();
            break;
        case 'commande':
            loadMenuItems();
            renderCart();
            break;
        case 'menu':
            loadMenuManagement();
            break;
        case 'stock':
            loadStockManagement();
            break;
        case 'journal':
            loadSalesJournal();
            break;
        case 'stats':
            loadStatistics();
            break;
        case 'utilisateurs':
            loadUsers();
            break;
    }
}

function updateCurrentDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString('fr-FR', options);
}

// ======== GESTION DU PANIER ========
let cart = [];

function addToCart(itemId) {
    const menu = JSON.parse(localStorage.getItem('afififafood_menu'));
    const item = menu.find(i => i.id === itemId);
    
    if (!item || item.stock <= 0) {
        alert('Cet article n\'est plus en stock !');
        return;
    }
    
    const cartItem = cart.find(i => i.id === itemId);
    
    if (cartItem) {
        if (cartItem.quantity >= item.stock) {
            alert('Stock insuffisant !');
            return;
        }
        cartItem.quantity++;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            category: item.category,
            quantity: 1
        });
    }
    
    renderCart();
}

function updateCartQuantity(itemId, delta) {
    const cartItem = cart.find(i => i.id === itemId);
    const menu = JSON.parse(localStorage.getItem('afififafood_menu'));
    const menuItem = menu.find(i => i.id === itemId);
    
    if (cartItem) {
        cartItem.quantity += delta;
        
        if (cartItem.quantity <= 0) {
            cart = cart.filter(i => i.id !== itemId);
        } else if (cartItem.quantity > menuItem.stock) {
            alert('Stock insuffisant !');
            cartItem.quantity = menuItem.stock;
        }
        
        renderCart();
    }
}

function renderCart() {
    const cartDiv = document.getElementById('cart');
    const categoryTotalsDiv = document.getElementById('categoryTotals');
    const totalDiv = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartDiv.innerHTML = '<p style="text-align: center; color: #999;">Panier vide</p>';
        categoryTotalsDiv.innerHTML = '';
        totalDiv.textContent = '0 F';
        return;
    }
    
    // Afficher les articles
    cartDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price} F × ${item.quantity}</p>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateCartQuantity(${item.id}, -1)">−</button>
                <span class="qty-display">${item.quantity}</span>
                <button class="qty-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');
    
    // Calculer les sous-totaux par catégorie
    const categoryTotals = {};
    cart.forEach(item => {
        if (!categoryTotals[item.category]) {
            categoryTotals[item.category] = 0;
        }
        categoryTotals[item.category] += item.price * item.quantity;
    });
    
    categoryTotalsDiv.innerHTML = Object.entries(categoryTotals).map(([category, total]) => `
        <div class="category-total">
            <span>${category}:</span>
            <strong>${total.toLocaleString()} F</strong>
        </div>
    `).join('');
    
    // Total global
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalDiv.textContent = `${total.toLocaleString()} F`;
}

function validateOrder() {
    if (cart.length === 0) {
        alert('Votre panier est vide !');
        return;
    }
    
    // Créer la commande
    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        user: currentUser.username
    };
    
    // Sauvegarder la commande
    const orders = JSON.parse(localStorage.getItem('afififafood_orders'));
    orders.push(order);
    localStorage.setItem('afififafood_orders', JSON.stringify(orders));
    
    // Mettre à jour le stock
    const menu = JSON.parse(localStorage.getItem('afififafood_menu'));
    cart.forEach(cartItem => {
        const menuItem = menu.find(m => m.id === cartItem.id);
        if (menuItem) {
            menuItem.stock -= cartItem.quantity;
        }
    });
    localStorage.setItem('afififafood_menu', JSON.stringify(menu));
    
    // Imprimer le ticket
    printReceipt(order);
    
    // Vider le panier
    cart = [];
    renderCart();
    loadMenuItems();
    
    alert('Commande validée avec succès !');
}

// ======== IMPRESSION TICKET ========
function printReceipt(order) {
    const receipt = `
        <div class="receipt">
            <div class="receipt-header">
                <h2>🍝 AFIFIFAFOOD</h2>
                <p>Tél: 0141321927</p>
                <p>${new Date(order.date).toLocaleString('fr-FR')}</p>
                <p>Caissier: ${order.user}</p>
            </div>
            
            <div class="receipt-items">
                ${order.items.map(item => `
                    <div class="receipt-item">
                        <span>${item.name} x${item.quantity}</span>
                        <span>${(item.price * item.quantity).toLocaleString()} F</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="receipt-footer">
                <div class="receipt-total">
                    <span>TOTAL:</span>
                    <span>${order.total.toLocaleString()} F</span>
                </div>
                <p style="text-align: center; margin-top: 15px;">Merci de votre visite !</p>
                <p style="text-align: center;">À bientôt</p>
            </div>
        </div>
    `;
    
    document.getElementById('printArea').innerHTML = receipt;
    document.getElementById('printArea').style.display = 'block';
    window.print();
    document.getElementById('printArea').style.display = 'none';
}

// ======== GESTION DU MENU ========
function loadMenuItems() {
    const menu = JSON.parse(localStorage.getItem('afififafood_menu'));
    const menuDiv = document.getElementById('menuItems');
    
    menuDiv.innerHTML = menu.map(item => `
        <div class="menu-item" onclick="addToCart(${item.id})">
            <h4>${item.name}</h4>
            <p class="price">${item.price.toLocaleString()} F</p>
            <p class="stock-info">Stock: ${item.stock}</p>
        </div>
    `).join('');
}

function filterMenu() {
    const search = document.getElementById('searchMenu').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const menu = JSON.parse(localStorage.getItem('afififafood_menu'));
    
    const filtered = menu.filter(item => {
        const matchSearch = item.name.toLowerCase().includes(search);
        const matchCategory = !category || item.category === category;
        return matchSearch && matchCategory;
    });
    
    const menuDiv = document.getElementById('menuItems');
    menuDiv.innerHTML = filtered.map(item => `
        <div class="menu-item" onclick="addToCart(${item.id})">
            <h4>${item.name}</h4>
            <p class="price">${item.price.toLocaleString()} F</p>
            <p class="stock-info">Stock: ${item.stock}</p>
        </div>
    `).join('');
}

function loadMenuManagement() {
    const menu = JSON.parse(localStorage.getItem('afififafood_menu'));
    const categories = [...new Set(menu.map(item => item.category))];
    
    const managementDiv = document.getElementById('menuManagement');
    
    managementDiv.innerHTML = categories.map(category => {
        const items = menu.filter(item => item.category === category);
        
        return `
            <div class="category-section">
                <h3>${category}</h3>
                <table class="items-table">
                    <thead>
                        <tr>
                            <th>Article</th>
                            <th>Prix</th>
                            <th>Stock</th>
                            ${currentUser.role === 'Admin' ? '<th>Actions</th>' : ''}
                        </tr>
                    </thead>
                    <tbody>
                        ${items.map(item => `
                            <tr>
                                <td>${item.name}</td>
                                <td>${item.price.toLocaleString()} F</td>
                                <td>${item.stock}</td>
                                ${currentUser.role === 'Admin' ? `
                                    <td>
                                        <div class="action-buttons">
                                            <button class="btn-edit" onclick="editMenuItem(${item.id})">✏️ Éditer</button>
                                            <button class="btn-delete" onclick="deleteMenuItem(${item.id})">🗑️ Supprimer</button>
                                        </div>
                                    </td>
                                ` : ''}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }).join('');
}

function showAddItemModal() {
    document.getElementById('addItemModal').style.display = 'block';
}

function closeAddItemModal() {
    document.getElementById('addItemModal').style.display = 'none';
}

function addMenuItem(event) {
    event.preventDefault();
    
    const menu = JSON.parse(localStorage.getItem('afififafood_menu'));
    const newItem = {
        id: Math.max(...menu.map(i => i.id)) + 1,
        name: document.getElementById('itemName').value,
        price: parseInt(document.getElementById('itemPrice').value),
        category: document.getElementById('itemCategory').value,
        stock: parseInt(document.getElementById('itemStock').value),
        minStock: parseInt(document.getElementById('itemMinStock').value)
    };
    
    menu.push(newItem);
    localStorage.setItem('afififafood_menu', JSON.stringify(menu));
    
    closeAddItemModal();
    loadMenuManagement();
    alert('Article ajouté avec succès !');
}

function editMenuItem(id) {
    const menu = JSON.parse(localStorage.getItem('afififafood_menu'));
    const item = menu.find(i => i.id === id);
    
    const newName = prompt('Nouveau nom:', item.name);
    const newPrice = prompt('Nouveau prix:', item.price);
    
    if (newName && newPrice) {
        item.name = newName;
        item.price = parseInt(newPrice);
        localStorage.setItem('afififafood_menu', JSON.stringify(menu));
        loadMenuManagement();
    }
}

function deleteMenuItem(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) {
        let menu = JSON.parse(localStorage.getItem('afififafood_menu'));
        menu = menu.filter(i => i.id !== id);
        localStorage.setItem('afififafood_menu', JSON.stringify(menu));
        loadMenuManagement();
    }
}

// ======== GESTION DU STOCK ========
function loadStockManagement() {
    const menu = JSON.parse(localStorage.getItem('afififafood_menu'));
    const stockDiv = document.getElementById('stockManagement');
    
    const isAdmin = currentUser.role === 'Admin';
    
    stockDiv.innerHTML = `
        <table class="stock-table">
            <thead>
                <tr>
                    <th>Article</th>
                    <th>Catégorie</th>
                    <th>Stock Actuel</th>
                    <th>Seuil Minimum</th>
                    <th>Statut</th>
                    ${isAdmin ? '<th>Actions</th>' : ''}
                </tr>
            </thead>
            <tbody>
                ${menu.map(item => {
                    const status = item.stock <= item.minStock ? 'stock-low' : 'stock-ok';
                    const statusText = item.stock <= item.minStock ? '⚠️ Rupture' : '✅ OK';
                    
                    return `
                        <tr>
                            <td>${item.name}</td>
                            <td>${item.category}</td>
                            <td class="${status}">${item.stock}</td>
                            <td>${item.minStock}</td>
                            <td class="${status}">${statusText}</td>
                            ${isAdmin ? `
                                <td>
                                    <button class="btn-restock" onclick="restockItem(${item.id})">
                                        📦 Réapprovisionner
                                    </button>
                                </td>
                            ` : ''}
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
}

function restockItem(id) {
    const menu = JSON.parse(localStorage.getItem('afififafood_menu'));
    const item = menu.find(i => i.id === id);
    
    const quantity = prompt(`Quantité à ajouter pour "${item.name}":`, '50');
    
    if (quantity && !isNaN(quantity)) {
        item.stock += parseInt(quantity);
        localStorage.setItem('afififafood_menu', JSON.stringify(menu));
        loadStockManagement();
        loadDashboard();
    }
}

// ======== TABLEAU DE BORD ========
function loadDashboard() {
    const orders = JSON.parse(localStorage.getItem('afififafood_orders'));
    const today = new Date().toDateString();
    
    const todayOrders = orders.filter(o => new Date(o.date).toDateString() === today);
    const dailySales = todayOrders.reduce((sum, o) => sum + o.total, 0);
    const avgBasket = todayOrders.length > 0 ? dailySales / todayOrders.length : 0;
    
    document.getElementById('dailySales').textContent = `${dailySales.toLocaleString()} F`;
    document.getElementById('dailyOrders').textContent = todayOrders.length;
    document.getElementById('avgBasket').textContent = `${Math.round(avgBasket).toLocaleString()} F`;
    
    // Alertes de stock
    const menu = JSON.parse(localStorage.getItem('afififafood_menu'));
    const lowStock = menu.filter(item => item.stock <= item.minStock);
    
    const alertsDiv = document.getElementById('stockAlerts');
    if (lowStock.length > 0) {
        alertsDiv.innerHTML = `
            <div class="card">
                <h3 style="color: var(--danger);">⚠️ Alertes de Stock</h3>
                ${lowStock.map(item => `
                    <div class="alert alert-warning">
                        <div>
                            <h4>${item.name}</h4>
                            <p>Stock actuel: ${item.stock} (Seuil: ${item.minStock})</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    } else {
        alertsDiv.innerHTML = '';
    }
    
    // Dernières commandes
    const recentOrders = orders.slice(-5).reverse();
    const recentDiv = document.getElementById('recentOrders');
    
    if (recentOrders.length === 0) {
        recentDiv.innerHTML = '<p style="text-align: center; color: #999;">Aucune commande récente</p>';
    } else {
        recentDiv.innerHTML = recentOrders.map(order => `
            <div class="order-item">
                <div class="order-header">
                    <strong>${new Date(order.date).toLocaleString('fr-FR')}</strong>
                    <strong style="color: var(--primary-orange);">${order.total.toLocaleString()} F</strong>
                </div>
                <p style="color: var(--text-light);">${order.items.length} article(s) - ${order.user}</p>
            </div>
        `).join('');
    }
}

// ======== JOURNAL DES VENTES ========
function loadSalesJournal() {
    const orders = JSON.parse(localStorage.getItem('afififafood_orders'));
    
    // Grouper par date
    const ordersByDate = {};
    orders.forEach(order => {
        const date = new Date(order.date).toLocaleDateString('fr-FR');
        if (!ordersByDate[date]) {
            ordersByDate[date] = [];
        }
        ordersByDate[date].push(order);
    });
    
    const journalDiv = document.getElementById('salesJournal');
    
    if (orders.length === 0) {
        journalDiv.innerHTML = '<p style="text-align: center; color: #999;">Aucune vente enregistrée</p>';
        return;
    }
    
    journalDiv.innerHTML = Object.entries(ordersByDate).reverse().map(([date, dayOrders]) => {
        const dayTotal = dayOrders.reduce((sum, o) => sum + o.total, 0);
        
        // Grouper par catégorie
        const categoryTotals = {};
        dayOrders.forEach(order => {
            order.items.forEach(item => {
                if (!categoryTotals[item.category]) {
                    categoryTotals[item.category] = 0;
                }
                categoryTotals[item.category] += item.price * item.quantity;
            });
        });
        
        return `
            <div class="journal-day">
                <h3>📅 ${date}</h3>
                ${dayOrders.map(order => `
                    <div class="order-item">
                        <div class="order-header">
                            <span>${new Date(order.date).toLocaleTimeString('fr-FR')}</span>
                            <strong>${order.total.toLocaleString()} F</strong>
                        </div>
                        <div class="order-details">
                            ${Object.entries(
                                order.items.reduce((acc, item) => {
                                    if (!acc[item.category]) acc[item.category] = [];
                                    acc[item.category].push(item);
                                    return acc;
                                }, {})
                            ).map(([category, items]) => `
                                <div class="order-category">
                                    <strong>${category}:</strong>
                                    ${items.map(item => 
                                        `${item.name} x${item.quantity} (${(item.price * item.quantity).toLocaleString()} F)`
                                    ).join(', ')}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
                
                <div style="background: var(--bg-light); padding: 15px; border-radius: 10px; margin-top: 15px;">
                    <h4 style="margin-bottom: 10px;">Sous-totaux par catégorie:</h4>
                    ${Object.entries(categoryTotals).map(([category, total]) => `
                        <div style="display: flex; justify-content: space-between; margin: 5px 0;">
                            <span>${category}:</span>
                            <strong>${total.toLocaleString()} F</strong>
                        </div>
                    `).join('')}
                </div>
                
                <div class="day-total">
                    TOTAL DU JOUR: ${dayTotal.toLocaleString()} F
                </div>
            </div>
        `;
    }).join('');
    
    // Total global
    const globalTotal = orders.reduce((sum, o) => sum + o.total, 0);
    journalDiv.innerHTML += `
        <div class="card" style="background: linear-gradient(135deg, var(--primary-orange), var(--secondary-orange)); color: white; text-align: center;">
            <h2>TOTAL GLOBAL DES VENTES</h2>
            <p class="stat-value">${globalTotal.toLocaleString()} F</p>
        </div>
    `;
}

function filterJournal() {
    const filterDate = document.getElementById('filterDate').value;
    if (!filterDate) {
        loadSalesJournal();
        return;
    }
    
    const orders = JSON.parse(localStorage.getItem('afififafood_orders'));
    const filtered = orders.filter(o => {
        const orderDate = new Date(o.date).toISOString().split('T')[0];
        return orderDate === filterDate;
    });
    
    // Afficher les résultats filtrés (code similaire à loadSalesJournal)
    const journalDiv = document.getElementById('salesJournal');
    
    if (filtered.length === 0) {
        journalDiv.innerHTML = '<p style="text-align: center; color: #999;">Aucune vente pour cette date</p>';
        return;
    }
    
    const dayTotal = filtered.reduce((sum, o) => sum + o.total, 0);
    journalDiv.innerHTML = `
        <div class="journal-day">
            <h3>📅 ${new Date(filterDate).toLocaleDateString('fr-FR')}</h3>
            ${filtered.map(order => `
                <div class="order-item">
                    <div class="order-header">
                        <span>${new Date(order.date).toLocaleTimeString('fr-FR')}</span>
                        <strong>${order.total.toLocaleString()} F</strong>
                    </div>
                </div>
            `).join('')}
            <div class="day-total">TOTAL: ${dayTotal.toLocaleString()} F</div>
        </div>
    `;
}

function exportCSV() {
    const orders = JSON.parse(localStorage.getItem('afififafood_orders'));
    
    let csv = 'Date,Heure,Article,Catégorie,Quantité,Prix Unitaire,Total,Caissier\n';
    
    orders.forEach(order => {
        const date = new Date(order.date).toLocaleDateString('fr-FR');
        const time = new Date(order.date).toLocaleTimeString('fr-FR');
        
        order.items.forEach(item => {
            csv += `${date},${time},${item.name},${item.category},${item.quantity},${item.price},${item.price * item.quantity},${order.user}\n`;
        });
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `afififafood_ventes_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
}

// ======== STATISTIQUES ========
function loadStatistics() {
    const orders = JSON.parse(localStorage.getItem('afififafood_orders'));
    
    // Ventes des 7 derniers jours
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        last7Days.push(date.toDateString());
    }
    
    const salesByDay = last7Days.map(day => {
        const dayOrders = orders.filter(o => new Date(o.date).toDateString() === day);
        return dayOrders.reduce((sum, o) => sum + o.total, 0);
    });
    
    // Simple graphique avec barres
    const maxSale = Math.max(...salesByDay);
    const chartHTML = last7Days.map((day, i) => {
        const height = maxSale > 0 ? (salesByDay[i] / maxSale) * 200 : 0;
        return `
            <div style="display: inline-block; width: 13%; text-align: center; vertical-align: bottom;">
                <div style="height: 200px; display: flex; align-items: flex-end; justify-content: center;">
                    <div style="width: 100%; background: linear-gradient(to top, var(--primary-orange), var(--secondary-orange)); height: ${height}px; border-radius: 5px;"></div>
                </div>
                <p style="margin-top: 10px; font-size: 0.85em;">${new Date(day).toLocaleDateString('fr-FR', {weekday: 'short'})}</p>
                <p style="font-weight: 600; color: var(--primary-orange);">${salesByDay[i].toLocaleString()} F</p>
            </div>
        `;
    }).join('');
    
    document.getElementById('salesChart').outerHTML = `<div id="salesChart" style="padding: 20px;">${chartHTML}</div>`;
    
    // Performance par catégorie
    const categoryStats = {};
    orders.forEach(order => {
        order.items.forEach(item => {
            if (!categoryStats[item.category]) {
                categoryStats[item.category] = 0;
            }
            categoryStats[item.category] += item.price * item.quantity;
        });
    });
    
    const maxCategory = Math.max(...Object.values(categoryStats));
    const categoryStatsDiv = document.getElementById('categoryStats');
    categoryStatsDiv.innerHTML = Object.entries(categoryStats).map(([category, total]) => {
        const percentage = maxCategory > 0 ? (total / maxCategory) * 100 : 0;
        return `
            <div class="stat-bar">
                <div class="stat-bar-header">
                    <strong>${category}</strong>
                    <strong>${total.toLocaleString()} F</strong>
                </div>
                <div class="stat-bar-fill" style="width: ${percentage}%"></div>
            </div>
        `;
    }).join('');
    
    // Top 10 meilleures ventes
    const itemStats = {};
    orders.forEach(order => {
        order.items.forEach(item => {
            if (!itemStats[item.name]) {
                itemStats[item.name] = { quantity: 0, revenue: 0 };
            }
            itemStats[item.name].quantity += item.quantity;
            itemStats[item.name].revenue += item.price * item.quantity;
        });
    });
    
    const topItems = Object.entries(itemStats)
        .sort((a, b) => b[1].revenue - a[1].revenue)
        .slice(0, 10);
    
    const topSalesDiv = document.getElementById('topSales');
    topSalesDiv.innerHTML = topItems.map(([name, stats], index) => `
        <div class="stat-bar">
            <div class="stat-bar-header">
                <span>${index + 1}. ${name}</span>
                <strong>${stats.revenue.toLocaleString()} F</strong>
            </div>
            <p style="font-size: 0.9em; color: var(--text-light); margin-top: 5px;">
                ${stats.quantity} unités vendues
            </p>
        </div>
    `).join('');
    
    // Panier moyen global
    const avgBasket = orders.length > 0 ? 
        orders.reduce((sum, o) => sum + o.total, 0) / orders.length : 0;
    document.getElementById('globalAvgBasket').textContent = `${Math.round(avgBasket).toLocaleString()} F`;
}

// ======== GESTION DES UTILISATEURS ========
function loadUsers() {
    const users = JSON.parse(localStorage.getItem('afififafood_users'));
    const usersDiv = document.getElementById('usersList');
    
    usersDiv.innerHTML = `
        <table class="users-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nom d'utilisateur</th>
                    <th>Rôle</th>
                </tr>
            </thead>
            <tbody>
                ${users.map(user => `
                    <tr>
                        <td>${user.id}</td>
                        <td>${user.username}</td>
                        <td>
                            <span class="role-badge role-${user.role.toLowerCase()}">
                                ${user.role}
                            </span>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// ======== INITIALISATION ========
window.onload = function() {
    initDB();
    
    // Vérifier si l'utilisateur est déjà connecté
    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showMainApp();
    }
};
