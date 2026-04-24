// Function-scoped variables
let sharedCart = JSON.parse(localStorage.getItem('cart')) || [];
let sharedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Global logout function
window.logout = function() {
    // Clear all user data from localStorage
    localStorage.removeItem('authToken');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userId');
    localStorage.removeItem('rememberedEmail');
    
    // Clear cart and wishlist (optional - kullanıcı tercihi)
    // localStorage.removeItem('cart');
    // localStorage.removeItem('wishlist');
    
    // Show success message
    alert('Başarıyla çıkış yaptınız!');
    
    // Redirect to homepage
    window.location.href = 'homepage.html';
    
    console.log('✅ User logged out successfully');
};

// Check if user is logged in
window.isLoggedIn = function() {
    return localStorage.getItem('isLoggedIn') === 'true' && localStorage.getItem('authToken');
};

// Get current user info
window.getCurrentUser = function() {
    if (window.isLoggedIn()) {
        return {
            id: localStorage.getItem('userId'),
            name: localStorage.getItem('userName'),
            email: localStorage.getItem('userEmail'),
            token: localStorage.getItem('authToken')
        };
    }
    return null;
};

// Load product details into the modal
function loadProductDetails(id, name, price, image, features) {
  // Fill in the modal with product details
  document.getElementById("modalProductImage").innerHTML = `<img src="${image}" class="img-fluid" alt="${name}">`;
  document.getElementById("modalProductTitle").innerText = name;
  document.getElementById("modalProductDescription").innerHTML = features.split(',').map(feature => `<p>${feature}</p>`).join('');
  document.getElementById("modalProductPrice").innerText = `Price: $${price}`;

  const addToCartButton = document.querySelector(".add-to-cart-btn");
  if (addToCartButton) addToCartButton.onclick = () => addToCart(id, name, price, image);

  const addToWishlistButton = document.querySelector(".add-to-wishlist-btn");
  if (addToWishlistButton) addToWishlistButton.onclick = () => addToWishlist(id, name, price, image);

  // Get the modal element and trigger it using Bootstrap's JS functionality
  const productModal = new bootstrap.Modal(document.getElementById('productDetailsModal'));
  productModal.show(); // This will trigger the modal to open
}

// Add product to cart - DISABLED (using homepage.js version instead)
/*
function addToCart(id, name, price, image) {
    const existingProduct = sharedCart.find(item => item.id === id);
  
    if (existingProduct) {
      existingProduct.quantity += 1;
      alert(`${name} quantity updated in your cart.`);
    } else {
      sharedCart.push({ id, name, price, image, quantity: 1 });
      alert(`${name} added to your cart!`);
    }
  
    localStorage.setItem('cart', JSON.stringify(sharedCart));
    updateCartBadge();  // Update the cart badge immediately
  }
*/

// Add product to wishlist
function addToWishlist(id, name, price, image) {
  if (sharedWishlist.some(item => item.id === id)) {
    if (window.toastManager) {
      window.toastManager.info(`${name} is already in your wishlist.`, 'Info');
    } else {
      alert(`${name} is already in your wishlist.`);
    }
    return;
  }

  sharedWishlist.push({ id, name, price, image });
  if (window.toastManager) {
    window.toastManager.success(`${name} added to your wishlist!`, 'Success!');
  } else {
    alert(`${name} added to your wishlist!`);
  }
  localStorage.setItem('wishlist', JSON.stringify(sharedWishlist));
  updateWishlistBadge();
}

// Update the cart badge
function updateCartBadge() {
    const cartBadge = document.querySelector('.nav_cart-badge');
    if (cartBadge) {
      const totalItems = sharedCart.reduce((sum, item) => sum + item.quantity, 0);  // Get the total number of items
      cartBadge.textContent = totalItems;
  
      // Show or hide the badge based on the total number of items
      if (totalItems > 0) {
        cartBadge.classList.add('show');  // Show the badge
      } else {
        cartBadge.classList.remove('show');  // Hide the badge
      }
    }
  }

// Update wishlist badge (removed - no longer needed)

// Consolidate page load setup
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();

  // Cart button listener
  const cartButton = document.querySelector('.cart-button');
  const cartCountBadge = document.querySelector('.nav_cart-badge');

  // Retrieve cart items (not just count) from localStorage
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  updateCartCount(cart.length); // Update badge with item count

  // Handle cart button click
  cartButton.addEventListener('click', function() {
    window.location.href = 'cart.html'; // Redirect to the cart page
  });

  // Add an item to the cart - DISABLED (using homepage.js version instead)
  /*
  function addToCart(product) {
    cart.push(product); // Add the product to the cart array
    localStorage.setItem('cart', JSON.stringify(cart)); // Save to localStorage
    updateCartCount(cart.length); // Update the cart count
  }
  */

  // Update the cart badge count
  function updateCartCount(count) {
    if (count > 0) {
      cartCountBadge.classList.add('show');
      cartCountBadge.textContent = count;
    } else {
      cartCountBadge.classList.remove('show');
    }
  }

  // Listen for add-to-cart button clicks
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function(event) {
      const product = {
        id: event.target.dataset.id,
        name: event.target.dataset.name,
        price: parseFloat(event.target.dataset.price),
        image: event.target.dataset.image 
      };
      addToCart(product); // Add the product to the cart
    });
  });
});

// Function to proceed to checkout
function proceedToCheckout() {
  // Retrieve the cart data from localStorage
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  // Check if the cart is empty
  if (cart.length === 0) {
    alert("Your cart is empty. Please add products to your cart before proceeding.");
    return;
  }

  // Redirect to the checkout page (passing cart data via localStorage)
  localStorage.setItem('cart', JSON.stringify(cart));
  window.location.href = 'checkout.html';
}

// Function to search and display results
function searchProducts() {
  const searchInput = document.getElementById("searchInput").value.toLowerCase();
  const searchResultsContainer = document.getElementById("searchResults");

  // Hide results container if input is empty
  if (!searchInput.trim()) {
    searchResultsContainer.style.display = "none";
    searchResultsContainer.innerHTML = ""; // Clear previous results
    return;
  }

  // Filter products based on search input
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchInput)
  );

  // Clear previous results
  searchResultsContainer.innerHTML = "";

  if (filteredProducts.length === 0) {
    searchResultsContainer.innerHTML = `
      <div class="no-results">
        <i class="fas fa-search"></i>
        <p>No products found</p>
      </div>
    `;
  } else {
      filteredProducts.forEach(product => {
          const resultItem = document.createElement("div");
          resultItem.classList.add("search-result-item");
          resultItem.innerHTML = `
              <img src="${product.image}" alt="${product.name}" />
              <div class="search-result-content">
                  <div class="search-result-title">${product.name}</div>
                  <div class="search-result-price">$${product.price}</div>
              </div>
          `;
          resultItem.onclick = () => {
              window.location.href = `productsdata.html?id=${product.id}`;
          };
          searchResultsContainer.appendChild(resultItem);
      });
  }

  searchResultsContainer.classList.add("show");
  
  // Show search results
  if (searchResultsContainer) {
    searchResultsContainer.classList.add("show");
  }
  }

