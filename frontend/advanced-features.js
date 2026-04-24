/**
 * Advanced Features JavaScript
 * Loading animations, scroll effects, search, and image gallery
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // PRELOADER
    // ===================================
    
    function initPreloader() {
        const preloader = document.createElement('div');
        preloader.className = 'preloader';
        preloader.innerHTML = `
            <div class="preloader-logo">SmartGear</div>
            <div class="preloader-spinner">
                <div class="spinner-gradient"></div>
            </div>
        `;
        
        document.body.prepend(preloader);
        
        window.addEventListener('load', function() {
            setTimeout(() => {
                preloader.classList.add('hidden');
                setTimeout(() => preloader.remove(), 500);
            }, 800);
        });
    }
    
    // Uncomment to enable preloader
    // initPreloader();
    
    // ===================================
    // SCROLL PROGRESS BAR
    // ===================================
    
    function initScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }
    
    initScrollProgress();
    
    // ===================================
    // SCROLL REVEAL ANIMATIONS
    // ===================================
    
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate, .reveal-flip');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Optional: Stop observing after reveal
                    // revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });
        
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }
    
    initScrollReveal();
    
    // ===================================
    // PARALLAX EFFECTS
    // ===================================
    
    function initParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.parallax || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
    
    initParallax();
    
    // ===================================
    // ADVANCED SEARCH
    // ===================================
    
    function initAdvancedSearch() {
        const searchInput = document.getElementById('searchInput');
        if (!searchInput) return;
        
        // Create autocomplete dropdown
        const autocomplete = document.createElement('div');
        autocomplete.className = 'search-autocomplete';
        autocomplete.id = 'searchAutocomplete';
        searchInput.parentElement.appendChild(autocomplete);
        
        let searchTimeout;
        
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            const query = this.value.trim();
            
            if (query.length < 2) {
                autocomplete.classList.remove('show');
                return;
            }
            
            // Debounce search
            searchTimeout = setTimeout(() => {
                performSearch(query);
            }, 300);
        });
        
        function performSearch(query) {
            // Simulate search (replace with actual product search)
            const results = simulateProductSearch(query);
            displaySearchResults(results, query);
        }
        
        function simulateProductSearch(query) {
            // This is a placeholder - integrate with your actual product data
            const sampleProducts = [
                { id: 1, name: 'Gaming Laptop', category: 'Computers', price: '$1299', image: 'Gallery/Computers/laptop.jpg' },
                { id: 2, name: 'Wireless Mouse', category: 'Accessories', price: '$29', image: 'Gallery/Accessories/mouse.jpg' },
                { id: 3, name: 'iPhone 15 Pro', category: 'Phones', price: '$999', image: 'Gallery/Phones/iphone.jpg' },
            ];
            
            return sampleProducts.filter(product => 
                product.name.toLowerCase().includes(query.toLowerCase())
            );
        }
        
        function displaySearchResults(results, query) {
            if (results.length === 0) {
                autocomplete.innerHTML = `
                    <div class="search-no-results">
                        <div class="search-no-results-icon">🔍</div>
                        <p>No results found for "${query}"</p>
                    </div>
                `;
            } else {
                autocomplete.innerHTML = `
                    <div class="search-autocomplete-header">Products</div>
                    ${results.map(product => `
                        <div class="search-suggestion" onclick="selectProduct(${product.id})">
                            <div class="search-suggestion-icon" style="background: #f0f0f0; display: flex; align-items: center; justify-content: center;">
                                <i class="fas fa-laptop"></i>
                            </div>
                            <div class="search-suggestion-content">
                                <div class="search-suggestion-title">${highlightQuery(product.name, query)}</div>
                                <div class="search-suggestion-category">${product.category}</div>
                            </div>
                            <div class="search-suggestion-price">${product.price}</div>
                        </div>
                    `).join('')}
                `;
            }
            
            autocomplete.classList.add('show');
        }
        
        function highlightQuery(text, query) {
            const regex = new RegExp(`(${query})`, 'gi');
            return text.replace(regex, '<span class="search-highlight">$1</span>');
        }
        
        // Close autocomplete when clicking outside
        document.addEventListener('click', function(e) {
            if (!searchInput.contains(e.target) && !autocomplete.contains(e.target)) {
                autocomplete.classList.remove('show');
            }
        });
    }
    
    initAdvancedSearch();
    
    window.selectProduct = function(productId) {
        console.log('Selected product:', productId);
        // Navigate to product page or show product details
    };
    
    // ===================================
    // IMAGE GALLERY & ZOOM
    // ===================================
    
    function initImageGallery() {
        const galleries = document.querySelectorAll('.product-gallery');
        
        galleries.forEach(gallery => {
            const thumbnails = gallery.querySelectorAll('.gallery-thumbnail');
            const mainImage = gallery.querySelector('.gallery-main-image');
            
            thumbnails.forEach((thumbnail, index) => {
                thumbnail.addEventListener('click', function() {
                    // Remove active class from all
                    thumbnails.forEach(t => t.classList.remove('active'));
                    // Add active to clicked
                    this.classList.add('active');
                    // Update main image
                    const newSrc = this.querySelector('img').src;
                    mainImage.src = newSrc;
                });
            });
            
            // Click to open lightbox
            if (mainImage) {
                mainImage.addEventListener('click', function() {
                    openLightbox(this.src);
                });
            }
        });
    }
    
    function openLightbox(imageSrc) {
        let lightbox = document.getElementById('lightbox');
        
        if (!lightbox) {
            lightbox = document.createElement('div');
            lightbox.id = 'lightbox';
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <button class="lightbox-close" onclick="closeLightbox()">×</button>
                <div class="lightbox-content">
                    <img src="" alt="Product Image" class="lightbox-image">
                </div>
            `;
            document.body.appendChild(lightbox);
        }
        
        const lightboxImage = lightbox.querySelector('.lightbox-image');
        lightboxImage.src = imageSrc;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    window.closeLightbox = function() {
        const lightbox = document.getElementById('lightbox');
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    };
    
    // Close lightbox on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
    
    initImageGallery();
    
    // ===================================
    // LAZY LOADING IMAGES
    // ===================================
    
    function initLazyLoading() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    initLazyLoading();
    
    // ===================================
    // INFINITE SCROLL
    // ===================================
    
    function initInfiniteScroll() {
        const productsContainer = document.getElementById('products-grid');
        if (!productsContainer) return;
        
        let isLoading = false;
        let page = 1;
        
        const loader = document.createElement('div');
        loader.className = 'infinite-scroll-loader';
        loader.innerHTML = '<div class="spinner"></div>';
        
        window.addEventListener('scroll', () => {
            if (isLoading) return;
            
            const scrollPosition = window.innerHeight + window.scrollY;
            const threshold = document.documentElement.scrollHeight - 500;
            
            if (scrollPosition >= threshold) {
                loadMoreProducts();
            }
        });
        
        function loadMoreProducts() {
            isLoading = true;
            loader.classList.add('visible');
            productsContainer.appendChild(loader);
            
            // Simulate loading (replace with actual API call)
            setTimeout(() => {
                page++;
                // Add new products here
                loader.classList.remove('visible');
                isLoading = false;
            }, 1500);
        }
    }
    
    initInfiniteScroll();
    
    // ===================================
    // SKELETON LOADERS
    // ===================================
    
    window.showSkeletonLoader = function(container) {
        const skeleton = document.createElement('div');
        skeleton.className = 'skeleton-product-card';
        skeleton.innerHTML = `
            <div class="skeleton skeleton-image"></div>
            <div class="skeleton skeleton-text"></div>
            <div class="skeleton skeleton-text" style="width: 70%;"></div>
            <div class="skeleton skeleton-text" style="width: 40%;"></div>
        `;
        container.appendChild(skeleton);
        return skeleton;
    };
    
    window.removeSkeletonLoader = function(skeleton) {
        skeleton.remove();
    };
    
    // ===================================
    // LOADING STATES FOR BUTTONS
    // ===================================
    
    window.setButtonLoading = function(button, isLoading) {
        if (isLoading) {
            button.classList.add('btn-loading');
            button.disabled = true;
            const text = button.querySelector('.btn-text') || button;
            text.dataset.originalText = text.textContent;
        } else {
            button.classList.remove('btn-loading');
            button.disabled = false;
            const text = button.querySelector('.btn-text') || button;
            if (text.dataset.originalText) {
                text.textContent = text.dataset.originalText;
            }
        }
    };
    
    // ===================================
    // SCROLL TO TOP WITH PROGRESS
    // ===================================
    
    function initScrollToTop() {
        const scrollBtn = document.createElement('div');
        scrollBtn.className = 'scroll-progress-circle';
        scrollBtn.innerHTML = `
            <svg width="60" height="60">
                <circle class="progress-bg" cx="30" cy="30" r="28"></circle>
                <circle class="progress-fill" cx="30" cy="30" r="28" 
                        stroke-dasharray="175.93" stroke-dashoffset="175.93"></circle>
            </svg>
            <div class="icon">↑</div>
        `;
        
        document.body.appendChild(scrollBtn);
        
        const progressCircle = scrollBtn.querySelector('.progress-fill');
        const circumference = 175.93;
        
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const progress = (scrolled / windowHeight) * 100;
            
            const offset = circumference - (progress / 100) * circumference;
            progressCircle.style.strokeDashoffset = offset;
            
            if (scrolled > 300) {
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.remove('visible');
            }
        });
        
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    initScrollToTop();
    
    // ===================================
    // COUNTER ANIMATION ON SCROLL
    // ===================================
    
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString();
        }, 20);
    }
    
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    entry.target.classList.add('animated');
                    const target = parseInt(entry.target.dataset.target) || 1000;
                    animateCounter(entry.target, target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => counterObserver.observe(counter));
    }
    
    initCounters();
    
    // ===================================
    // PERFORMANCE: Throttle scroll events
    // ===================================
    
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
    
    // ===================================
    // AUTO-APPLY CLASSES TO ELEMENTS
    // ===================================
    
    // Auto-add reveal classes to sections
    setTimeout(() => {
        const sections = document.querySelectorAll('.container > .row');
        sections.forEach((section, index) => {
            if (!section.classList.contains('reveal')) {
                section.classList.add('reveal');
                if (index % 2 === 0) {
                    section.classList.add('reveal-delay-' + ((index % 5) + 1));
                }
            }
        });
        
        // Re-initialize scroll reveal for new elements
        initScrollReveal();
    }, 1000);
    
    console.log('✨ Advanced features initialized!');
});

// ===================================
// EXPORT UTILITY FUNCTIONS
// ===================================

window.AdvancedFeatures = {
    showSkeleton: window.showSkeletonLoader,
    removeSkeleton: window.removeSkeletonLoader,
    setButtonLoading: window.setButtonLoading,
    closeLightbox: window.closeLightbox
};

