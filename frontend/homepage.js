// Homepage.js loaded

// Global addToCart function - MUST be global
window.addToCart = function(productId, productName, productPrice, productImage) {
    // Add to cart function
    
    // Get cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Find if product already exists
    const existingIndex = cart.findIndex(item => item.id == productId);
    
    if (existingIndex !== -1) {
        // Update quantity
        cart[existingIndex].quantity++;
        alert(`${productName} quantity updated in cart!`);
    } else {
        // Add new item
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        });
        alert(`${productName} added to cart!`);
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    // Cart saved to localStorage
};

// Load featured products
async function loadFeaturedProducts() {
    // Loading featured products
    
    try {
        // Fetch from API
        const apiUrl = window.API_CONFIG ? window.API_CONFIG.buildURL(window.API_CONFIG.ENDPOINTS.PRODUCTS.FEATURED) : 'http://localhost:5000/api/products?featured=true';
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        // API response received
        
        if (!data.success || !data.data || data.data.length === 0) {
            throw new Error('No featured products found');
        }
        
        const products = data.data.slice(0, 12); // Take first 12 products
        // Products loaded successfully
        
        // Get the container
        const container = document.getElementById('featured-products');
        if (!container) {
            console.error('❌ Featured products container not found');
            return;
        }
        
        // Clear container
        container.innerHTML = '';
        
        // Render each product
        products.forEach(product => {
            // Fix data
            const id = product.id;
            const name = product.name || `Product ${id}`;
            const price = parseFloat(product.price) || 0;
            const image = product.image || 'https://via.placeholder.com/300x250?text=No+Image';
            const description = product.description || 'High-quality product';
            const rating = parseFloat(product.rating) || 4.5;
            
            // Rendering product
            
            // Create card HTML
            const card = document.createElement('div');
            card.className = 'col-md-6 col-lg-4 col-xl-3 mb-4';
            card.innerHTML = `
                <div class="card h-100 product-card">
                    <img src="${image}" class="card-img-top" alt="${name}" 
                         style="height: 250px; object-fit: cover;"
                         onerror="this.src='https://via.placeholder.com/300x250?text=No+Image'">
                    <div class="card-body">
                        <h5 class="card-title" style="font-size: 16px; font-weight: 600; color: #6b7280;">${name}</h5>
                        <p class="card-text text-muted" style="font-size: 13px; height: 40px; overflow: hidden;">
                            ${description.substring(0, 60)}...
                        </p>
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="text-primary fw-bold" style="font-size: 20px; color: #E11D48 !important;">
                                $${price.toFixed(2)}
                            </span>
                            <span class="badge bg-success">⭐ ${rating.toFixed(1)}</span>
                        </div>
                        <button class="btn btn-primary w-100" 
                                onclick="window.addToCart('${id}', '${name.replace(/'/g, "\\'")}', ${price}, '${image.replace(/'/g, "\\'")}')"
                                style="background: #E11D48; border: none;">
                            <i class="fas fa-shopping-cart me-2"></i>Add to Cart
                        </button>
                    </div>
                </div>
            `;
            
            container.appendChild(card);
        });
        
        // All products rendered
        
    } catch (error) {
        console.error('❌ Error loading featured products:', error);
        
        const container = document.getElementById('featured-products');
        if (container) {
            container.innerHTML = `
                <div class="col-12 text-center">
                    <div class="alert alert-warning">
                        <i class="fas fa-exclamation-triangle me-2"></i>
                        Unable to load featured products. Please make sure the backend server is running.
                    </div>
                </div>
            `;
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // DOM Content Loaded - Initializing homepage
    loadFeaturedProducts();
});
