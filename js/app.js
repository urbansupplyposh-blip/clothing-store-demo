// ===== PRODUCT DATA =====
const products = [
    {
        id: 1,
        name: 'Premium Cotton Oxford',
        category: 'Shirts',
        description: 'Classic fit, breathable fabric',
        price: 89,
        icon: 'fa-tshirt',
        class: 'shirt'
    },
    {
        id: 2,
        name: 'Tailored Wool Blazer',
        category: 'Outerwear',
        description: 'Slim fit, Italian wool blend',
        price: 249,
        icon: 'fa-user-tie',
        class: 'blazer'
    },
    {
        id: 3,
        name: 'Slim Fit Chinos',
        category: 'Pants',
        description: 'Stretch cotton, versatile style',
        price: 79,
        icon: 'fa-running',
        class: 'pants'
    },
    {
        id: 4,
        name: 'Italian Leather Belt',
        category: 'Accessories',
        description: 'Full-grain leather, brass buckle',
        price: 65,
        icon: 'fa-circle',
        class: 'accessory'
    },
    {
        id: 5,
        name: 'Cashmere Crew Neck',
        category: 'Knitwear',
        description: '100% Mongolian cashmere',
        price: 189,
        icon: 'fa-socks',
        class: 'sweater'
    },
    {
        id: 6,
        name: 'Classic Oxford Shoes',
        category: 'Footwear',
        description: 'Handcrafted leather, Goodyear welt',
        price: 195,
        icon: 'fa-shoe-prints',
        class: 'shoes'
    }
];

// ===== CART STATE =====
let cart = JSON.parse(localStorage.getItem('luxe_cart')) || [];

// ===== UTILITY FUNCTIONS =====
const formatPrice = (price) => `$${price}`;

const saveCart = () => {
    localStorage.setItem('luxe_cart', JSON.stringify(cart));
    updateCartCount();
};

const updateCartCount = () => {
    const countElements = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    countElements.forEach(el => {
        el.textContent = totalItems;
        el.style.display = totalItems > 0 ? 'flex' : 'none';
    });
};

const showToast = (message) => {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    if (toast && toastMessage) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
};

// ===== CART FUNCTIONS =====
const addToCart = (productId, quantity = 1) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            icon: product.icon,
            class: product.class,
            quantity: quantity
        });
    }
    
    saveCart();
    showToast(`${product.name} added to cart`);
};

const removeFromCart = (productId) => {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    renderCheckout();
};

const updateQuantity = (productId, change) => {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    renderCart();
    renderCheckout();
};

const clearCart = () => {
    cart = [];
    saveCart();
};

const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 0; // Free shipping
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    return { subtotal, shipping, tax, total };
};

// ===== RENDER FUNCTIONS =====
const renderCart = () => {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        updateSummary(0, 0, 0, 0);
        return;
    }

    cartItemsContainer.style.display = 'block';
    if (emptyCart) emptyCart.style.display = 'none';

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image ${item.class}">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>${formatPrice(item.price)} each</p>
            </div>
            <div class="quantity-control">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                <span class="quantity-value">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <div class="cart-item-price">${formatPrice(item.price * item.quantity)}</div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove item">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `).join('');

    const { subtotal, shipping, tax, total } = calculateTotals();
    updateSummary(subtotal, shipping, tax, total);
};

const updateSummary = (subtotal, shipping, tax, total) => {
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
    if (taxEl) taxEl.textContent = formatPrice(tax);
    if (totalEl) totalEl.textContent = formatPrice(total);
};

const renderCheckout = () => {
    const checkoutItems = document.getElementById('checkout-items');
    if (!checkoutItems) return;

    if (cart.length === 0) {
        checkoutItems.innerHTML = '<p class="empty-checkout">Your cart is empty</p>';
        updateCheckoutSummary(0, 0, 0, 0);
        return;
    }

    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <div class="checkout-item-image ${item.class}">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="checkout-item-details">
                <h4>${item.name}</h4>
                <p>Qty: ${item.quantity}</p>
            </div>
            <div class="checkout-item-price">${formatPrice(item.price * item.quantity)}</div>
        </div>
    `).join('');

    const { subtotal, shipping, tax, total } = calculateTotals();
    updateCheckoutSummary(subtotal, shipping, tax, total);
};

const updateCheckoutSummary = (subtotal, shipping, tax, total) => {
    const subtotalEl = document.getElementById('checkout-subtotal');
    const shippingEl = document.getElementById('checkout-shipping');
    const taxEl = document.getElementById('checkout-tax');
    const totalEl = document.getElementById('checkout-total');

    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
    if (taxEl) taxEl.textContent = formatPrice(tax);
    if (totalEl) totalEl.textContent = formatPrice(total);
};

// ===== CHECKOUT FORM =====
const handleCheckout = (e) => {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Validate cart has items
    if (cart.length === 0) {
        showToast('Your cart is empty');
        return;
    }

    // Simulate order processing
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;

    setTimeout(() => {
        // Generate order number
        const orderNumber = '#LUX-' + Date.now().toString().slice(-6);
        const email = formData.get('email');
        
        // Show success modal
        const modal = document.getElementById('success-modal');
        const orderNumberEl = document.getElementById('order-number');
        const orderEmailEl = document.getElementById('order-email');
        
        if (orderNumberEl) orderNumberEl.textContent = orderNumber;
        if (orderEmailEl) orderEmailEl.textContent = email;
        
        modal.classList.add('active');
        
        // Clear cart
        clearCart();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Reset form
        form.reset();
    }, 2000);
};

// ===== PAYMENT METHOD SELECTION =====
const initPaymentMethods = () => {
    const paymentMethods = document.querySelectorAll('.payment-method');
    paymentMethods.forEach(method => {
        method.addEventListener('click', () => {
            paymentMethods.forEach(m => m.classList.remove('active'));
            method.classList.add('active');
            method.querySelector('input').checked = true;
        });
    });
};

// ===== MOBILE MENU =====
const initMobileMenu = () => {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
};

// ===== INPUT FORMATTING =====
const initInputFormatting = () => {
    // Card number formatting
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            value = value.slice(0, 16);
            const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formatted;
        });
    }

    // Expiry date formatting
    const expiry = document.getElementById('expiry');
    if (expiry) {
        expiry.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }

    // CVV formatting
    const cvv = document.getElementById('cvv');
    if (cvv) {
        cvv.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
        });
    }

    // Phone formatting
    const phone = document.getElementById('phone');
    if (phone) {
        phone.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            } else if (value.length >= 3) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            }
            e.target.value = value;
        });
    }
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize cart count
    updateCartCount();
    
    // Render cart page
    renderCart();
    
    // Render checkout page
    renderCheckout();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize payment methods
    initPaymentMethods();
    
    // Initialize input formatting
    initInputFormatting();
    
    // Checkout form handler
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
});

// Make functions globally available for onclick handlers
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
