/**
 * Modern Footer JavaScript
 * Handles footer interactions and animations
 * Clean and optimized for performance
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFooter);
    } else {
        initFooter();
    }

    function initFooter() {
        // Initialize all footer features
        initNewsletterForm();
        initSmoothScroll();
        initCurrentYear();
        
        console.log('✓ Modern Footer initialized successfully');
    }

    /**
     * Newsletter Form Handler
     * Handles email subscription with validation
     */
    function initNewsletterForm() {
        const form = document.getElementById('newsletterForm');
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const input = this.querySelector('.newsletter-input');
            const button = this.querySelector('.newsletter-btn');
            const email = input.value.trim();

            // Validate email
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                input.focus();
                return;
            }

            // Show loading state
            const originalHTML = button.innerHTML;
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            button.disabled = true;

            // Simulate API call (replace with actual API endpoint)
            setTimeout(() => {
                // Success
                button.innerHTML = '<i class="fas fa-check"></i>';
                input.value = '';
                showNotification('Thank you for subscribing!', 'success');

                // Reset button after 2 seconds
                setTimeout(() => {
                    button.innerHTML = originalHTML;
                    button.disabled = false;
                }, 2000);
            }, 1000);
        });
    }

    /**
     * Email Validation
     */
    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    /**
     * Show Notification
     * Simple notification system for user feedback
     */
    function showNotification(message, type = 'info') {
        // Remove existing notification if any
        const existing = document.querySelector('.footer-notification');
        if (existing) {
            existing.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `footer-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#43e97b' : '#db4444'};
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            font-size: 14px;
            font-weight: 500;
            max-width: 300px;
        `;

        notification.querySelector('.notification-content').style.cssText = `
            display: flex;
            align-items: center;
            gap: 12px;
        `;

        // Add to document
        document.body.appendChild(notification);

        // Auto remove after 4 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 4000);

        // Add CSS animations if not already present
        if (!document.getElementById('footer-notification-styles')) {
            const style = document.createElement('style');
            style.id = 'footer-notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes slideOutRight {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    /**
     * Smooth Scroll for Footer Links
     * Smooth scrolling for internal anchor links
     */
    function initSmoothScroll() {
        const footerLinks = document.querySelectorAll('.modern-footer a[href^="#"]');
        
        footerLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Only handle internal links
                if (href !== '#' && href.length > 1) {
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
    }

    /**
     * Update Copyright Year
     * Automatically updates the year in copyright text
     */
    function initCurrentYear() {
        const copyrightText = document.querySelector('.copyright p');
        if (copyrightText) {
            const currentYear = new Date().getFullYear();
            copyrightText.innerHTML = copyrightText.innerHTML.replace(/\d{4}/, currentYear);
        }
    }

    /**
     * Social Media Click Tracking (Optional)
     * Track social media link clicks for analytics
     */
    function trackSocialClick(platform) {
        // Example: Google Analytics tracking
        if (typeof gtag !== 'undefined') {
            gtag('event', 'social_click', {
                'platform': platform,
                'location': 'footer'
            });
        }
        
        console.log('Social click:', platform);
    }

    // Add click tracking to social icons
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach((icon, index) => {
        const platforms = ['Facebook', 'Twitter', 'Instagram', 'LinkedIn', 'YouTube'];
        icon.addEventListener('click', function() {
            trackSocialClick(platforms[index]);
        });
    });

})();
