// Enhanced Wishlist Management System
// Bu dosya wishlist işlevselliğini büyük ölçüde geliştirir

class WishlistManager {
    constructor() {
        this.wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        this.init();
    }

    init() {
        this.updateWishlistBadge();
        this.loadWishlist();
        this.bindEvents();
    }

    // Wishlist badge update (removed - no longer needed)
    updateWishlistBadge() {
        // Badge functionality removed
    }

    // Add product to wishlist
    addToWishlist(id, name, price, image, features = '') {
        // Check if product is already in wishlist
        if (this.wishlist.some(item => item.id === id)) {
            if (window.toastManager) {
                window.toastManager.info(`${name} is already in your wishlist.`, 'Info');
            } else {
                alert(`${name} is already in your wishlist.`);
            }
            return false;
        }

        const product = { id, name, price, image, features, addedAt: new Date().toISOString() };
        this.wishlist.push(product);
        localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
        
        this.updateWishlistBadge();
        
        // Show toast notification
        if (window.toastManager) {
            window.toastManager.success(`${name} added to your wishlist! ❤️`, 'Success!');
        } else {
            alert(`${name} added to your wishlist!`);
        }

        return true;
    }

    // Remove product from wishlist
    removeFromWishlist(id, showToast = true) {
        const initialLength = this.wishlist.length;
        this.wishlist = this.wishlist.filter(item => item.id !== id);
        
        if (this.wishlist.length < initialLength) {
            localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
            this.updateWishlistBadge();
            this.loadWishlist();
            
            if (showToast && window.toastManager) {
                window.toastManager.info('Product removed from wishlist', 'Updated');
            }
            return true;
        }
        return false;
    }

    // Clear wishlist
    clearWishlist() {
        this.wishlist = [];
        localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
        this.updateWishlistBadge();
        this.loadWishlist();
        
        if (window.toastManager) {
            window.toastManager.info('Wishlist cleared', 'Completed');
        }
    }

    // Load and display wishlist
    loadWishlist() {
        const wishlistTableBody = document.querySelector('#wishlistTable tbody');
        if (!wishlistTableBody) return;

        wishlistTableBody.innerHTML = '';

        if (this.wishlist.length === 0) {
            this.showEmptyWishlist();
            return;
        }

        this.wishlist.forEach(item => {
            const row = this.createWishlistRow(item);
            wishlistTableBody.appendChild(row);
        });

        this.addBulkActions();
    }

    // Show empty wishlist message
    showEmptyWishlist() {
        const wishlistTableBody = document.querySelector('#wishlistTable tbody');
        wishlistTableBody.innerHTML = `
            <tr>
                <td colspan="4" class="text-center py-5">
                    <div class="empty-wishlist">
                        <i class="fas fa-heart-broken" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                        <h4 class="text-muted">Your wishlist is empty</h4>
                        <p class="text-muted">Add your favorite products to your wishlist!</p>
                        <a href="products.html" class="btn btn-primary">Start Shopping</a>
                    </div>
                </td>
            </tr>
        `;
    }

