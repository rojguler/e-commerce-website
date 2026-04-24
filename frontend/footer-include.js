// Footer Include System
// Automatically includes footer.html in all pages that have the footer-include element

class FooterInclude {
    constructor() {
        this.footerPath = 'footer.html';
        this.init();
    }

    async init() {
        console.log('🚀 Footer Include System starting...');
        await this.loadFooter();
    }

    // Load footer from footer.html file
    async loadFooter() {
        const footerElements = document.querySelectorAll('.footer-include');
        
        if (footerElements.length === 0) {
            console.log('❌ No footer-include elements found');
            return;
        }
        
        console.log(`✅ Found ${footerElements.length} footer-include element(s)`);

        try {
            console.log('🌐 Fetching footer from:', this.footerPath);
            const response = await fetch(this.footerPath);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const footerHtml = await response.text();
            console.log('📄 Footer HTML length:', footerHtml.length);
            
            // Replace all footer-include elements
            footerElements.forEach(element => {
                element.outerHTML = footerHtml;
                console.log('🔄 Footer element replaced:', element);
            });

            console.log('✅ Footer loaded successfully from footer.html');
            console.log('🎯 Footer HTML content:', footerHtml.substring(0, 100) + '...');
            
            // Check if footer is visible after loading
            setTimeout(() => {
                const loadedFooter = document.querySelector('.footer');
                if (loadedFooter) {
                    console.log('👁️ Footer element is visible:', loadedFooter.offsetHeight > 0 ? 'YES' : 'NO');
                    console.log('📏 Footer height:', loadedFooter.offsetHeight);
                } else {
                    console.log('❌ Footer element not found after loading');
                }
            }, 100);
            
            // Load footer-enhancements.js if not already loaded
            this.loadFooterEnhancements();
            
        } catch (error) {
            console.error('❌ Error loading footer:', error);
            this.showFallbackFooter(footerElements);
        }
    }

    // Show fallback footer if file loading fails
    showFallbackFooter(footerElements) {
        const fallbackFooter = `
            <footer class="footer">
                <div class="container">
                    <div class="text-center py-4">
                        <p class="text-white mb-0">&copy; 2025 SmartGear, Inc. All rights reserved.</p>
                        <p class="text-muted mt-2">Footer loading failed - using fallback</p>
                    </div>
                </div>
            </footer>
        `;

        footerElements.forEach(element => {
            element.outerHTML = fallbackFooter;
        });
    }

    // Update footer content dynamically
    updateFooterContent(section, content) {
        const footer = document.querySelector('.footer');
        if (!footer) return;

        const targetElement = footer.querySelector(section);
        if (targetElement) {
            targetElement.innerHTML = content;
        }
    }

    // Add new footer link
    addFooterLink(category, linkText, linkUrl, iconClass = '') {
        const footer = document.querySelector('.footer');
        if (!footer) return;

        const categoryElement = footer.querySelector(`[data-category="${category}"]`);
        if (categoryElement) {
            const linkHtml = `
                <li><a href="${linkUrl}"><i class="${iconClass}"></i> ${linkText}</a></li>
            `;
            categoryElement.querySelector('.footer-links').insertAdjacentHTML('beforeend', linkHtml);
        }
    }

    // Remove footer link
    removeFooterLink(category, linkText) {
        const footer = document.querySelector('.footer');
        if (!footer) return;

        const categoryElement = footer.querySelector(`[data-category="${category}"]`);
        if (categoryElement) {
            const links = categoryElement.querySelectorAll('.footer-links a');
            links.forEach(link => {
                if (link.textContent.trim() === linkText) {
                    link.parentElement.remove();
                }
            });
        }
    }

    // Load footer modern script (already included in HTML, no need to load dynamically)
    loadFooterEnhancements() {
        console.log('✅ Footer modern scripts are loaded via HTML');
        
        // Footer modern scripts are already loaded in the HTML
        // No need to load them dynamically
    }
}

// Auto-initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔥 DOM Content Loaded - Initializing Footer Include');
    window.footerInclude = new FooterInclude();
});

// Also try to initialize immediately if DOM is already loaded
if (document.readyState === 'loading') {
    console.log('⏳ DOM still loading, waiting...');
} else {
    console.log('🚀 DOM already loaded, initializing immediately');
    window.footerInclude = new FooterInclude();
}

// Global functions for external access
window.updateFooterContent = (section, content) => {
    if (window.footerInclude) {
        window.footerInclude.updateFooterContent(section, content);
    }
};

window.addFooterLink = (category, linkText, linkUrl, iconClass) => {
    if (window.footerInclude) {
        window.footerInclude.addFooterLink(category, linkText, linkUrl, iconClass);
    }
};

window.removeFooterLink = (category, linkText) => {
    if (window.footerInclude) {
        window.footerInclude.removeFooterLink(category, linkText);
    }
};

console.log('🎯 Footer Include System loaded successfully!');
