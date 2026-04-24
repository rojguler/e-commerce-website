// API Configuration
// This file centralizes all API URLs for easy configuration

const API_CONFIG = {
    // Backend API Base URL
    BASE_URL: 'http://localhost:5000',
    
    // API Endpoints
    ENDPOINTS: {
        AUTH: {
            LOGIN: '/api/auth/login',
            REGISTER: '/api/auth/register',
            ME: '/api/auth/me'
        },
        PRODUCTS: {
            ALL: '/api/products',
            BY_ID: (id) => `/api/products/${id}`,
            BY_CATEGORY: (category) => `/api/products?category=${category}`,
            FEATURED: '/api/products?featured=true'
        },
        CART: {
            USER: (userId) => `/api/cart/user/${userId}`,
            ADD: '/api/cart',
            UPDATE: (id) => `/api/cart/${id}`,
            DELETE: (id) => `/api/cart/${id}`
        },
        WISHLIST: {
            USER: (userId) => `/api/wishlist/user/${userId}`,
            ADD: '/api/wishlist',
            DELETE: (id) => `/api/wishlist/${id}`
        },
        ORDERS: {
            CREATE: '/api/orders',
            USER: (userId) => `/api/orders/user/${userId}`,
            BY_ID: (id) => `/api/orders/${id}`,
            UPDATE_STATUS: (id) => `/api/orders/${id}/status`
        },
        ADDRESSES: {
            USER: (userId) => `/api/addresses/user/${userId}`,
            ADD: '/api/addresses',
            UPDATE: (id) => `/api/addresses/${id}`,
            DELETE: (id) => `/api/addresses/${id}`
        }
    },
    
    // Helper function to build full URL
    buildURL: function(endpoint) {
        return this.BASE_URL + endpoint;
    }
};

// Make it globally available
window.API_CONFIG = API_CONFIG;