    // Create wishlist row
    createWishlistRow(item) {
        const row = document.createElement('tr');
        row.className = 'wishlist-item';
        row.setAttribute('data-id', item.id);
        
        row.innerHTML = `
            <td>
                <div class="d-flex align-items-center">
                    <div class="form-check me-3">
                        <input class="form-check-input wishlist-checkbox" type="checkbox" value="${item.id}" id="wishlist-${item.id}">
                    </div>
                    <div>
                        <h6 class="mb-1">${item.name}</h6>
                        <small class="text-muted">Added: ${new Date(item.addedAt).toLocaleDateString('en-US')}</small>
                    </div>
                </div>
            </td>
            <td>
                <img src="${item.image}" alt="${item.name}" class="wishlist-image" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
            </td>
            <td>
                <strong class="text-primary">$${item.price}</strong>
            </td>
            <td>
                <div class="btn-group" role="group">
                    <button class="btn btn-success btn-sm" onclick="window.wishlistManager.addToCartFromWishlist('${item.id}')" title="Add to Cart">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <button class="btn btn-primary btn-sm" onclick="window.wishlistManager.viewProduct('${item.id}')" title="View Product">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="window.wishlistManager.removeFromWishlist('${item.id}')" title="Remove">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        return row;
    }

    // Add bulk actions
    addBulkActions() {
        const table = document.querySelector('#wishlistTable');
        if (!table || table.querySelector('.bulk-actions')) return;

        const bulkActionsHtml = `
            <div class="bulk-actions mt-3">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <button class="btn btn-outline-primary btn-sm" onclick="window.wishlistManager.selectAll()">
                            <i class="fas fa-check-square"></i> Select All
                        </button>
                        <button class="btn btn-outline-secondary btn-sm" onclick="window.wishlistManager.deselectAll()">
                            <i class="fas fa-square"></i> Deselect All
                        </button>
                        <span class="ms-3 text-muted" id="selectedCount">0 products selected</span>
                    </div>
                    <div>
                        <button class="btn btn-success btn-sm" onclick="window.wishlistManager.addSelectedToCart()" disabled id="addSelectedBtn">
                            <i class="fas fa-shopping-cart"></i> Add Selected to Cart
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="window.wishlistManager.removeSelected()" disabled id="removeSelectedBtn">
                            <i class="fas fa-trash"></i> Remove Selected
                        </button>
                    </div>
                </div>
            </div>
        `;

        table.insertAdjacentHTML('afterend', bulkActionsHtml);
        this.bindBulkActionEvents();
    }

    // Bind bulk action events
    bindBulkActionEvents() {
        const checkboxes = document.querySelectorAll('.wishlist-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                this.updateBulkActionButtons();
            });
        });
    }

    // Update bulk action buttons
    updateBulkActionButtons() {
        const selectedCheckboxes = document.querySelectorAll('.wishlist-checkbox:checked');
        const count = selectedCheckboxes.length;
        
        document.getElementById('selectedCount').textContent = `${count} products selected`;
        document.getElementById('addSelectedBtn').disabled = count === 0;
        document.getElementById('removeSelectedBtn').disabled = count === 0;
    }

    // Select all
    selectAll() {
        const checkboxes = document.querySelectorAll('.wishlist-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = true;
        });
        this.updateBulkActionButtons();
    }

    // Deselect all
    deselectAll() {
        const checkboxes = document.querySelectorAll('.wishlist-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        this.updateBulkActionButtons();
    }

    // Add selected products to cart
    addSelectedToCart() {
        const selectedCheckboxes = document.querySelectorAll('.wishlist-checkbox:checked');
        let addedCount = 0;

        selectedCheckboxes.forEach(checkbox => {
            const productId = checkbox.value;
            const product = this.wishlist.find(item => item.id === productId);
            
            if (product) {
                // Cart'a ekleme fonksiyonu
                const cart = JSON.parse(localStorage.getItem('cart')) || [];
                cart.push(product);
                localStorage.setItem('cart', JSON.stringify(cart));
                addedCount++;
            }
        });

        if (addedCount > 0) {
            // Update cart badge
            if (window.updateCartBadge) {
                window.updateCartBadge();
            }
            
            if (window.toastManager) {
                window.toastManager.success(`${addedCount} products added to cart!`, 'Success!');
            }
            
            this.deselectAll();
        }
    }

    // Remove selected products
    removeSelected() {
        const selectedCheckboxes = document.querySelectorAll('.wishlist-checkbox:checked');
        const selectedIds = Array.from(selectedCheckboxes).map(cb => cb.value);
        
        if (selectedIds.length > 0) {
            selectedIds.forEach(id => {
                this.removeFromWishlist(id, false);
            });
            
            if (window.toastManager) {
                window.toastManager.info(`${selectedIds.length} products removed from wishlist`, 'Updated');
            }
        }
    }

    // Add to cart from wishlist
    addToCartFromWishlist(id) {
        const product = this.wishlist.find(item => item.id === id);
        if (!product) return;

        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        
        if (window.updateCartBadge) {
            window.updateCartBadge();
        }
        
        if (window.toastManager) {
            window.toastManager.success(`${product.name} added to cart!`, 'Success!');
        }
    }

    // View product
    viewProduct(id) {
        // Show product details in modal
        const product = this.wishlist.find(item => item.id === id);
        if (!product) return;

        // Create and show modal
        this.showProductModal(product);
    }

    // Show product modal
    showProductModal(product) {
        const modalHtml = `
            <div class="modal fade" id="productModal" tabindex="-1">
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
                                    <h4 class="text-primary">$${product.price}</h4>
                                    <p class="text-muted">Added: ${new Date(product.addedAt).toLocaleDateString('en-US')}</p>
                                    <div class="mt-3">
                                        <button class="btn btn-success me-2" onclick="window.wishlistManager.addToCartFromWishlist('${product.id}')">
                                            <i class="fas fa-shopping-cart"></i> Add to Cart
                                        </button>
                                        <button class="btn btn-danger" onclick="window.wishlistManager.removeFromWishlist('${product.id}')">
                                            <i class="fas fa-trash"></i> Remove from Wishlist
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
        const existingModal = document.getElementById('productModal');
        if (existingModal) {
            existingModal.remove();
        }

        // Add new modal
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('productModal'));
        modal.show();
    }

    // Bind events
    bindEvents() {
        // Add global functions to window
        window.addToWishlist = (id, name, price, image, features) => {
            return this.addToWishlist(id, name, price, image, features);
        };

        window.removeFromWishlist = (id) => {
            return this.removeFromWishlist(id);
        };
    }
}

// Global wishlist manager instance
window.wishlistManager = new WishlistManager();

// Sayfa yüklendiğinde wishlist'i yükle
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('#wishlistTable')) {
        window.wishlistManager.loadWishlist();
    }
});

console.log('❤️ Enhanced Wishlist System loaded successfully!');
