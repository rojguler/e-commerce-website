// UI/UX Enhancement Functions
// Bu dosya mevcut projenize güvenli bir şekilde eklenebilir

/**
 * Toast Notification System
 * Kullanıcıya güzel bildirimler göstermek için
 */
class ToastManager {
    constructor() {
        this.container = this.createContainer();
    }

    createContainer() {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        return container;
    }

    show(message, type = 'info', title = '', duration = 4000) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = this.getIcon(type);
        
        toast.innerHTML = `
            <div class="toast-icon">${icon}</div>
            <div class="toast-content">
                ${title ? `<div class="toast-title">${title}</div>` : ''}
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" onclick="this.parentElement.remove()">×</button>
        `;

        this.container.appendChild(toast);

        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 100);

        // Auto remove
        if (duration > 0) {
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            }, duration);
        }
    }

    getIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            info: 'ℹ️',
            warning: '⚠️'
        };
        return icons[type] || icons.info;
    }

    success(message, title = 'Success!') {
        this.show(message, 'success', title);
    }

    error(message, title = 'Error!') {
        this.show(message, 'error', title);
    }

    info(message, title = 'Info') {
        this.show(message, 'info', title);
    }
}

/**
 * Loading Manager
 * Sayfa yüklenirken güzel loading animasyonu
 */
class LoadingManager {
    constructor() {
        this.overlay = this.createOverlay();
    }

    createOverlay() {
        let overlay = document.querySelector('.loading-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'loading-overlay';
            overlay.innerHTML = `
                <div class="loading-spinner large"></div>
            `;
            document.body.appendChild(overlay);
        }
        return overlay;
    }

    show() {
        this.overlay.classList.add('show');
    }

    hide() {
        this.overlay.classList.remove('show');
    }
}

/**
 * Enhanced Button Interactions
 * Button'lara daha iyi etkileşim ekler
 */
class ButtonEnhancer {
    constructor() {
        this.init();
    }

    init() {
        // Tüm button'lara click efekti ekle
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn')) {
                this.addClickEffect(e.target);
            }
        });
    }

    addClickEffect(button) {
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;

        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (rect.width / 2 - size / 2) + 'px';
        ripple.style.top = (rect.height / 2 - size / 2) + 'px';

        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }
}

/**
 * Product Card Interactions
 * Ürün kartlarına hover ve click efektleri
 */
class ProductCardEnhancer {
    constructor() {
        this.init();
    }

    init() {
        // Ürün kartlarına hover efekti
        document.addEventListener('mouseover', (e) => {
            const card = e.target.closest('.product-card');
            if (card) {
                this.addHoverEffect(card);
            }
        });

        // Add to cart butonlarına özel efekt
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart-btn') || 
                e.target.closest('.add-to-cart-btn')) {
                this.handleAddToCart(e.target);
            }
        });
    }

    addHoverEffect(card) {
        // Kart zaten hover efekti için CSS kullanıyor
        // Burada ek JavaScript efektleri eklenebilir
    }

    handleAddToCart(button) {
        const productCard = button.closest('.product-card');
        const productName = productCard.querySelector('.card-title')?.textContent || 'Ürün';
        
        // Button'a loading efekti ekle
        const originalText = button.innerHTML;
        button.innerHTML = '<span class="loading-spinner"></span> Sepete Ekleniyor...';
        button.disabled = true;

        // Simüle edilmiş loading
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
            
            // Show toast notification
            if (window.toastManager) {
                window.toastManager.success(`${productName} added to cart!`, 'Success!');
            }
        }, 1500);
    }
}

/**
 * Smooth Scroll Enhancement
 * Sayfa içi geçişleri daha smooth yapar
 */
class SmoothScrollEnhancer {
    constructor() {
        this.init();
    }

    init() {
        // Tüm internal linkler için smooth scroll
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (link) {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    }
}

/**
 * Search Enhancement
 * Arama kutusuna daha iyi UX ekler
 */
class SearchEnhancer {
    constructor() {
        this.init();
    }

    init() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            // Arama kutusuna focus efekti
            searchInput.addEventListener('focus', () => {
                searchInput.parentElement.style.transform = 'scale(1.02)';
            });

            searchInput.addEventListener('blur', () => {
                searchInput.parentElement.style.transform = 'scale(1)';
            });

            // Arama yaparken loading göstergesi
            searchInput.addEventListener('input', () => {
                this.showSearchLoading();
            });
        }
    }

    showSearchLoading() {
        const searchContainer = document.querySelector('.nav_form');
        if (searchContainer && !searchContainer.querySelector('.search-loading')) {
            const loading = document.createElement('div');
            loading.className = 'search-loading loading-spinner';
            loading.style.cssText = `
                position: absolute;
                right: 40px;
                top: 50%;
                transform: translateY(-50%);
                z-index: 10;
            `;
            searchContainer.appendChild(loading);

            setTimeout(() => {
                loading.remove();
            }, 1000);
        }
    }
}

// CSS animasyonları ekle
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav_form {
        transition: transform 0.2s ease;
    }
`;
document.head.appendChild(style);

// Global instances oluştur
window.toastManager = new ToastManager();
window.loadingManager = new LoadingManager();
window.buttonEnhancer = new ButtonEnhancer();
window.productCardEnhancer = new ProductCardEnhancer();
window.smoothScrollEnhancer = new SmoothScrollEnhancer();
window.searchEnhancer = new SearchEnhancer();

// Welcome message on page load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        window.toastManager.info('Welcome to SmartGear! 🎉', 'Welcome');
    }, 1000);
});

console.log('🎨 UI/UX Enhancements loaded successfully!');
