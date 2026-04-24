/**
 * Glassmorphism and Gradient Effects Initializer
 * Applies modern UI effects dynamically to elements
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // APPLY GLASS EFFECT TO NAVBAR
    // ===================================
    
    const navbar = document.querySelector('.simple-nav');
    if (navbar) {
        navbar.classList.add('glass-nav');
    }
    
    // ===================================
    // APPLY GRADIENT TO SPECIAL OFFERS
    // ===================================
    
    const specialOffers = document.querySelector('.special-offers-banner');
    if (specialOffers) {
        // Already has gradient in CSS, add animated class
        specialOffers.classList.add('animated-gradient');
    }
    
    // ===================================
    // ENHANCE PRODUCT CARDS
    // ===================================
    
    const productCards = document.querySelectorAll('.product-card, .card');
    productCards.forEach((card, index) => {
        // Add glass effect to every other card for variety
        if (index % 3 === 0) {
            card.classList.add('glass-effect');
        }
        
        // Add gradient border on hover preparation
        card.classList.add('gradient-border');
    });
    
    // ===================================
    // ENHANCE CATEGORY CARDS
    // ===================================
    
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        // Determine category type from content
        const heading = card.querySelector('h3');
        if (heading) {
            const category = heading.textContent.toLowerCase().trim();
            card.classList.add(category);
        }
        
        // Add floating animation
        card.classList.add('floating');
    });
    
    // ===================================
    // ENHANCE BUTTONS
    // ===================================
    
    const primaryButtons = document.querySelectorAll('.btn-primary');
    primaryButtons.forEach(btn => {
        if (!btn.classList.contains('btn-gradient-primary')) {
            btn.classList.add('btn-gradient-primary');
        }
    });
    
    // ===================================
    // ADD GRADIENT TEXT TO HEADINGS
    // ===================================
    
    const mainHeadings = document.querySelectorAll('h1, .hero-title, .section-title');
    mainHeadings.forEach(heading => {
        // Skip if already has gradient
        if (!heading.classList.contains('gradient-text')) {
            // Wrap text in span for gradient effect
            const text = heading.textContent;
            heading.innerHTML = `<span class="gradient-text-animated">${text}</span>`;
        }
    });
    
    // ===================================
    // ENHANCE PRICES
    // ===================================
    
    const prices = document.querySelectorAll('.product-price, .price');
    prices.forEach(price => {
        // Check if it's a special price or discount
        const priceText = price.textContent;
        if (priceText.includes('$') && !price.classList.contains('price-highlight')) {
            // Add subtle glow effect
            price.style.textShadow = '0 0 10px rgba(219, 68, 68, 0.3)';
        }
    });
    
    // ===================================
    // ENHANCE MODALS
    // ===================================
    
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.classList.add('glass-modal');
    });
    
    // ===================================
    // ADD GRADIENT OVERLAY TO CAROUSEL
    // ===================================
    
    const carouselItems = document.querySelectorAll('.carousel-item');
    carouselItems.forEach(item => {
        // Gradient overlay is added via CSS
        item.classList.add('image-gradient-overlay');
    });
    
    // ===================================
    // ENHANCE BADGES
    // ===================================
    
    const badges = document.querySelectorAll('.badge');
    badges.forEach(badge => {
        // Add subtle pulse glow to important badges
        if (badge.textContent.includes('Free') || 
            badge.textContent.includes('NEW') ||
            badge.textContent.includes('SALE')) {
            badge.classList.add('pulse-glow');
        }
    });
    
    // ===================================
    // BACKGROUND GRADIENTS FOR SECTIONS
    // ===================================
    
    // Hero sections
    const heroSections = document.querySelectorAll('.products-hero, .hero-section');
    heroSections.forEach(section => {
        section.classList.add('hero-gradient-overlay');
    });
    
    // Stats section
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        statsSection.classList.add('gradient-light');
    }
    
    // ===================================
    // FLOATING ICONS IN HERO
    // ===================================
    
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        card.classList.add('glass-card', 'floating');
        // Stagger the animation
        card.style.animationDelay = `${index * 0.3}s`;
    });
    
    // ===================================
    // NEON BORDERS FOR CTA ELEMENTS
    // ===================================
    
    const ctaElements = document.querySelectorAll('.pulse-btn, #checkout-btn');
    ctaElements.forEach(element => {
        element.classList.add('neon-border', 'glow-primary');
    });
    
    // ===================================
    // ENHANCE FORM INPUTS
    // ===================================
    
    const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="password"], textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.classList.add('glow-info');
        });
        
        input.addEventListener('blur', function() {
            this.classList.remove('glow-info');
        });
    });
    
    // ===================================
    // SHIMMER EFFECT FOR LOADING ELEMENTS
    // ===================================
    
    window.showShimmer = function(element) {
        element.classList.add('shimmer');
        setTimeout(() => {
            element.classList.remove('shimmer');
        }, 2000);
    };
    
    // ===================================
    // DYNAMIC GRADIENT GENERATION
    // ===================================
    
    window.applyRandomGradient = function(element) {
        const gradients = [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        ];
        
        const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
        element.style.background = randomGradient;
    };
    
    // ===================================
    // PARALLAX EFFECT FOR BACKGROUNDS
    // ===================================
    
    const parallaxElements = document.querySelectorAll('.parallax-bg');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // ===================================
    // GRADIENT HOVER EFFECT FOR LINKS
    // ===================================
    
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(135deg, #db4444 0%, #ff6b6b 100%)';
            this.style.webkitBackgroundClip = 'text';
            this.style.webkitTextFillColor = 'transparent';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.background = '';
            this.style.webkitBackgroundClip = '';
            this.style.webkitTextFillColor = '';
        });
    });
    
    // ===================================
    // GLASS MORPHISM FOR CARDS ON SCROLL
    // ===================================
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };
    
    const glassObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('glass-card');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should get glass effect
    document.querySelectorAll('.team-section .col-md-4').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        glassObserver.observe(el);
    });
    
    // ===================================
    // FOOTER GLASS EFFECT
    // ===================================
    
    const footer = document.querySelector('.footer');
    if (footer) {
        footer.classList.add('glass-effect');
    }
    
    // ===================================
    // ADD GLOW TO CART BADGE
    // ===================================
    
    const cartBadge = document.querySelector('.cart-badge');
    if (cartBadge) {
        cartBadge.classList.add('pulse-glow');
        
        // Update glow when cart changes
        const observer = new MutationObserver(() => {
            cartBadge.style.animation = 'none';
            setTimeout(() => {
                cartBadge.style.animation = '';
            }, 10);
        });
        
        observer.observe(cartBadge, {
            childList: true,
            characterData: true,
            subtree: true
        });
    }
    
    // ===================================
    // PERFORMANCE: Disable heavy effects on low-end devices
    // ===================================
    
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        // Disable heavy blur effects
        document.querySelectorAll('.glass-card, .glass-nav, .glass-modal').forEach(el => {
            el.style.backdropFilter = 'none';
            el.style.webkitBackdropFilter = 'none';
        });
    }
    
    // ===================================
    // GRADIENT ANIMATION ON SPECIAL ELEMENTS
    // ===================================
    
    // Animate offer countdown
    const countdown = document.querySelector('#countdown');
    if (countdown) {
        countdown.classList.add('gradient-text-animated');
    }
    
    // ===================================
    // LOG SUCCESS
    // ===================================
    
    console.log('💎 Glassmorphism & Gradient effects applied successfully!');
});

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Apply glass effect to element
window.applyGlassEffect = function(element) {
    element.classList.add('glass-card');
};

// Apply gradient to element
window.applyGradient = function(element, type = 'primary') {
    const gradientClass = `gradient-${type}`;
    element.classList.add(gradientClass);
};

// Apply glow effect
window.applyGlow = function(element, type = 'primary') {
    const glowClass = `glow-${type}`;
    element.classList.add(glowClass);
};

