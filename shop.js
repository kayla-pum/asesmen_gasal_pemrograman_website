// Data produk dengan 11 produk (termasuk 4 produk baru)
const products = [
    {
        id: 1,
        name: "Beras Premium",
        price: 12500,
        originalPrice: 15000,
        discount: 17,
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Beras berkualitas tinggi dengan butiran yang utuh dan pulen."
    },
    {
        id: 2,
        name: "Telur Ayam Kampung",
        price: 28000,
        originalPrice: 30000,
        discount: 7,
        image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Telur ayam kampung organik dengan nutrisi tinggi."
    },
    {
        id: 3,
        name: "Daging Sapi Segar",
        price: 95000,
        originalPrice: 120000,
        discount: 21,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Daging sapi segar tanpa lemak, cocok untuk berbagai masakan."
    },
    {
        id: 4,
        name: "Sayur Mix Organik",
        price: 25000,
        originalPrice: 30000,
        discount: 17,
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Paket sayuran organik segar terdiri dari brokoli, wortel, dan buncis."
    },
    {
        id: 5,
        name: "Buah Segar Mix",
        price: 45000,
        originalPrice: 55000,
        discount: 18,
        image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Paket buah segar terdiri dari apel, jeruk, dan pisang."
    },
    {
        id: 6,
        name: "Minyak Goreng Kelapa",
        price: 32000,
        originalPrice: 40000,
        discount: 20,
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Minyak goreng kelapa murni untuk masakan yang lebih sehat."
    },
    {
        id: 7,
        name: "Gula Pasir Organik",
        price: 18000,
        originalPrice: 22000,
        discount: 18,
        image: "https://images.unsplash.com/photo-1621528079968-beb8e5d9d1c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Gula pasir organik dengan rasa manis alami."
    },
    {
        id: 8,
        name: "Susu Murni Segar",
        price: 35000,
        originalPrice: 42000,
        discount: 17,
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Susu murni segar tanpa pengawet dan pasteurisasi."
    },
    // 4 Produk Baru
    {
        id: 9,
        name: "Madu Murni Asli",
        price: 85000,
        originalPrice: 100000,
        discount: 15,
        image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Madu murni asli dari hutan alam Indonesia, tanpa campuran."
    },
    {
        id: 10,
        name: "Kacang Almond Premium",
        price: 75000,
        originalPrice: 90000,
        discount: 17,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Kacang almond premium impor, kaya nutrisi dan vitamin."
    },
    {
        id: 11,
        name: "Ikan Salmon Segar",
        price: 120000,
        originalPrice: 150000,
        discount: 20,
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Ikan salmon segar Norwegia, kaya omega-3 dan protein."
    },
    {
        id: 12,
        name: "Keju Mozzarella",
        price: 45000,
        originalPrice: 55000,
        discount: 18,
        image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Keju mozzarella segar, sempurna untuk pizza dan pasta."
    }
];

// Data riwayat pembelian awal
let purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [
    {
        id: 1,
        date: "2023-10-15 14:30",
        status: "Selesai",
        total: 215000,
        items: [
            { productId: 1, name: "Beras Premium", price: 12500, quantity: 2 },
            { productId: 3, name: "Daging Sapi Segar", price: 95000, quantity: 1 },
            { productId: 5, name: "Buah Segar Mix", price: 45000, quantity: 1 }
        ]
    },
    {
        id: 2,
        date: "2023-10-10 09:15",
        status: "Selesai",
        total: 86000,
        items: [
            { productId: 2, name: "Telur Ayam Kampung", price: 28000, quantity: 1 },
            { productId: 4, name: "Sayur Mix Organik", price: 25000, quantity: 1 },
            { productId: 7, name: "Gula Pasir Organik", price: 18000, quantity: 1 },
            { productId: 8, name: "Susu Murni Segar", price: 35000, quantity: 1 }
        ]
    }
];

// Data keranjang
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentPaymentMethod = null;

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartModal = document.getElementById('cart-modal');
const cartIcon = document.getElementById('cart-icon');
const closeCart = document.getElementById('close-cart');
const continueShopping = document.getElementById('continue-shopping');
const checkoutBtn = document.getElementById('checkout');
const paymentModal = document.getElementById('payment-modal');
const closePayment = document.getElementById('close-payment');
const backToCart = document.getElementById('back-to-cart');
const completePaymentBtn = document.getElementById('complete-payment');
const paymentMethods = document.querySelectorAll('.payment-method');
const paymentDetails = document.getElementById('payment-details');
const emptyCart = document.getElementById('empty-cart');
const navLinks = document.querySelectorAll('.nav-links a');
const menuToggle = document.getElementById('menu-toggle');
const navLinksContainer = document.getElementById('nav-links');
const historyContainer = document.getElementById('history-container');
const emptyHistory = document.getElementById('empty-history');
const navKeranjang = document.getElementById('nav-keranjang');
const navHistory = document.getElementById('nav-history');
const historySection = document.getElementById('history');
const berandaSection = document.getElementById('beranda');
const produkSection = document.getElementById('produk');

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(amount);
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Update cart total
function updateCartTotal() {
    const total = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = formatCurrency(total);
}

