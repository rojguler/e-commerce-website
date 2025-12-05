// Modern Products Page Manager
class ProductsPageManager {
    constructor() {
        this.currentProducts = [];
        this.filteredProducts = [];
        this.currentPage = 1;
        this.productsPerPage = 12;
        this.currentFilters = {
            category: 'all',
            sort: 'featured',
            priceRange: 5000
        };
        this.currentView = 'grid';
        this.init();
    }

    init() {
        // Check URL parameters first to get category
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        const normalizedCategory = category ? category.toLowerCase() : null;
        
        // Load products with category filter if present
        this.loadAllProducts(normalizedCategory);
        this.bindEvents();
        this.setupFilters();
        this.checkURLParameters(); // Check for category from URL and update UI
    }

    // Load all products from Backend API
    async loadAllProducts(category = null) {
        try {
            // Show loading state
            const container = document.getElementById('productsContainer');
            if (container) {
                container.innerHTML = '<div class="text-center py-5"><div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div><p class="mt-3">Ürünler yükleniyor...</p></div>';
            }

            // Build API URL with category filter if provided
            let apiUrl = window.API_CONFIG ? window.API_CONFIG.buildURL(window.API_CONFIG.ENDPOINTS.PRODUCTS.ALL) : 'http://localhost:5000/api/products';
            if (category && category !== 'all') {
                // Normalize category to lowercase
                const normalizedCategory = category.toLowerCase();
                apiUrl = window.API_CONFIG 
                    ? window.API_CONFIG.buildURL(window.API_CONFIG.ENDPOINTS.PRODUCTS.BY_CATEGORY(normalizedCategory))
                    : `http://localhost:5000/api/products?category=${normalizedCategory}`;
            }
            
            const response = await fetch(apiUrl);
            const result = await response.json();
            
            if (result.success && result.data) {
                // Use API data - normalize category to lowercase
                this.currentProducts = result.data.map(product => ({
                    ...product,
                    category: (product.category || '').toLowerCase(), // Normalize category
                    rating: parseFloat(product.rating) || 4.0,
                    reviews: Math.floor(Math.random() * 100) + 5,
                    stock: product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-of-stock',
                    isNew: product.featured || false,
                    sale: Math.random() > 0.9,
                    originalPrice: Math.random() > 0.9 ? Math.round(product.price * 1.3) : null,
                    addedDate: new Date(product.createdAt)
                }));
            } else {
                // Fallback to local data if API fails
                console.warn('API failed, using local data');
                if (typeof products !== 'undefined') {
                    this.currentProducts = products.map(product => ({
                        ...product,
                        rating: 4.0 + Math.random() * 1.0,
                        reviews: Math.floor(Math.random() * 100) + 5,
                        stock: 'in-stock',
                        description: product.description || 'High-quality product',
                        isNew: Math.random() > 0.8,
                        sale: Math.random() > 0.9,
                        originalPrice: Math.random() > 0.9 ? Math.round(product.price * 1.3) : null,
                        addedDate: new Date()
                    }));
                }
            }
            
            // Apply filters after loading products
            this.filteredProducts = [...this.currentProducts];
            this.applyFilters();
            
        } catch (error) {
            console.error('Error loading products:', error);
            // Fallback to local data
            if (typeof products !== 'undefined') {
                this.currentProducts = products;
                this.filteredProducts = [...this.currentProducts];
                this.applyFilters();
            }
        }
    }

