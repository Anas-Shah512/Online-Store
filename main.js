// ===== Ak Store Main JavaScript =====

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const dealsGrid = document.getElementById('dealsGrid');
const categoryFilter = document.getElementById('categoryFilter');
const sortFilter = document.getElementById('sortFilter');
const searchInput = document.getElementById('searchInput');
const cartBtn = document.getElementById('cartBtn');
const closeCart = document.getElementById('closeCart');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const checkoutBtn = document.getElementById('checkoutBtn');
const productModal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
const newsletterForm = document.getElementById('newsletterForm');
const contactForm = document.getElementById('contactForm');
const loadMoreBtn = document.getElementById('loadMore');

// State
let currentCategory = 'all';
let currentSort = 'default';
let displayedProducts = 8;

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    init();
});

function init() {
    renderProducts();
    renderDeals();
    cart.updateCartUI();
    setupEventListeners();
}

// ===== Event Listeners =====
function setupEventListeners() {
    // Cart functionality
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartHandler);
    cartOverlay.addEventListener('click', closeCartHandler);
    checkoutBtn.addEventListener('click', proceedToCheckout);

    // Filters
    categoryFilter.addEventListener('change', handleCategoryFilter);
    sortFilter.addEventListener('change', handleSortFilter);
    searchInput.addEventListener('input', handleSearch);

    // Mobile menu
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Modal
    closeModal.addEventListener('click', closeModalHandler);
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) closeModalHandler();
    });

    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const category = card.dataset.category;
            categoryFilter.value = category;
            currentCategory = category;
            scrollToSection('products');
            renderProducts();
        });
    });

    // Forms
    newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    contactForm.addEventListener('submit', handleContactSubmit);

    // Load more
    loadMoreBtn.addEventListener('click', handleLoadMore);

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                scrollToSection(this.getAttribute('href').substring(1));
            }
        });
    });
}

// ===== Render Products =====
function renderProducts() {
    let filteredProducts = getProductsByCategory(currentCategory);
    filteredProducts = sortProducts(filteredProducts, currentSort);
    
    const productsToShow = filteredProducts.slice(0, displayedProducts);
    
    productsGrid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
    
    // Add event listeners to product cards
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.productId);
            addToCart(productId);
        });
    });

    document.querySelectorAll('.quick-view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.productId);
            openProductModal(productId);
        });
    });

    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            const productId = parseInt(card.dataset.productId);
            openProductModal(productId);
        });
    });

    // Show/hide load more button
    loadMoreBtn.style.display = displayedProducts >= filteredProducts.length ? 'none' : 'inline-block';
}

function createProductCard(product) {
    const badgeHTML = product.badge ? `<span class="product-badge">${product.badge}</span>` : '';
    const originalPriceHTML = product.originalPrice 
        ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` 
        : '';

    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${badgeHTML}
                <div class="product-actions">
                    <button class="product-action-btn quick-view-btn" data-product-id="${product.id}" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="product-action-btn" title="Add to Wishlist">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${originalPriceHTML}
                </div>
                <button class="add-to-cart-btn" data-product-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `;
}

// ===== Render Deals =====
function renderDeals() {
    const deals = getDeals();
    
    dealsGrid.innerHTML = deals.map(deal => `
        <div class="deal-card">
            <div class="deal-image">
                <img src="${deal.image}" alt="${deal.name}">
            </div>
            <div class="deal-info">
                <h4 class="deal-name">${deal.name}</h4>
                <div class="deal-price">
                    <span class="current-price">$${deal.price.toFixed(2)}</span>
                    <span class="original-price">$${deal.originalPrice.toFixed(2)}</span>
                </div>
                <span class="deal-timer"><i class="fas fa-clock"></i> Ends in ${deal.endsIn}</span>
            </div>
        </div>
    `).join('');
}

// ===== Cart Functions =====
function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartHandler() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function addToCart(productId) {
    const success = cart.addItem(productId);
    if (success) {
        const product = getProductById(productId);
        showToast(`${product.name} added to cart!`);
    }
}

// ===== Modal Functions =====
function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const modalBody = document.getElementById('modalBody');
    const originalPriceHTML = product.originalPrice 
        ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` 
        : '';

    modalBody.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-details">
            <span class="product-category">${product.category}</span>
            <h2>${product.name}</h2>
            <div class="product-rating">
                ${generateStars(product.rating)}
                <span>(${product.reviews} reviews)</span>
            </div>
            <div class="product-price">
                <span class="current-price">$${product.price.toFixed(2)}</span>
                ${originalPriceHTML}
            </div>
            <p class="modal-description">${product.description}</p>
            <div class="modal-quantity">
                <label>Quantity:</label>
                <div class="modal-qty-controls">
                    <button class="qty-btn" id="modalQtyMinus">-</button>
                    <span id="modalQty">1</span>
                    <button class="qty-btn" id="modalQtyPlus">+</button>
                </div>
            </div>
            <button class="btn btn-primary btn-block" id="modalAddToCart" data-product-id="${product.id}">
                <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
        </div>
    `;

    // Quantity controls
    let quantity = 1;
    const qtyDisplay = document.getElementById('modalQty');
    document.getElementById('modalQtyMinus').addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            qtyDisplay.textContent = quantity;
        }
    });
    document.getElementById('modalQtyPlus').addEventListener('click', () => {
        quantity++;
        qtyDisplay.textContent = quantity;
    });

    // Add to cart button
    document.getElementById('modalAddToCart').addEventListener('click', () => {
        addToCart(product.id);
        // Add multiple if quantity > 1
        for (let i = 1; i < quantity; i++) {
            cart.addItem(product.id);
        }
        closeModalHandler();
    });

    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModalHandler() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Filter Functions =====
function handleCategoryFilter() {
    currentCategory = categoryFilter.value;
    displayedProducts = 8;
    renderProducts();
}

function handleSortFilter() {
    currentSort = sortFilter.value;
    renderProducts();
}

function handleSearch() {
    const query = searchInput.value.trim();
    if (query.length === 0) {
        renderProducts();
        return;
    }

    const results = searchProducts(query);
    const sortedResults = sortProducts(results, currentSort);
    
    productsGrid.innerHTML = sortedResults.map(product => createProductCard(product)).join('');
    
    // Re-add event listeners
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.productId);
            addToCart(productId);
        });
    });

    loadMoreBtn.style.display = 'none';
}

// ===== Load More =====
function handleLoadMore() {
    displayedProducts += 4;
    renderProducts();
}

// ===== Mobile Menu =====
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
}

// ===== Form Handlers =====
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    showToast(`Thank you for subscribing with ${email}!`);
    e.target.reset();
}

function handleContactSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    showToast('Thank you for your message! We will get back to you soon.');
    e.target.reset();
}

// ===== Utility Functions =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerOffset = 80;
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const toastIcon = toast.querySelector('i');

    toastMessage.textContent = message;
    
    if (type === 'error') {
        toastIcon.className = 'fas fa-exclamation-circle';
        toastIcon.style.color = '#ef4444';
    } else {
        toastIcon.className = 'fas fa-check-circle';
        toastIcon.style.color = '#10b981';
    }

    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                scrollToSection(href.substring(1));
            }
        }
    });
});