// Render products
function renderProducts() {
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-discount">Diskon ${product.discount}%</div>
                <div class="product-price">
                    <span>${formatCurrency(product.originalPrice)}</span>
                    ${formatCurrency(product.price)}
                </div>
                <p>${product.description}</p>
                <div class="product-actions">
                    <button class="btn-add-to-cart" data-id="${product.id}">Tambah ke Keranjang</button>
                    <button class="btn-buy-now" data-id="${product.id}">Beli Sekarang</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });

    // Add event listeners to product buttons
    document.querySelectorAll('.btn-add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });

    document.querySelectorAll('.btn-buy-now').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
            showCartModal();
        });
    });
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`"${product.name}" ditambahkan ke keranjang`);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCartItems();
    updateCartTotal();
}

// Update cart item quantity
function updateCartQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCartItems();
        updateCartTotal();
    }
}

// Render cart items
function renderCartItems() {
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        return;
    }

    emptyCart.style.display = 'none';

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${formatCurrency(item.price)}</div>
            </div>
            <div class="cart-item-actions">
                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                <span class="cart-item-quantity">${item.quantity}</span>
                <button class="quantity-btn increase" data-id="${item.id}">+</button>
                <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    // Add event listeners to cart item buttons
    document.querySelectorAll('.decrease').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const item = cart.find(item => item.id === productId);
            updateCartQuantity(productId, item.quantity - 1);
        });
    });

    document.querySelectorAll('.increase').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const item = cart.find(item => item.id === productId);
            updateCartQuantity(productId, item.quantity + 1);
        });
    });

    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Show cart modal
function showCartModal() {
    renderCartItems();
    updateCartTotal();
    cartModal.style.display = 'flex';
}

// Show payment modal
function showPaymentModal() {
    paymentModal.style.display = 'flex';
    paymentDetails.style.display = 'none';
    currentPaymentMethod = null;
    
    // Reset selected payment method
    paymentMethods.forEach(method => {
        method.classList.remove('selected');
    });
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--primary);
        color: white;
        padding: 15px 20px;
        border-radius: var(--radius);
        box-shadow: var(--shadow);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for notification animation
function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Render payment details based on selected method
function renderPaymentDetails(method) {
    let detailsHTML = '';
    
    if (method === 'qris') {
        detailsHTML = `
            <h4>Pembayaran via QRIS</h4>
            <p>Scan kode QR di bawah ini untuk melakukan pembayaran:</p>
            <div class="qris-code">
                <i class="fas fa-qrcode" style="font-size: 100px; color: var(--primary);"></i>
            </div>
            <p>Atau gunakan kode berikut: <strong>PANGANKU-${Date.now().toString().slice(-6)}</strong></p>
        `;
    } else {
        const bankDetails = {
            mandiri: { name: 'Bank Mandiri', account: '123-456-7890-123', holder: 'PT Panganku Indonesia' },
            bca: { name: 'Bank BCA', account: '987-654-3210', holder: 'PT Panganku Indonesia' },
            bni: { name: 'Bank BNI', account: '567-890-1234', holder: 'PT Panganku Indonesia' }
        };
        
        const bank = bankDetails[method];
        detailsHTML = `
            <h4>Pembayaran via ${bank.name}</h4>
            <p>Silakan transfer ke rekening berikut:</p>
            <div class="account-number">
                <div style="font-size: 20px; font-weight: bold; margin-bottom: 5px;">${bank.account}</div>
                <div>A.n. ${bank.holder}</div>
            </div>
            <p>Total yang harus dibayar: <strong>${cartTotalPrice.textContent}</strong></p>
            <p>Setelah melakukan pembayaran, klik tombol "Selesaikan Pembayaran" di bawah.</p>
        `;
    }
    
    paymentDetails.innerHTML = detailsHTML;
    paymentDetails.style.display = 'block';
}

// Complete payment and add to history
function completePayment() {
    if (cart.length === 0) {
        showNotification('Keranjang belanja kosong. Tidak dapat menyelesaikan pembayaran.');
        return;
    }
    
    if (!currentPaymentMethod) {
        showNotification('Silakan pilih metode pembayaran terlebih dahulu.');
        return;
    }
    
    // Create new history item
    const total = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const historyItem = {
        id: Date.now(),
        date: new Date().toLocaleString('id-ID'),
        status: 'Selesai',
        total: total,
        items: cart.map(item => ({
            productId: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        }))
    };
    
    // Add to history
    purchaseHistory.unshift(historyItem);
    localStorage.setItem('purchaseHistory', JSON.stringify(purchaseHistory));
    
    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Close modals
    paymentModal.style.display = 'none';
    cartModal.style.display = 'none';
    
    // Show notification
    showNotification('Pembayaran berhasil! Pesanan Anda telah ditambahkan ke riwayat pembelian.');
    
    // Update history display if on history page
    if (historySection.style.display === 'block') {
        renderHistory();
    }
}

