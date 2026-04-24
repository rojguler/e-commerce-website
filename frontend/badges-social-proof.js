/**
 * Badges and Social Proof JavaScript
 * Handles dynamic badges, countdown timers, and social proof notifications
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // COUNTDOWN TIMER FUNCTIONALITY
    // ===================================
    
    // Initialize countdown timer
    function initCountdown(endDate, elementId) {
        const countdownElement = document.getElementById(elementId);
        if (!countdownElement) return;
        
        function updateCountdown() {
            const now = new Date().getTime();
            const distance = endDate - now;
            
            if (distance < 0) {
                countdownElement.innerHTML = '<span style="color: white;">Offer Ended!</span>';
                return;
            }
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            countdownElement.innerHTML = `
                <span class="countdown-number">${String(days).padStart(2, '0')}</span>
                <span class="countdown-text">Days</span>
                <span class="countdown-separator">:</span>
                <span class="countdown-number">${String(hours).padStart(2, '0')}</span>
                <span class="countdown-text">Hours</span>
                <span class="countdown-separator">:</span>
                <span class="countdown-number">${String(minutes).padStart(2, '0')}</span>
                <span class="countdown-text">Mins</span>
                <span class="countdown-separator">:</span>
                <span class="countdown-number">${String(seconds).padStart(2, '0')}</span>
                <span class="countdown-text">Secs</span>
            `;
        }
        
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }
    
    // Set countdown to 3 days from now
    const countdownElement = document.getElementById('countdown');
    if (countdownElement) {
        const endDate = new Date().getTime() + (3 * 24 * 60 * 60 * 1000); // 3 days
        initCountdown(new Date(endDate), 'countdown');
    }
    
    // ===================================
    // RATING STARS FUNCTIONALITY
    // ===================================
    
    // Generate star rating HTML
    window.generateStars = function(rating, totalReviews = 0) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        let html = '<div class="product-rating"><div class="stars">';
        
        // Full stars
        for (let i = 0; i < fullStars; i++) {
            html += '<span class="star filled">★</span>';
        }
        
        // Half star
        if (hasHalfStar) {
            html += '<span class="star half-filled">★</span>';
        }
        
        // Empty stars
        for (let i = 0; i < emptyStars; i++) {
            html += '<span class="star">★</span>';
        }
        
        html += '</div>';
        
        if (totalReviews > 0) {
            html += `<span class="rating-count">(${totalReviews})</span>`;
        }
        
        html += '</div>';
        
        return html;
    };
    
    // ===================================
    // PRODUCT BADGES
    // ===================================
    
    // Add badges to products
    window.addProductBadges = function(productElement, badges) {
        const badgeContainer = document.createElement('div');
        badgeContainer.className = 'product-badges';
        
        badges.forEach(badge => {
            const badgeEl = document.createElement('span');
            badgeEl.className = `badge-label badge-${badge.type}`;
            badgeEl.textContent = badge.text;
            badgeContainer.appendChild(badgeEl);
        });
        
        productElement.style.position = 'relative';
        productElement.insertBefore(badgeContainer, productElement.firstChild);
    };
    
    // Auto-detect and add badges based on product data
    function autoAddBadges() {
        const productCards = document.querySelectorAll('.product-card, .card');
        
        productCards.forEach((card, index) => {
            // Skip if already has badges
            if (card.querySelector('.product-badges')) return;
            
            const badges = [];
            
            // Simulate badge logic (you can customize based on your product data)
            if (index % 5 === 0) {
                badges.push({ type: 'new', text: 'NEW' });
            }
            if (index % 3 === 0) {
                badges.push({ type: 'sale', text: 'SALE' });
            }
            if (index % 7 === 0) {
                badges.push({ type: 'hot', text: 'HOT' });
            }
            if (index % 4 === 0 && badges.length === 0) {
                badges.push({ type: 'discount', text: '-25%' });
            }
            
            if (badges.length > 0) {
                addProductBadges(card, badges);
            }
        });
    }
    
    // Run after a short delay to ensure products are loaded
    setTimeout(autoAddBadges, 500);
    
    // ===================================
    // SOCIAL PROOF NOTIFICATIONS
    // ===================================
    
    const socialProofMessages = [
        { text: 'Someone in Nicosia just purchased', time: '2 minutes ago', icon: '🛒' },
        { text: '5 people are viewing this product', time: 'Just now', icon: '👀' },
        { text: 'John from Famagusta bought this item', time: '5 minutes ago', icon: '✓' },
        { text: '12 people added this to cart today', time: '10 minutes ago', icon: '🔥' },
        { text: 'Sarah from Kyrenia just made a purchase', time: '3 minutes ago', icon: '🛍️' },
        { text: 'Limited stock! Only 3 left', time: 'Just now', icon: '⚠️' },
    ];
    
    let socialProofIndex = 0;
    let socialProofTimeout;
    
    function showSocialProof() {
        // Remove existing notification
        const existing = document.querySelector('.social-proof-notification');
        if (existing) {
            existing.remove();
        }
        
        const message = socialProofMessages[socialProofIndex];
        socialProofIndex = (socialProofIndex + 1) % socialProofMessages.length;
        
        const notification = document.createElement('div');
        notification.className = 'social-proof-notification';
        notification.innerHTML = `
            <div class="social-proof-icon" style="display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); font-size: 24px;">
                ${message.icon}
            </div>
            <div class="social-proof-content">
                <p class="social-proof-text">${message.text}</p>
                <p class="social-proof-time">${message.time}</p>
            </div>
            <button class="social-proof-close" onclick="this.parentElement.remove()">×</button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOutLeft 0.5s ease-out';
                setTimeout(() => notification.remove(), 500);
            }
        }, 5000);
        
        // Show next notification after 8 seconds
        socialProofTimeout = setTimeout(showSocialProof, 8000);
    }
    
    // Start social proof notifications after 3 seconds
    setTimeout(showSocialProof, 3000);
    
    // Pause when tab is hidden
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            clearTimeout(socialProofTimeout);
        } else {
            socialProofTimeout = setTimeout(showSocialProof, 8000);
        }
    });
    
    // ===================================
    // LIVE VIEWER COUNT
    // ===================================
    
    function addLiveViewers() {
        const productCards = document.querySelectorAll('.product-card, .card');
        
        productCards.forEach((card, index) => {
            // Add to some cards randomly
            if (Math.random() > 0.7) {
                const viewerCount = Math.floor(Math.random() * 20) + 3;
                const viewers = document.createElement('div');
                viewers.className = 'live-viewers';
                viewers.innerHTML = `
                    <span class="live-dot"></span>
                    <span>${viewerCount} people viewing</span>
                `;
                
                const cardBody = card.querySelector('.card-body');
                if (cardBody) {
                    cardBody.insertBefore(viewers, cardBody.firstChild);
                }
            }
        });
    }
    
    setTimeout(addLiveViewers, 1000);
    
    // ===================================
    // STOCK INDICATOR
    // ===================================
    
    function addStockIndicators() {
        const productCards = document.querySelectorAll('.product-card, .card');
        
        productCards.forEach((card, index) => {
            // Add to some products
            if (Math.random() > 0.6) {
                const stockPercentage = Math.floor(Math.random() * 100);
                let stockClass = '';
                let stockText = '';
                
                if (stockPercentage > 50) {
                    stockClass = '';
                    stockText = 'In Stock';
                } else if (stockPercentage > 20) {
                    stockClass = 'low';
                    stockText = 'Low Stock';
                } else {
                    stockClass = 'critical';
                    stockText = 'Almost Sold Out!';
                }
                
                const stockIndicator = document.createElement('div');
                stockIndicator.className = 'stock-indicator';
                stockIndicator.innerHTML = `
                    <div class="stock-bar-container">
                        <div class="stock-bar ${stockClass}" style="width: ${stockPercentage}%"></div>
                    </div>
                    <div class="stock-text ${stockClass}">
                        <span>${stockText}</span>
                        <span>${stockPercentage > 50 ? 'Available' : 'Hurry!'}</span>
                    </div>
                `;
                
                const cardBody = card.querySelector('.card-body');
                if (cardBody) {
                    cardBody.appendChild(stockIndicator);
                }
            }
        });
    }
    
    setTimeout(addStockIndicators, 1200);
    
    // ===================================
    // SALES COUNTER
    // ===================================
    
    function addSalesCounter() {
        const productCards = document.querySelectorAll('.product-card, .card');
        
        productCards.forEach((card, index) => {
            // Add to bestsellers
            if (index % 6 === 0) {
                const salesCount = Math.floor(Math.random() * 100) + 20;
                const counter = document.createElement('div');
                counter.className = 'sales-counter';
                counter.innerHTML = `
                    <span class="sales-icon">🔥</span>
                    <span><span class="sales-number">${salesCount}</span> sold in last 24h</span>
                `;
                
                const cardBody = card.querySelector('.card-body');
                if (cardBody) {
                    cardBody.appendChild(counter);
                }
            }
        });
    }
    
    setTimeout(addSalesCounter, 1500);
    
    // ===================================
    // URGENCY MESSAGES
    // ===================================
    
    function addUrgencyMessages() {
        const messages = [
            '⚡ Hurry! Only a few items left',
            '🔥 Selling fast! Order now',
            '⏰ Sale ends soon',
            '💥 Last chance to buy',
        ];
        
        const productCards = document.querySelectorAll('.product-card, .card');
        
        productCards.forEach((card, index) => {
            if (Math.random() > 0.8) {
                const message = messages[Math.floor(Math.random() * messages.length)];
                const urgency = document.createElement('div');
                urgency.className = Math.random() > 0.5 ? 'urgency-message' : 'urgency-message critical';
                urgency.innerHTML = `
                    <span class="urgency-icon">${message.split(' ')[0]}</span>
                    <span>${message.split(' ').slice(1).join(' ')}</span>
                `;
                
                const cardBody = card.querySelector('.card-body');
                if (cardBody) {
                    cardBody.appendChild(urgency);
                }
            }
        });
    }
    
    setTimeout(addUrgencyMessages, 1800);
    
    // ===================================
    // PRICE DROP INDICATOR
    // ===================================
    
    function addPriceDropIndicators() {
        const productCards = document.querySelectorAll('.product-card, .card');
        
        productCards.forEach((card, index) => {
            if (Math.random() > 0.85) {
                const dropPercentage = Math.floor(Math.random() * 30) + 5;
                const priceDrop = document.createElement('div');
                priceDrop.className = 'price-drop';
                priceDrop.innerHTML = `
                    <span class="price-drop-icon">📉</span>
                    <span>Price dropped ${dropPercentage}%</span>
                `;
                
                const priceElement = card.querySelector('.product-price, .card-text');
                if (priceElement) {
                    priceElement.parentElement.insertBefore(priceDrop, priceElement);
                }
            }
        });
    }
    
    setTimeout(addPriceDropIndicators, 2000);
    
    // ===================================
    // RATING STARS AUTO-ADD
    // ===================================
    
    function addRatings() {
        const productCards = document.querySelectorAll('.product-card, .card');
        
        productCards.forEach(card => {
            // Skip if already has rating
            if (card.querySelector('.product-rating')) return;
            
            const rating = (Math.random() * 2 + 3).toFixed(1); // 3.0 to 5.0
            const reviews = Math.floor(Math.random() * 500) + 10;
            
            const ratingHTML = generateStars(parseFloat(rating), reviews);
            
            const cardBody = card.querySelector('.card-body');
            const title = card.querySelector('.card-title, h5, h3');
            
            if (cardBody && title) {
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = ratingHTML;
                title.parentElement.insertBefore(tempDiv.firstChild, title.nextSibling);
            }
        });
    }
    
    setTimeout(addRatings, 800);
    
    // ===================================
    // TRUST BADGES (for product detail/cart pages)
    // ===================================
    
    window.addTrustBadges = function(container) {
        const trustBadges = document.createElement('div');
        trustBadges.className = 'trust-badges';
        trustBadges.innerHTML = `
            <div class="trust-badge">
                <i class="fas fa-shipping-fast"></i>
                <span>Free Shipping</span>
            </div>
            <div class="trust-badge">
                <i class="fas fa-undo"></i>
                <span>30-Day Returns</span>
            </div>
            <div class="trust-badge">
                <i class="fas fa-shield-alt"></i>
                <span>2-Year Warranty</span>
            </div>
            <div class="trust-badge">
                <i class="fas fa-lock"></i>
                <span>Secure Checkout</span>
            </div>
        `;
        
        container.appendChild(trustBadges);
    };
    
    // ===================================
    // UTILITY FUNCTIONS
    // ===================================
    
    // Function to create a custom countdown
    window.createCountdown = function(endDate, containerElement, options = {}) {
        const defaults = {
            showDays: true,
            showHours: true,
            showMinutes: true,
            showSeconds: true,
            onComplete: null,
            small: false
        };
        
        const settings = { ...defaults, ...options };
        
        const countdown = document.createElement('div');
        countdown.className = settings.small ? 'countdown-container countdown-small' : 'countdown-container';
        countdown.innerHTML = `
            <span class="countdown-label">⏰ Offer ends in:</span>
            <div class="countdown-timer" id="countdown-${Date.now()}"></div>
        `;
        
        containerElement.appendChild(countdown);
        
        const timerId = countdown.querySelector('.countdown-timer').id;
        initCountdown(new Date(endDate), timerId);
    };
    
    console.log('✨ Badges and Social Proof initialized!');
});

// Add animation when elements come into view
@keyframes slideOutLeft {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(-400px);
    opacity: 0;
  }
}

