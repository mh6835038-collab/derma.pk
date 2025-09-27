// Slider functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
}

function changeSlide(direction) {
    currentSlide += direction;
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    showSlide(currentSlide);
}

function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

// Auto-slide every 5 seconds
setInterval(() => {
    changeSlide(1);
}, 5000);

// Countdown timer
function updateCountdown() {
    const hours = document.getElementById('hours');
    const minutes = document.getElementById('minutes');
    const seconds = document.getElementById('seconds');
    
    let timeLeft = {
        hours: parseInt(hours.textContent),
        minutes: parseInt(minutes.textContent),
        seconds: parseInt(seconds.textContent)
    };
    
    if (timeLeft.seconds > 0) {
        timeLeft.seconds--;
    } else if (timeLeft.minutes > 0) {
        timeLeft.minutes--;
        timeLeft.seconds = 59;
    } else if (timeLeft.hours > 0) {
        timeLeft.hours--;
        timeLeft.minutes = 59;
        timeLeft.seconds = 59;
    }
    
    hours.textContent = String(timeLeft.hours).padStart(2, '0');
    minutes.textContent = String(timeLeft.minutes).padStart(2, '0');
    seconds.textContent = String(timeLeft.seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);

// Accurate Medical Categories with proper pharmaceutical imagery
const categories = [
    { name: "Whitening & Brightening", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center&q=80" },
    { name: "Serums and Treatments", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&h=300&fit=crop&crop=center&q=80" },
    { name: "Acne and Oil Control", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop&crop=center&q=80" },
    { name: "Cosmetics", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop&crop=center&q=80" },
    { name: "Hair Care", image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=300&h=300&fit=crop&crop=center&q=80" },
    { name: "Medicines", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center&q=80" },
    { name: "SunBlock & SPF", image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=300&h=300&fit=crop&crop=center&q=80" },
    { name: "Moisturizers & Lotions", image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&h=300&fit=crop&crop=center&q=80" },
    { name: "Face Wash & Cleansers", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center&q=80" },
    { name: "Anti-Aging", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&h=300&fit=crop&crop=center&q=80" },
    { name: "Body Care", image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&h=300&fit=crop&crop=center&q=80" },
    { name: "Hair Loss Treatment", image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=300&h=300&fit=crop&crop=center&q=80" }
];

function renderCategories() {
    const grid = document.getElementById('categories-grid');
    grid.innerHTML = categories.map(category => `
        <a href="#" class="category-card">
            <div class="category-image">
                <picture>
                    <source media="(min-width: 768px)" srcset="${category.image.replace('300', '400')}">
                    <img src="${category.image}" alt="${category.name}" loading="lazy">
                </picture>
            </div>
            <h3 class="category-name">${category.name}</h3>
        </a>
    `).join('');
}

// Medical Products with accurate pharmaceutical imagery
const products = [
    {
        name: "ASCORB C BRIGHTENING CONCENTRATE 30ml",
        price: 1995,
        originalPrice: 2500,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop&crop=center&q=80",
        brand: "Invoke Pharmaceuticals",
        rating: 4.5,
        reviewCount: 128,
        isOnSale: true
    },
    {
        name: "SUNLANCE SEBUM CONTROL SUNBLOCK GEL SPF 60",
        price: 999,
        originalPrice: 1299,
        image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=400&fit=crop&crop=center&q=80",
        brand: "Invoke Pharmaceuticals",
        rating: 4.8,
        reviewCount: 203,
        isOnSale: true
    },
    {
        name: "MISTT HYDRO BOOST MOISTURIZING WATER GEL 65g",
        price: 1060,
        image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop&crop=center&q=80",
        brand: "Invoke Pharmaceuticals",
        rating: 4.3,
        reviewCount: 89,
        isOnSale: false
    },
    {
        name: "FLORAL FACE WASH GENTLE CLEANSER 150ml",
        price: 750,
        originalPrice: 950,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center&q=80",
        brand: "Invoke Pharmaceuticals",
        rating: 4.6,
        reviewCount: 156,
        isOnSale: true
    },
    {
        name: "RETINOL NIGHT SERUM ANTI-AGING 30ml",
        price: 2200,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop&crop=center&q=80",
        brand: "Invoke Pharmaceuticals",
        rating: 4.7,
        reviewCount: 94,
        isOnSale: false
    },
    {
        name: "NIACINAMIDE PORE MINIMIZING TONER 200ml",
        price: 1350,
        originalPrice: 1600,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop&crop=center&q=80",
        brand: "Invoke Pharmaceuticals",
        rating: 4.4,
        reviewCount: 167,
        isOnSale: true
    },
    {
        name: "HYALURONIC ACID SERUM HYDRATING 50ml",
        price: 1800,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop&crop=center&q=80",
        brand: "Invoke Pharmaceuticals",
        rating: 4.9,
        reviewCount: 284,
        isOnSale: false
    },
    {
        name: "PEPTIDE ANTI-WRINKLE CREAM 50g",
        price: 2800,
        originalPrice: 3200,
        image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop&crop=center&q=80",
        brand: "Invoke Pharmaceuticals",
        rating: 4.2,
        reviewCount: 76,
        isOnSale: true
    }
];

function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = products.map(product => {
        const discountPercent = product.originalPrice ? 
            Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
        
        return `
            <div class="product-card">
                <div class="product-image">
                    <picture>
                        <source media="(min-width: 768px)" srcset="${product.image.replace('400', '500')}">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                    </picture>
                    ${product.isOnSale && discountPercent > 0 ? 
                        `<div class="sale-badge">-${discountPercent}%</div>` : ''
                    }
                    <button class="wishlist-btn">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
                <div class="product-info">
                    <p class="product-brand">${product.brand}</p>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        ${Array(5).fill().map((_, i) => 
                            `<i class="fa${i < Math.floor(product.rating) ? 's' : 'r'} fa-star"></i>`
                        ).join('')}
                        <span class="review-count">(${product.reviewCount})</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">Rs.${product.price.toLocaleString()}</span>
                        ${product.originalPrice ? 
                            `<span class="original-price">Rs.${product.originalPrice.toLocaleString()}</span>` : ''
                        }
                    </div>
                    <button class="btn btn-primary add-to-cart">
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    renderCategories();
    renderProducts();
});

// Add some interactive features
document.addEventListener('click', function(e) {
    if (e.target.matches('.add-to-cart')) {
        e.target.innerHTML = '<i class="fas fa-check"></i> Added!';
        e.target.disabled = true;
        setTimeout(() => {
            e.target.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
            e.target.disabled = false;
        }, 2000);
    }
    
    if (e.target.matches('.wishlist-btn') || e.target.closest('.wishlist-btn')) {
        const btn = e.target.matches('.wishlist-btn') ? e.target : e.target.closest('.wishlist-btn');
        const icon = btn.querySelector('i');
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            icon.style.color = '#dc2626';
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            icon.style.color = '';
        }
    }
}); 