// Render history
function renderHistory() {
    historyContainer.innerHTML = '';
    
    if (purchaseHistory.length === 0) {
        emptyHistory.style.display = 'block';
        return;
    }
    
    emptyHistory.style.display = 'none';
    
    purchaseHistory.forEach(order => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        
        let itemsHTML = '';
        order.items.forEach(item => {
            itemsHTML += `
                <div class="history-product">
                    <span>${item.name} (${item.quantity}x)</span>
                    <span>${formatCurrency(item.price * item.quantity)}</span>
                </div>
            `;
        });
        
        historyItem.innerHTML = `
            <div class="history-header">
                <div>
                    <div class="history-date">${order.date}</div>
                    <div>ID Pesanan: #${order.id.toString().slice(-6)}</div>
                </div>
                <div class="history-status">${order.status}</div>
            </div>
            <div class="history-products">
                ${itemsHTML}
            </div>
            <div class="history-total">
                <strong>Total: ${formatCurrency(order.total)}</strong>
            </div>
            <div class="history-actions">
                <button class="btn" onclick="reorder(${order.id})">Beli Lagi</button>
                <button class="btn btn-primary" onclick="viewOrderDetails(${order.id})">Detail</button>
            </div>
        `;
        
        historyContainer.appendChild(historyItem);
    });
}

// Reorder function
window.reorder = function(orderId) {
    const order = purchaseHistory.find(o => o.id === orderId);
    if (!order) return;
    
    // Clear current cart
    cart = [];
    
    // Add all items from the order to cart
    order.items.forEach(item => {
        const product = products.find(p => p.id === item.productId);
        if (product) {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: item.quantity
            });
        }
    });
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showCartModal();
    showNotification('Produk dari pesanan sebelumnya telah ditambahkan ke keranjang!');
};

// View order details
window.viewOrderDetails = function(orderId) {
    const order = purchaseHistory.find(o => o.id === orderId);
    if (!order) return;
    
    let itemsHTML = '';
    order.items.forEach(item => {
        itemsHTML += `<li>${item.name} (${item.quantity}x) - ${formatCurrency(item.price * item.quantity)}</li>`;
    });
    
    alert(`Detail Pesanan #${orderId.toString().slice(-6)}\n\nTanggal: ${order.date}\nStatus: ${order.status}\n\nItems:\n${itemsHTML}\n\nTotal: ${formatCurrency(order.total)}`);
};

// Show history section
function showHistorySection() {
    historySection.style.display = 'block';
    berandaSection.style.display = 'none';
    produkSection.style.display = 'none';
    renderHistory();
}

// Show home section
function showHomeSection() {
    historySection.style.display = 'none';
    berandaSection.style.display = 'block';
    produkSection.style.display = 'block';
}

// Initialize the app
function init() {
    // Add notification styles
    addNotificationStyles();
    
    // Render initial content
    renderProducts();
    updateCartCount();
    renderHistory();
    
    // Event Listeners
    cartIcon.addEventListener('click', showCartModal);
    closeCart.addEventListener('click', () => cartModal.style.display = 'none');
    continueShopping.addEventListener('click', () => cartModal.style.display = 'none');
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Keranjang belanja kosong. Tambahkan produk terlebih dahulu.');
            return;
        }
        cartModal.style.display = 'none';
        showPaymentModal();
    });
    
    closePayment.addEventListener('click', () => paymentModal.style.display = 'none');
    backToCart.addEventListener('click', () => {
        paymentModal.style.display = 'none';
        showCartModal();
    });
    
    completePaymentBtn.addEventListener('click', completePayment);
    
    // Payment method selection
    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            paymentMethods.forEach(m => m.classList.remove('selected'));
            this.classList.add('selected');
            currentPaymentMethod = this.getAttribute('data-method');
            renderPaymentDetails(currentPaymentMethod);
        });
    });
    
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Handle navigation
            const target = this.getAttribute('href');
            if (target === '#history') {
                showHistorySection();
            } else if (target === '#beranda' || target === '#produk') {
                showHomeSection();
            } else if (target === '#keranjang') {
                showCartModal();
            } else if (target === '#tentang') {
                // Untuk tautan tentang kami, tetap di beranda
                showHomeSection();
                // Scroll ke footer (bagian tentang kami ada di footer)
                window.scrollTo({
                    top: document.body.scrollHeight,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            navLinksContainer.classList.remove('active');
        });
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
        if (e.target === paymentModal) {
            paymentModal.style.display = 'none';
        }
    });
    
    // Initialize active nav link
    document.querySelector('.nav-links a[href="#beranda"]').classList.add('active');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);