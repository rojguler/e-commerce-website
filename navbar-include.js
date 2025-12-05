// Simple Navbar Include Script
document.addEventListener('DOMContentLoaded', function() {
    // Include navbar
    fetch('navbar.html')
        .then(response => response.text())
        .then(data => {
            // Find navbar container or create one
            let navbarContainer = document.querySelector('.navbar-include');
            if (!navbarContainer) {
                // Create navbar container at the beginning of body
                navbarContainer = document.createElement('div');
                navbarContainer.className = 'navbar-include';
                document.body.insertBefore(navbarContainer, document.body.firstChild);
            }
            
            navbarContainer.innerHTML = data;
            
            // Initialize navbar functionality
            initializeNavbar();
        })
        .catch(error => {
            console.error('Error loading navbar:', error);
        });
});

function initializeNavbar() {
    // Cart functionality
    updateCartBadge();
    
    // User authentication display
    updateUserDisplay();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        // Search functionality is handled by shared.js
        console.log('Search input initialized');
    }
}

// Kullanıcı adını navbar'da göster ve login/logout butonlarını kontrol et
function updateUserDisplay() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const accountLink = document.querySelector('.nav-icon[title="My Account"]');
    const logoutBtn = document.getElementById('logoutBtn');
    const mobileLoginLink = document.getElementById('mobileLoginLink');
    const mobileLogoutLink = document.getElementById('mobileLogoutLink');
    
    if (isLoggedIn) {
        // Kullanıcı giriş yapmış
        const userName = localStorage.getItem('userName');
        
        // Desktop logout butonunu göster
        if (logoutBtn) {
            logoutBtn.style.display = 'block';
        }
        
        // Mobile menüde logout göster, login gizle
        if (mobileLoginLink) {
            mobileLoginLink.style.display = 'none';
        }
        if (mobileLogoutLink) {
            mobileLogoutLink.style.display = 'block';
        }
        
        // Kullanıcı adını göster
        if (accountLink && userName) {
            // Kullanıcı adını ikona ekle
            const userNameSpan = document.createElement('span');
            userNameSpan.style.cssText = 'margin-left: 8px; font-size: 14px; color: #111827; font-weight: 600;';
            userNameSpan.textContent = userName.split(' ')[0]; // Sadece ilk isim
            
            // Masaüstü için
            if (window.innerWidth > 768) {
                accountLink.appendChild(userNameSpan);
            }
            
            // Tooltip ekle
            accountLink.title = `Welcome, ${userName}`;
        }
    } else {
        // Kullanıcı giriş yapmamış
        // Desktop logout butonunu gizle
        if (logoutBtn) {
            logoutBtn.style.display = 'none';
        }
        
        // Mobile menüde login göster, logout gizle
        if (mobileLoginLink) {
            mobileLoginLink.style.display = 'block';
        }
        if (mobileLogoutLink) {
            mobileLogoutLink.style.display = 'none';
        }
        
        // Kullanıcı adını temizle
        if (accountLink) {
            accountLink.title = 'My Account';
            // Önceki userName span'ini kaldır
            const userNameSpan = accountLink.querySelector('span');
            if (userNameSpan) {
                userNameSpan.remove();
            }
        }
    }
}

function updateCartBadge() {
    const cartBadge = document.querySelector('.cart-badge');
    if (cartBadge) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        
        if (totalItems > 0) {
            cartBadge.textContent = totalItems;
            cartBadge.classList.add('show');
        } else {
            cartBadge.classList.remove('show');
        }
    }
}

// Mobile menu toggle function
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const nav = document.querySelector('.simple-nav');
    
    if (mobileMenu.classList.contains('show')) {
        mobileMenu.classList.remove('show');
        nav.classList.remove('mobile-menu-open');
    } else {
        mobileMenu.classList.add('show');
        nav.classList.add('mobile-menu-open');
    }
}

// Update cart badge when cart changes
window.addEventListener('storage', function(e) {
    if (e.key === 'cart') {
        updateCartBadge();
    }
});

// Also update on page load
document.addEventListener('DOMContentLoaded', updateCartBadge);