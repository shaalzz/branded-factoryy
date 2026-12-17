
// =========================================
// 1. Constants & Product Data
// =========================================

const WHATSAPP_NUMBER = "919876543210"; // Replace with actual business WhatsApp number

const products = [
    {
        id: 1,
        name: "Classic White Formal Shirt",
        category: "Formals",
        price: 1499,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?q=80&w=1965&auto=format&fit=crop",
        isNew: true,
        description: "A crisp white formal shirt made from premium cotton. Perfect for office wear and formal events."
    },
    {
        id: 2,
        name: "Navy Blue Slim Fit Trousers",
        category: "Formals",
        price: 1899,
        sizes: ["30", "32", "34", "36"],
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1974&auto=format&fit=crop",
        isNew: false,
        description: "Tailored slim fit trousers in a deep navy blue. Comfortable stretch fabric for all-day wear."
    },
    {
        id: 3,
        name: "Urban Denim Jacket",
        category: "Western",
        price: 2499,
        sizes: ["M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?q=80&w=2070&auto=format&fit=crop",
        isNew: true,
        description: "Rugged and stylish denim jacket. A timeless classic for your casual wardrobe."
    },
    {
        id: 4,
        name: "Casual Checkered Shirt",
        category: "Casuals",
        price: 1199,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1976&auto=format&fit=crop",
        isNew: false,
        description: "Soft cotton checkered shirt in vibrant colors. Ideal for weekend outings."
    },
    {
        id: 5,
        name: "Traditional Silk Kurta",
        category: "Ethnic",
        price: 2999,
        sizes: ["M", "L", "XL"],
        image: "img/silk.jpg",
        isNew: true,
        description: "Elegant silk kurta for festive occasions. Intricate embroidery details."
    },
    {
        id: 6,
        name: "Leather Belt",
        category: "Accessories",
        price: 899,
        sizes: ["Free Size"],
        image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=2070&auto=format&fit=crop",
        isNew: false,
        description: "Genuine leather belt with a sleek metal buckle. Durable and stylish."
    },
    {
        id: 7,
        name: "Black Tuxedo Suit",
        category: "Formals",
        price: 8999,
        sizes: ["38", "40", "42", "44"],
        image: "img/black.jpg",
        isNew: true,
        description: "Premium black tuxedo suit. The ultimate statement of luxury and class."
    },
    {
        id: 8,
        name: "Printed Summer T-Shirt",
        category: "Casuals",
        price: 699,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop",
        isNew: false,
        description: "Lightweight cotton t-shirt with cool summer prints. Breathable and soft."
    },
    {
        id: 9,
        name: "Chinos Beige",
        category: "Casuals",
        price: 1599,
        sizes: ["30", "32", "34", "36"],
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1994&auto=format&fit=crop",
        isNew: false,
        description: "Versatile beige chinos. Can be dressed up or down for any occasion."
    },
    {
        id: 10,
        name: "Sherwani Set",
        category: "Ethnic",
        price: 12999,
        sizes: ["M", "L", "XL"],
        image: "img/SHERWANI SET.jpg",
        isNew: true,
        description: "Royal sherwani set for weddings. Handcrafted with gold thread work."
    }
];


// =========================================
// 2. DOM Elements
// =========================================

const newArrivalsGrid = document.getElementById('new-arrivals-grid');
const mainProductGrid = document.getElementById('main-product-grid');
const searchInput = document.getElementById('search-input');
const filterBtns = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sort-select');
const noResultsMsg = document.getElementById('no-results');
const yearSpan = document.getElementById('year');
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const modal = document.getElementById('product-modal');
const closeModal = document.querySelector('.close-modal');
const categoryCards = document.querySelectorAll('.category-card');


// =========================================
// 3. Initialization
// =========================================

document.addEventListener('DOMContentLoaded', () => {

    renderNewArrivals();

    renderProducts(products);

    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    setupEventListeners();

});


// =========================================
// 4. Rendering Functions
// =========================================

function createProductCard(product) {

    const card = document.createElement('div');

    card.className = 'product-card';

    card.innerHTML = `
        <div class="product-img-container">

            ${product.isNew ? '<span class="badge-new">New</span>' : ''}

            <img src="${product.image}" alt="${product.name}">

            <div class="view-details-overlay" onclick="openModal(${product.id})">
                <button class="view-btn">View Details</button>
            </div>

        </div>

        <div class="product-info">

            <span class="product-category">${product.category}</span>

            <h3 class="product-title">${product.name}</h3>

            <div class="product-sizes">
                ${product.sizes.map(size => `<span class="size-pill">${size}</span>`).join('')}
            </div>

            <div class="product-price">
                ₹${product.price.toLocaleString('en-IN')}
            </div>

            <button class="btn btn-whatsapp btn-card"
                onclick="orderOnWhatsapp(${product.id})">
                Order on WhatsApp
            </button>

        </div>
    `;

    return card;
}


// Render New Arrivals

function renderNewArrivals() {

    if (!newArrivalsGrid) return;

    const newProducts = products.filter(p => p.isNew).slice(0, 4);

    newArrivalsGrid.innerHTML = '';

    newProducts.forEach(product => {

        newArrivalsGrid.appendChild(createProductCard(product));

    });

}


// Render All Products

function renderProducts(productsToRender) {

    if (!mainProductGrid || !noResultsMsg) return;

    mainProductGrid.innerHTML = '';

    if (productsToRender.length === 0) {

        noResultsMsg.classList.remove('hidden');

    } else {

        noResultsMsg.classList.add('hidden');

        productsToRender.forEach(product => {

            mainProductGrid.appendChild(createProductCard(product));

        });

    }

}


// =========================================
// 5. Filtering & Sorting
// =========================================

let currentCategory = 'All';
let currentSearch = '';
let currentSort = 'default';


function filterAndSortProducts() {

    let filtered = [...products];


    // Filter by Category

    if (currentCategory !== 'All') {

        filtered = filtered.filter(p => p.category === currentCategory);

    }


    // Filter by Search

    if (currentSearch) {

        const term = currentSearch.toLowerCase();

        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(term)
        );

    }


    // Sort Products

    if (currentSort === 'price-low') {

        filtered.sort((a, b) => a.price - b.price);

    } else if (currentSort === 'price-high') {

        filtered.sort((a, b) => b.price - a.price);

    }


    renderProducts(filtered);

}


