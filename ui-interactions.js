/**
 * UI Interactions and Animations JavaScript
 * Enhances user experience with smooth interactions
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // NAVBAR SCROLL EFFECT
    // ===================================
    
    const navbar = document.querySelector('.simple-nav');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    // ===================================
    // ANIMATE ON SCROLL
    // ===================================
    
    // Add fade-in animation to elements when they enter viewport
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                // Only animate once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all product cards
    const productCards = document.querySelectorAll('.product-card, .card, .category-card');
    productCards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
    
    // ===================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ===================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // ===================================
    // RIPPLE EFFECT FOR BUTTONS
    // ===================================
    
    function createRipple(event) {
        const button = event.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple-effect');
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    // Add ripple to all buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', createRipple);
    });
    
    // ===================================
    // PRODUCT CARD HOVER EFFECTS
    // ===================================
    
    // Add quick view button on hover
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // ===================================
    // CART BADGE ANIMATION
    // ===================================
    
    // Animate cart badge when items are added
    function animateCartBadge() {
        const cartBadge = document.querySelector('.cart-badge');
        if (cartBadge) {
            cartBadge.style.animation = 'none';
            setTimeout(() => {
                cartBadge.style.animation = 'bounce 0.6s ease';
            }, 10);
        }
    }
    
    // Listen for cart updates (if your cart system dispatches events)
    window.addEventListener('cartUpdated', animateCartBadge);
    
    // ===================================
    // WISHLIST HEART ANIMATION
    // ===================================
    
    const wishlistButtons = document.querySelectorAll('.add-to-wishlist-btn, .wishlist-icon');
    wishlistButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const heart = this.querySelector('i, img');
            if (heart) {
                heart.style.animation = 'heartBeat 0.8s ease';
                setTimeout(() => {
                    heart.style.animation = '';
                }, 800);
            }
        });
    });
    
    // ===================================
    // FORM INPUT ANIMATIONS
    // ===================================
    
    // Add focus effects to form inputs
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('input-focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('input-focused');
        });
    });
    
    // ===================================
    // STAGGER ANIMATION FOR LISTS
    // ===================================
    
    // Animate list items with delay
    function staggerAnimation(selector, delay = 100) {
        const items = document.querySelectorAll(selector);
        items.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('fade-in');
            }, index * delay);
        });
    }
    
    // Apply to footer links
    setTimeout(() => {
        staggerAnimation('.footer-links li', 50);
    }, 500);
    
    // ===================================
    // IMAGE LAZY LOADING ENHANCEMENT
    // ===================================
    
    // Add loading animation to images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.complete) {
            img.style.opacity = '0';
            img.addEventListener('load', function() {
                this.style.transition = 'opacity 0.5s ease';
                this.style.opacity = '1';
            });
        }
    });
    
    // ===================================
    // MODAL ANIMATIONS
    // ===================================
    
    // Enhance modal open/close animations
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('show.bs.modal', function() {
            this.querySelector('.modal-dialog').classList.add('scale-up');
        });
        
        modal.addEventListener('hide.bs.modal', function() {
            this.querySelector('.modal-dialog').classList.remove('scale-up');
        });
    });
    
    // ===================================
    // SEARCH BAR ANIMATION
    // ===================================
    
    const searchInput = document.querySelector('#searchInput');
    if (searchInput) {
        searchInput.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.05)';
        });
        
        searchInput.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    }
    
    // ===================================
    // PARALLAX EFFECT FOR CAROUSEL
    // ===================================
    
    const carouselItems = document.querySelectorAll('.carousel-item img');
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        carouselItems.forEach(item => {
            if (scrolled < window.innerHeight) {
                item.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        });
    });
    
    // ===================================
    // CATEGORY CARDS ANIMATION
    // ===================================
    
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach((card, index) => {
        // Stagger the initial animation
        setTimeout(() => {
            card.style.opacity = '1';
            card.classList.add('slide-in-left');
        }, index * 200);
    });
    
    // ===================================
    // PRICE COUNTER ANIMATION
    // ===================================
    
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = '$' + value.toFixed(2);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // ===================================
    // TOAST NOTIFICATION SYSTEM
    // ===================================
    
    window.showToast = function(message, type = 'success') {
        const toastContainer = document.querySelector('.toast-container') || createToastContainer();
        
        const toast = document.createElement('div');
        toast.className = `toast-notification toast-${type} fade-in`;
        toast.innerHTML = `
            <div class="toast-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="toast-close" onclick="this.parentElement.remove()">×</button>
        `;
        
        toastContainer.appendChild(toast);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };
    
    function createToastContainer() {
        const container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
        return container;
    }
    
    // ===================================
    // ENHANCE ADD TO CART FEEDBACK
    // ===================================
    
    // Override existing addToCart if it exists - DISABLED (causes conflicts)
    /*
    const originalAddToCart = window.addToCart;
    if (originalAddToCart) {
        window.addToCart = function(productId) {
            originalAddToCart(productId);
            animateCartBadge();
            showToast('Product added to cart!', 'success');
        };
    }
    */
    
    // ===================================
    // PERFORMANCE OPTIMIZATION
    // ===================================
    
    // Reduce animations on low-end devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        document.body.classList.add('reduced-motion');
    }
    
    // Pause animations when tab is not visible
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            document.body.style.animationPlayState = 'paused';
        } else {
            document.body.style.animationPlayState = 'running';
        }
    });
    
    console.log('✨ UI Animations initialized successfully!');
});

// ===================================
// HELPER FUNCTIONS
// ===================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