    // Bind event listeners
    bindEvents() {
        // Filter events
        document.getElementById('categoryFilter')?.addEventListener('change', (e) => {
            const selectedCategory = e.target.value;
            this.currentFilters.category = selectedCategory;
            
            // Update URL without page reload
            const url = new URL(window.location);
            if (selectedCategory === 'all') {
                url.searchParams.delete('category');
            } else {
                url.searchParams.set('category', selectedCategory);
            }
            window.history.pushState({}, '', url);
            
            // Reload products from backend with category filter
            this.loadAllProducts(selectedCategory === 'all' ? null : selectedCategory);
        });

        document.getElementById('sortFilter')?.addEventListener('change', (e) => {
            this.currentFilters.sort = e.target.value;
            this.applyFilters();
        });

        document.getElementById('priceRange')?.addEventListener('input', (e) => {
            this.currentFilters.priceRange = parseInt(e.target.value);
            document.getElementById('maxPrice').textContent = e.target.value;
        });

        document.getElementById('priceRange')?.addEventListener('change', (e) => {
            this.currentFilters.priceRange = parseInt(e.target.value);
            this.applyFilters();
        });

        // Filter action buttons
        document.getElementById('applyFilters')?.addEventListener('click', () => {
            this.applyFilters();
        });

        document.getElementById('clearFilters')?.addEventListener('click', () => {
            this.clearFilters();
        });

        // View toggle buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.currentView = e.target.closest('.view-btn').dataset.view;
                this.updateViewButtons();
                this.renderProducts();
            });
        });

        // Load more button
        document.getElementById('loadMoreBtn')?.addEventListener('click', () => {
            this.loadMoreProducts();
        });
    }

    // Apply filters to products (for price and sort only - category is handled by backend)
    applyFilters() {
        let filtered = [...this.currentProducts];

        // Category filter is already applied by backend, but double-check for safety
        if (this.currentFilters.category !== 'all') {
            const filterCategory = this.currentFilters.category.toLowerCase();
            filtered = filtered.filter(product => {
                const productCategory = (product.category || '').toLowerCase();
                return productCategory === filterCategory;
            });
        }

        // Price filter
        filtered = filtered.filter(product => 
            product.price <= this.currentFilters.priceRange
        );

        // Sort products
        filtered = this.sortProducts(filtered, this.currentFilters.sort);

        this.filteredProducts = filtered;
        this.currentPage = 1;
        this.renderProducts();
    }

    // Sort products based on selected option
    sortProducts(products, sortOption) {
        const sorted = [...products];
        
        switch (sortOption) {
            case 'price-low':
                return sorted.sort((a, b) => a.price - b.price);
            case 'price-high':
                return sorted.sort((a, b) => b.price - a.price);
            case 'newest':
                return sorted.sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate));
            case 'rating':
                return sorted.sort((a, b) => b.rating - a.rating);
            case 'featured':
            default:
                return sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        }
    }

    // Clear all filters
    clearFilters() {
        this.currentFilters = {
            category: 'all',
            sort: 'featured',
            priceRange: 5000
        };
        
        // Reset filter UI
        document.getElementById('categoryFilter').value = 'all';
        document.getElementById('sortFilter').value = 'featured';
        document.getElementById('priceRange').value = '5000';
        document.getElementById('maxPrice').textContent = '5000';
        
        this.applyFilters();
    }

    // Update view toggle buttons
    updateViewButtons() {
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === this.currentView);
        });
    }

    // Render products to the grid
    renderProducts() {
        const container = document.getElementById('products-grid');
        if (!container) return;

        // Clear existing products
        container.innerHTML = '';

        // Get products for current page
        const startIndex = (this.currentPage - 1) * this.productsPerPage;
        const endIndex = startIndex + this.productsPerPage;
        const productsToShow = this.filteredProducts.slice(0, endIndex);

        // Show loading if no products
        if (productsToShow.length === 0) {
            container.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="fas fa-search fa-3x text-muted mb-3"></i>
                    <h3>No Products Found</h3>
                    <p class="text-muted">Try adjusting your filters to see more products.</p>
                    <button class="btn btn-primary" onclick="productsManager.clearFilters()">Clear Filters</button>
                </div>
            `;
            return;
        }

        // Render products
        productsToShow.forEach((product, index) => {
            const productCard = this.createProductCard(product);
            container.insertAdjacentHTML('beforeend', productCard);
            
            // Add animation delay
            setTimeout(() => {
                const cardElement = container.children[index];
                if (cardElement) {
                    cardElement.style.opacity = '0';
                    cardElement.style.transform = 'translateY(20px)';
                    cardElement.style.transition = 'all 0.6s ease';
                    
                    setTimeout(() => {
                        cardElement.style.opacity = '1';
                        cardElement.style.transform = 'translateY(0)';
                    }, 50);
                }
            }, index * 100);
        });

        // Update load more button
        this.updateLoadMoreButton();
    }

    // Create product card HTML
    createProductCard(product) {
        const rating = this.generateStars(product.rating);
        const discountInfo = this.calculateDiscount(product.price, product.originalPrice);
        
        // Handle missing images with placeholder
        const imageSrc = product.image || 'Gallery/Icons/search.png';
        
        return `
            <div class="col-lg-4 col-md-6 col-sm-6 mb-4">
                <div class="product-card ${this.currentView === 'list' ? 'product-card-list' : ''}" data-product-id="${product.id}">
                    <div class="card-img-container">
                        <img src="${imageSrc}" 
                             class="card-img-top" 
                             alt="${product.name}" 
                             loading="lazy"
                             onerror="this.src='Gallery/Icons/search.png'; this.onerror=null;">
                        ${product.featured ? '<span class="product-badge featured">Featured</span>' : ''}
                        ${product.sale ? '<span class="product-badge sale">Sale</span>' : ''}
                        ${product.isNew ? '<span class="product-badge new">New</span>' : ''}
                        <span class="stock-status ${product.stock}">${this.getStockText(product.stock)}</span>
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
                        <p class="card-text">${product.description}</p>
                        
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

    // Generate star rating HTML
    generateStars(rating) {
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

    // Get stock status text
    getStockText(stock) {
        switch (stock) {
            case 'in-stock': return 'In Stock';
            case 'low-stock': return 'Low Stock';
            case 'out-of-stock': return 'Out of Stock';
            default: return 'In Stock';
        }
    }

    // Update load more button
    updateLoadMoreButton() {
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (!loadMoreBtn) return;

        const totalProducts = this.filteredProducts.length;
        const currentShowing = Math.min(this.currentPage * this.productsPerPage, totalProducts);

        if (currentShowing >= totalProducts) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-block';
            loadMoreBtn.innerHTML = `<i class="fas fa-plus"></i> Load More Products (${currentShowing}/${totalProducts})`;
        }
    }

    // Load more products
    loadMoreProducts() {
        this.currentPage++;
        this.renderProducts();
    }

    // Setup initial filters
    setupFilters() {
        // Initialize price range display
        const priceRange = document.getElementById('priceRange');
        const maxPriceDisplay = document.getElementById('maxPrice');
        
        if (priceRange && maxPriceDisplay) {
            maxPriceDisplay.textContent = priceRange.value;
        }
    }

    // Check URL parameters for category filtering
    checkURLParameters() {
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        
        if (category) {
            // Normalize category to lowercase
            const normalizedCategory = category.toLowerCase();
            
            // Set category filter
            this.currentFilters.category = normalizedCategory;
            
            // Update dropdown if exists
            const categoryFilter = document.getElementById('categoryFilter');
            if (categoryFilter) {
                categoryFilter.value = normalizedCategory;
            }
            
            // Update page title based on category
            this.updatePageTitle(normalizedCategory);
            
            // Scroll to products section after products are loaded
            setTimeout(() => {
                const productsSection = document.getElementById('products-grid');
                if (productsSection) {
                    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 500);
        }
    }

    // Update page title based on category
    updatePageTitle(category) {
        const titleElement = document.querySelector('.section-title');
        if (!titleElement) return;

        const categoryNames = {
            'gaming': 'Gaming Products',
            'phones': 'Phones & Smartphones',
            'computers': 'Computers & Laptops',
            'accessories': 'Accessories'
        };

        titleElement.textContent = categoryNames[category] || 'All Products';
    }
}

// Initialize products page manager
let productsManager;
document.addEventListener("DOMContentLoaded", () => {
    productsManager = new ProductsPageManager();
});

// Global function for backward compatibility
function loadProducts() {
    if (productsManager) {
        productsManager.loadAllProducts();
    }
}