// =========================================
// 6. Event Listeners
// =========================================

function setupEventListeners() {


    // Search

    if (searchInput) {

        searchInput.addEventListener('input', (e) => {

            currentSearch = e.target.value.trim();

            filterAndSortProducts();

        });

    }


    // Category Filter Buttons

    filterBtns.forEach(btn => {

        btn.addEventListener('click', () => {

            filterBtns.forEach(b => b.classList.remove('active'));

            btn.classList.add('active');

            currentCategory = btn.getAttribute('data-filter');

            filterAndSortProducts();

        });

    });


    // Category Cards

    categoryCards.forEach(card => {

        card.addEventListener('click', () => {

            const category = card.getAttribute('data-category');

            const productsSection = document.getElementById('products');

            if (productsSection) {

                productsSection.scrollIntoView({
                    behavior: 'smooth'
                });

            }

            currentCategory = category;

            filterBtns.forEach(btn => {

                if (btn.getAttribute('data-filter') === category) {

                    btn.classList.add('active');

                } else {

                    btn.classList.remove('active');

                }

            });

            filterAndSortProducts();

        });

    });


    // Sort Products

    if (sortSelect) {

        sortSelect.addEventListener('change', (e) => {

            currentSort = e.target.value;

            filterAndSortProducts();

        });

    }


    // Mobile Menu

    if (hamburger && mobileMenu) {

        hamburger.addEventListener('click', () => {

            mobileMenu.classList.toggle('open');

            const spans = hamburger.querySelectorAll('span');

            if (mobileMenu.classList.contains('open')) {

                spans[0].style.transform =
                    'rotate(45deg) translate(5px, 5px)';

                spans[1].style.opacity = '0';

                spans[2].style.transform =
                    'rotate(-45deg) translate(5px, -5px)';

            } else {

                spans[0].style.transform = 'none';

                spans[1].style.opacity = '1';

                spans[2].style.transform = 'none';

            }

        });

    }


    // Close Mobile Menu When Link Is Clicked

    document.querySelectorAll('.mobile-menu a').forEach(link => {

        link.addEventListener('click', () => {

            if (!mobileMenu || !hamburger) return;

            mobileMenu.classList.remove('open');

            const spans = hamburger.querySelectorAll('span');

            spans[0].style.transform = 'none';

            spans[1].style.opacity = '1';

            spans[2].style.transform = 'none';

        });

    });


    // Modal Close Button

    if (closeModal && modal) {

        closeModal.addEventListener('click', () => {

            modal.style.display = 'none';

        });

    }


    // Close Modal When Clicking Outside

    window.addEventListener('click', (e) => {

        if (modal && e.target === modal) {

            modal.style.display = 'none';

        }

    });


    // =========================================
    // Netlify Forms Submission
    // =========================================

    // IMPORTANT:
    // Do not use preventDefault() here.
    // The browser must submit the form to Netlify.
    // Netlify will process the enquiry after deployment.

}


// =========================================
// 7. Global Functions (Exposed to HTML)
// =========================================


// Open Product Modal

window.openModal = function (id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    document.getElementById('modal-image').src = product.image;

    document.getElementById('modal-category').textContent =
        product.category;

    document.getElementById('modal-title').textContent =
        product.name;

    document.getElementById('modal-price').textContent =
        `₹${product.price.toLocaleString('en-IN')}`;

    document.getElementById('modal-desc').textContent =
        product.description;


    // Display Available Sizes

    const sizesContainer =
        document.getElementById('modal-sizes-list');

    sizesContainer.innerHTML = product.sizes
        .map(size => `<div class="size-box">${size}</div>`)
        .join('');


    // Update WhatsApp Button

    const whatsappBtn =
        document.getElementById('modal-whatsapp-btn');

    whatsappBtn.onclick = (e) => {

        e.preventDefault();

        orderOnWhatsapp(id);

    };


    modal.style.display = 'flex';

};


// =========================================
// 8. WhatsApp Ordering
// =========================================

window.orderOnWhatsapp = function (id) {

    const product = products.find(p => p.id === id);

    if (!product) return;


    const text =
        `Hi, I'm interested in this product: ${product.name} - ₹${product.price}. Sizes: ${product.sizes.join(', ')}.`;


    const encodedText = encodeURIComponent(text);

    const url =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;


    window.open(url, '_blank');

};
