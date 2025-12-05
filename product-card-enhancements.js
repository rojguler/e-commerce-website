// Enhanced Product Card System
// Modern, interactive product cards with advanced features

class ProductCardManager {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.enhanceExistingCards();
    }

    // Create enhanced product card HTML
    createProductCard(product) {
        const badge = this.getProductBadge(product);
        const rating = this.generateRating(product.rating || 4.5);
        const stockStatus = this.getStockStatus(product.stock || 'in-stock');
        const discountInfo = this.calculateDiscount(product.price, product.originalPrice);

        return `
            <div class="col-md-4 col-lg-3 mb-4">
                <div class="product-card" data-product-id="${product.id}">
                    <div class="card-img-container">
                        <img src="${product.image}" class="card-img-top" alt="${product.name}" loading="lazy">
                        ${badge}
                        ${stockStatus}
                        <div class="quick-actions">
                            <button class="quick-action-btn wishlist" onclick="window.productCardManager.addToWishlist('${product.id}')" title="Add to Wishlist">
                                <i class="fas fa-heart"></i>
                            </button>
                            <button class="quick-action-btn" onclick="window.productCardManager.quickView('${product.id}')" title="Quick View">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="quick-action-btn" onclick="window.productCardManager.compareProduct('${product.id}')" title="Compare">
                                <i class="fas fa-balance-scale"></i>
                            </button>
                        </div>
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text">${product.description || 'High-quality product with excellent features and performance.'}</p>
                        
                        <div class="rating">
                            <div class="stars">${rating}</div>
                        </div>

                        <div class="price-section">
                            <span class="price">$${product.price}</span>
                            ${discountInfo.originalPrice ? `<span class="original-price">$${discountInfo.originalPrice}</span>` : ''}
                            ${discountInfo.discount ? `<span class="discount">-${discountInfo.discount}%</span>` : ''}
                        </div>

                        <div class="card-actions">
                            <button class="btn btn-primary add-to-cart-btn" onclick="window.productCardManager.addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}')">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                            <button class="view-details-btn" onclick="window.productCardManager.viewDetails('${product.id}')" title="View Details">
                                <i class="fas fa-info-circle"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Get product badge based on product properties
    getProductBadge(product) {
        if (product.featured) {
            return '<span class="product-badge featured">Featured</span>';
        }
        if (product.sale) {
            return '<span class="product-badge sale">Sale</span>';
        }
        if (product.isNew) {
            return '<span class="product-badge new">New</span>';
        }
        return '';
    }

    // Generate star rating HTML
    generateRating(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let starsHTML = '';

        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<i class="fas fa-star"></i>';
        }

        if (hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        }

        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) {
            starsHTML += '<i class="far fa-star"></i>';
        }

        return starsHTML;
    }

    // Get stock status HTML
    getStockStatus(stock) {
        if (stock === 'in-stock') {
            return '<span class="stock-status in-stock">In Stock</span>';
        } else if (stock === 'low-stock') {
            return '<span class="stock-status low-stock">Low Stock</span>';
        } else {
            return '<span class="stock-status out-of-stock">Out of Stock</span>';
        }
    }

    // Calculate discount information
    calculateDiscount(price, originalPrice) {
        if (!originalPrice || originalPrice <= price) {
            return { originalPrice: null, discount: null };
        }

        const discount = Math.round(((originalPrice - price) / originalPrice) * 100);
        return {
            originalPrice: originalPrice,
            discount: discount
        };
    }

    // Add to cart with enhanced feedback - DISABLED (using homepage.js version)
    addToCart(id, name, price, image) {
        // Use the global addToCart function from homepage.js
        if (window.addToCart && typeof window.addToCart === 'function') {
            window.addToCart(id, name, price, image);
            this.showAddToCartAnimation(id);
        } else {
            console.error('❌ Global addToCart function not found');
        }
        
        // Toast notification
        if (window.toastManager) {
            window.toastManager.success(`${name} added to cart!`, 'Success!');
        }
    }

    // Add to wishlist
    addToWishlist(id) {
        if (window.addToWishlist) {
            const product = this.findProductById(id);
            if (product) {
                window.addToWishlist(id, product.name, product.price, product.image);
                
                // Update wishlist button
                this.updateWishlistButton(id, true);
            }
        }
    }

    // Quick view functionality
    quickView(id) {
        const product = this.findProductById(id);
        if (!product) return;

        this.showQuickViewModal(product);
    }

    // Show quick view modal
    showQuickViewModal(product) {
        const rating = this.generateRating(product.rating || 4.5);
        const discountInfo = this.calculateDiscount(product.price, product.originalPrice);

        const modalHtml = `
            <div class="modal fade" id="quickViewModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">${product.name}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-md-6">
                                    <img src="${product.image}" alt="${product.name}" class="img-fluid rounded">
                                </div>
                                <div class="col-md-6">
                                    <div class="rating mb-2">
                                        <div class="stars">${rating}</div>
                                    </div>
                                    <div class="price-section mb-3">
                                        <span class="price h4">$${product.price}</span>
                                        ${discountInfo.originalPrice ? `<span class="original-price ms-2">$${discountInfo.originalPrice}</span>` : ''}
                                        ${discountInfo.discount ? `<span class="discount ms-2">-${discountInfo.discount}% OFF</span>` : ''}
                                    </div>
                                    <p class="text-muted mb-3">${product.description || 'High-quality product with excellent features and performance.'}</p>
                                    <div class="mb-3">
                                        <strong>Features:</strong>
                                        <ul class="list-unstyled mt-2">
                                            ${(product.features || ['Premium Quality', 'Fast Delivery', 'Warranty Included']).map(feature => `<li><i class="fas fa-check text-success me-2"></i>${feature}</li>`).join('')}
                                        </ul>
                                    </div>
                                    <div class="d-flex gap-2">
                                        <button class="btn btn-primary" onclick="window.productCardManager.addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}')">
                                            <i class="fas fa-shopping-cart"></i> Add to Cart
                                        </button>
                                        <button class="btn btn-outline-primary" onclick="window.productCardManager.addToWishlist('${product.id}')">
                                            <i class="fas fa-heart"></i> Add to Wishlist
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Remove existing modal
        const existingModal = document.getElementById('quickViewModal');
        if (existingModal) {
            existingModal.remove();
        }

        // Add new modal
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('quickViewModal'));
        modal.show();
    }

    // View product details
    viewDetails(id) {
        const product = this.findProductById(id);
        if (product && window.loadProductDetails) {
            window.loadProductDetails(id, product.name, product.price, product.image, product.features);
        }
    }

    // Compare product
    compareProduct(id) {
        if (window.productComparisonManager) {
            window.productComparisonManager.addToComparison(id);
        } else {
            if (window.toastManager) {
                window.toastManager.info('Product comparison feature coming soon!', 'Info');
            }
        }
    }

    // Show add to cart animation
    showAddToCartAnimation(productId) {
        const card = document.querySelector(`[data-product-id="${productId}"]`);
        if (card) {
            card.classList.add('added-to-cart');
            setTimeout(() => {
                card.classList.remove('added-to-cart');
            }, 1000);
        }
    }

    // Update wishlist button state
    updateWishlistButton(productId, isInWishlist) {
        const card = document.querySelector(`[data-product-id="${productId}"]`);
        if (card) {
            const wishlistBtn = card.querySelector('.quick-action-btn.wishlist');
            if (wishlistBtn) {
                wishlistBtn.style.background = isInWishlist ? '#ff4757' : 'rgba(255, 107, 107, 0.9)';
                wishlistBtn.innerHTML = isInWishlist ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
            }
        }
    }

    // Find product by ID
    findProductById(id) {
        if (typeof products !== 'undefined') {
            return products.find(product => product.id === id);
        }
        return null;
    }

    // Enhance existing cards
    enhanceExistingCards() {
        const existingCards = document.querySelectorAll('.card:not(.product-card)');
        existingCards.forEach(card => {
            card.classList.add('product-card');
        });
    }

    // Bind events
    bindEvents() {
        // Add CSS for add-to-cart animation
        const style = document.createElement('style');
        style.textContent = `
            .product-card.added-to-cart {
                animation: addToCartPulse 1s ease-in-out;
            }
            
            @keyframes addToCartPulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
        `;
        document.head.appendChild(style);

        // Image lazy loading
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.remove('lazy');
                        observer.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[loading="lazy"]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }
}

// Global product card manager
window.productCardManager = new ProductCardManager();

// Enhanced card creation function
window.createEnhancedProductCard = function(product) {
    return window.productCardManager.createProductCard(product);
};

console.log('🎯 Enhanced Product Cards loaded successfully!');
