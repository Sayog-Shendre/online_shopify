// ===== CONFIGURATION =====
const CONFIG = {
    productsCount: 18,
    defaultImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'
};

// ===== PRODUCT DATA =====
const productImages = [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1590739225732-f6b52b4b8b16?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1546938576-6e6a64f317cc?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1591561954555-607968c989ab?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop'
];

// ===== DOM ELEMENTS =====
const elements = {
    productsGrid: null,
    toggleFiltersBtn: null,
    filterBtnText: null,
    filters: null,
    sortSelect: null,
    newsletterForm: null
};

// ===== UTILITY FUNCTIONS =====
const utils = {
    getElement: (id) => document.getElementById(id),
    getElements: (selector) => document.querySelectorAll(selector),
    createElement: (html) => {
        const template = document.createElement('template');
        template.innerHTML = html.trim();
        return template.content.firstChild;
    }
};

// ===== PRODUCT FUNCTIONS =====
const productModule = {
    createCard: (id, name, image) => {
        const cardHTML = `
            <article class="product-card">
                <div class="product-card__image-wrapper">
                    <img src="${image}" alt="${name}" class="product-card__image" loading="lazy">
                </div>
                <div class="product-card__info">
                    <h3 class="product-card__title">${name}</h3>
                    <p class="product-card__description">
                        <a href="#signin" class="product-card__link">Sign in or Create an account to see pricing</a>
                    </p>
                    <div class="product-card__footer">
                        <button class="product-card__wishlist" data-id="${id}" aria-label="Add to wishlist">🤍</button>
                    </div>
                </div>
            </article>
        `;
        return utils.createElement(cardHTML);
    },

    renderProducts: () => {
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < CONFIG.productsCount; i++) {
            const name = i < 2 ? 'PPXOC MILKYWAY DRESS IN...' : 'PRODUCT NAME';
            const image = productImages[i % productImages.length];
            const card = productModule.createCard(i + 1, name, image);
            fragment.appendChild(card);
        }

        elements.productsGrid.appendChild(fragment);
    },

    toggleWishlist: (btn) => {
        btn.textContent = btn.textContent === '🤍' ? '❤️' : '🤍';
        btn.setAttribute('aria-label',
            btn.textContent === '❤️' ? 'Remove from wishlist' : 'Add to wishlist'
        );
    }
};

// ===== FILTER FUNCTIONS =====
const filterModule = {
    toggle: () => {
        const isHidden = elements.filters.classList.toggle('is-hidden');
        elements.filterBtnText.textContent = isHidden ? '▶ SHOW FILTER' : '◀ HIDE FILTER';
    },

    unselectAll: (group) => {
        const checkboxes = group.querySelectorAll('.filter-option__input');
        checkboxes.forEach(cb => cb.checked = false);
    },

    handleChange: (checkbox) => {
        // Filter logic can be implemented here
        console.log('Filter