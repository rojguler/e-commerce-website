// Global Variables and Constants
const cartKey = 'cart';
const API_URL = window.API_CONFIG ? window.API_CONFIG.BASE_URL : 'http://localhost:5000';

// Helper: Kullanıcı giriş yapmış mı?
function isUserLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true' && localStorage.getItem('userId');
}

// Helper: Kullanıcı ID'sini al
function getUserId() {
    return localStorage.getItem('userId');
}

// Helper: Sepeti backend'den yükle
async function loadCartFromBackend() {
    const userId = getUserId();
    if (!userId) return null;
    
    try {
        const response = await fetch(`${API_URL}/api/cart/${userId}`);
        const result = await response.json();
        
        if (result.success) {
            // Backend'den gelen veriyi LocalStorage formatına çevir
            return result.data.map(item => ({
                id: item.product.id,
                name: item.product.name,
                price: parseFloat(item.product.price),
                image: item.product.image,
                quantity: item.quantity
            }));
        }
    } catch (error) {
        console.warn('Backend cart load failed, using local:', error);
    }
    return null;
}

// Helper: Sepeti backend'e kaydet
async function saveCartToBackend(productId, quantity = 1) {
    const userId = getUserId();
    if (!userId) return false;
    
    try {
        const response = await fetch(`${API_URL}/api/cart`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, productId, quantity })
        });
        
        return response.ok;
    } catch (error) {
        console.warn('Backend cart save failed:', error);
        return false;
    }
}

// Utility Functions
function updateButtonStates() {
    const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const checkoutBtn = document.getElementById('checkout-btn');
    const clearCartBtn = document.getElementById('clear-cart-btn');

    if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
    if (clearCartBtn) clearCartBtn.disabled = cart.length === 0;
}

function checkAndShowEmptyCartModal() {
    const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    if (cart.length === 0) {
        const emptyCartModal = new bootstrap.Modal(document.getElementById('empty-cart-modal'));
        emptyCartModal.show();
    }
}

// Update cart badge
function updateCartBadge() {
    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const cartBadge = document.querySelector('.nav_cart-badge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (cartBadge) {
        cartBadge.innerText = totalItems;
        cartBadge.classList.add('animate');
        setTimeout(() => cartBadge.classList.remove('animate'), 200);
    }
}

// Core Functions
async function renderCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '<div class="text-center py-4"><div class="spinner-border text-primary"></div><p class="mt-2">Loading cart...</p></div>';
    
    let cart = [];
    
    // Giriş yapmış kullanıcı için backend'den yükle
    if (isUserLoggedIn()) {
        const backendCart = await loadCartFromBackend();
        if (backendCart) {
            cart = backendCart;
            // LocalStorage'ı da senkronize et
            localStorage.setItem(cartKey, JSON.stringify(cart));
        } else {
            // Backend başarısız, LocalStorage kullan
            cart = JSON.parse(localStorage.getItem(cartKey)) || [];
        }
    } else {
        // Giriş yapmamış, LocalStorage kullan
        cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    }
    
    cartItemsContainer.innerHTML = '';
    let totalPrice = 0;

    if (cart.length === 0) {
        checkAndShowEmptyCartModal();
        updateButtonStates();
        return;
    }

    cart.forEach(item => {
        const productDiv = document.createElement('div');
        productDiv.classList.add('cart-item');
        productDiv.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div class="d-flex">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="ms-3">
                        <h5>${item.name}</h5>
                        <p>$${item.price}</p>
                    </div>
                </div>
                <div class="d-flex flex-column align-items-end">
                    <button class="btn btn-outline-danger remove-item-btn" onclick="removeFromCart('${item.id}')">Remove</button>
                    <div class="d-flex align-items-center mt-2">
                        <button class="btn btn-outline-secondary me-2" onclick="changeQuantity('${item.id}', -1)">-</button>
                        <p class="quantity-text">${item.quantity}</p>
                        <button class="btn btn-outline-secondary ms-2" onclick="changeQuantity('${item.id}', 1)">+</button>
                    </div>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(productDiv);
        totalPrice += parseFloat(item.price) * item.quantity;
    });

    document.getElementById('total-price').innerText = `Total: $${totalPrice.toFixed(2)}`;
    updateButtonStates();
    updateCartBadge();
}

function removeFromCart(id) {
    if (confirm('Are you sure you want to remove this item from the cart?')) {
        let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
        cart = cart.filter(item => item.id !== id);

        localStorage.setItem(cartKey, JSON.stringify(cart));
        renderCartItems();
        updateCartBadge();
    }
}

function changeQuantity(id, change) {
    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            localStorage.setItem(cartKey, JSON.stringify(cart));
            renderCartItems();
        }
    }
}

// Event Listeners and Initialization
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById('cart-items')) {
        renderCartItems();
        updateCartBadge();
        setupClearCartListener();
        setupCheckoutButton();
    }
});

function setupClearCartListener() {
    const clearCartBtn = document.getElementById('clear-cart-btn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            localStorage.removeItem(cartKey);
            renderCartItems();
            updateCartBadge();
        });
    }
}

function setupCheckoutButton() {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
            if (cart.length === 0) {
                alert('Your cart is empty!');
            } else {
                window.location.href = 'checkout.html';
            }
        });
    }
}
