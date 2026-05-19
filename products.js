// ===== Products Database =====
const products = [
    {
        id: 1,
        name: "Classic Cotton T-Shirt",
        category: "clothes",
        price: 29.99,
        originalPrice: 39.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        rating: 4.5,
        reviews: 128,
        badge: "Sale",
        description: "Comfortable cotton t-shirt perfect for everyday wear. Made from 100% organic cotton with a relaxed fit."
    },
    {
        id: 2,
        name: "Wireless Bluetooth Headphones",
        category: "electronics",
        price: 79.99,
        originalPrice: 129.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        rating: 4.8,
        reviews: 256,
        badge: "Hot",
        description: "Premium wireless headphones with active noise cancellation and 30-hour battery life."
    },
    {
        id: 3,
        name: "Running Sneakers Pro",
        category: "shoes",
        price: 89.99,
        originalPrice: 119.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        rating: 4.6,
        reviews: 89,
        badge: "New",
        description: "Lightweight running shoes with advanced cushioning technology for maximum comfort."
    },
    {
        id: 4,
        name: "Smart Watch Series 5",
        category: "electronics",
        price: 199.99,
        originalPrice: 249.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        rating: 4.7,
        reviews: 312,
        badge: "Sale",
        description: "Feature-packed smartwatch with health monitoring, GPS, and water resistance up to 50m."
    },
    {
        id: 5,
        name: "Leather Wallet",
        category: "clothes",
        price: 49.99,
        originalPrice: 69.99,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400",
        rating: 4.4,
        reviews: 67,
        badge: null,
        description: "Genuine leather wallet with multiple card slots and RFID protection."
    },
    {
        id: 6,
        name: "Bestseller Novel Collection",
        category: "books",
        price: 34.99,
        originalPrice: 49.99,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
        rating: 4.9,
        reviews: 445,
        badge: "Bestseller",
        description: "Collection of 5 bestselling novels from award-winning authors. Perfect for any book lover."
    },
    {
        id: 7,
        name: "Organic Coffee Beans",
        category: "food",
        price: 24.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400",
        rating: 4.8,
        reviews: 178,
        badge: "Organic",
        description: "Premium organic coffee beans, single-origin from Colombia. Medium roast with rich flavor."
    },
    {
        id: 8,
        name: "Smartphone Pro Max",
        category: "mobile",
        price: 899.99,
        originalPrice: 999.99,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
        rating: 4.9,
        reviews: 523,
        badge: "New",
        description: "Latest flagship smartphone with 6.7\" AMOLED display, 5G connectivity, and pro-grade camera system."
    },
    {
        id: 9,
        name: "Denim Jacket",
        category: "clothes",
        price: 69.99,
        originalPrice: 89.99,
        image: "https://images.unsplash.com/photo-1576995853173-7585d3eb0a11?w=400",
        rating: 4.5,
        reviews: 94,
        badge: null,
        description: "Classic denim jacket with a modern fit. Perfect for layering in any season."
    },
    {
        id: 10,
        name: "Portable Bluetooth Speaker",
        category: "electronics",
        price: 49.99,
        originalPrice: 69.99,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
        rating: 4.6,
        reviews: 167,
        badge: "Sale",
        description: "Compact waterproof speaker with 360° sound and 12-hour battery life."
    },
    {
        id: 11,
        name: "Casual Loafers",
        category: "shoes",
        price: 59.99,
        originalPrice: 79.99,
        image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400",
        rating: 4.3,
        reviews: 56,
        badge: null,
        description: "Comfortable slip-on loafers perfect for casual and semi-formal occasions."
    },
    {
        id: 12,
        name: "Cooking Masterclass Book",
        category: "books",
        price: 29.99,
        originalPrice: 39.99,
        image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400",
        rating: 4.7,
        reviews: 89,
        badge: null,
        description: "Comprehensive cookbook with over 200 recipes from professional chefs worldwide."
    },
    {
        id: 13,
        name: "Premium Tea Collection",
        category: "food",
        price: 19.99,
        originalPrice: 29.99,
        image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400",
        rating: 4.6,
        reviews: 134,
        badge: "Gift Set",
        description: "Assorted premium tea collection with 12 different flavors from around the world."
    },
    {
        id: 14,
        name: "Wireless Earbuds",
        category: "electronics",
        price: 129.99,
        originalPrice: 159.99,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
        rating: 4.7,
        reviews: 289,
        badge: "Hot",
        description: "True wireless earbuds with active noise cancellation and crystal-clear audio quality."
    },
    {
        id: 15,
        name: "Summer Dress",
        category: "clothes",
        price: 44.99,
        originalPrice: 59.99,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
        rating: 4.4,
        reviews: 76,
        badge: "New",
        description: "Light and breezy summer dress with floral pattern. Perfect for warm weather."
    },
    {
        id: 16,
        name: "Gaming Mouse RGB",
        category: "electronics",
        price: 59.99,
        originalPrice: 79.99,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
        rating: 4.8,
        reviews: 198,
        badge: "Sale",
        description: "High-precision gaming mouse with customizable RGB lighting and 16000 DPI sensor."
    },
    {
        id: 17,
        name: "High-Top Sneakers",
        category: "shoes",
        price: 74.99,
        originalPrice: 99.99,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400",
        rating: 4.5,
        reviews: 112,
        badge: null,
        description: "Classic high-top sneakers with vintage styling and modern comfort technology."
    },
    {
        id: 18,
        name: "Science Fiction Anthology",
        category: "books",
        price: 24.99,
        originalPrice: 34.99,
        image: "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?w=400",
        rating: 4.6,
        reviews: 67,
        badge: null,
        description: "Collection of 20 award-winning science fiction short stories from legendary authors."
    },
    {
        id: 19,
        name: "Gourmet Chocolate Box",
        category: "food",
        price: 39.99,
        originalPrice: 49.99,
        image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400",
        rating: 4.9,
        reviews: 234,
        badge: "Gift",
        description: "Assorted gourmet chocolates in elegant packaging. Perfect for gifting or treating yourself."
    },
    {
        id: 20,
        name: "Tablet Pro 11\"",
        category: "electronics",
        price: 549.99,
        originalPrice: 649.99,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
        rating: 4.8,
        reviews: 156,
        badge: "New",
        description: "Powerful tablet with 11\" Liquid Retina display, perfect for work and entertainment."
    },
    {
        id: 21,
        name: "Winter Hoodie",
        category: "clothes",
        price: 54.99,
        originalPrice: 69.99,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
        rating: 4.6,
        reviews: 145,
        badge: null,
        description: "Warm and cozy hoodie with fleece lining. Perfect for cold weather."
    },
    {
        id: 22,
        name: "Fitness Tracker Band",
        category: "electronics",
        price: 49.99,
        originalPrice: 69.99,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400",
        rating: 4.4,
        reviews: 278,
        badge: "Sale",
        description: "Lightweight fitness tracker with heart rate monitoring, sleep tracking, and 7-day battery."
    },
    {
        id: 23,
        name: "Oxford Dress Shoes",
        category: "shoes",
        price: 99.99,
        originalPrice: 129.99,
        image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=400",
        rating: 4.7,
        reviews: 87,
        badge: null,
        description: "Classic Oxford dress shoes made from genuine leather. Perfect for formal occasions."
    },
    {
        id: 24,
        name: "Self-Improvement Guide",
        category: "books",
        price: 18.99,
        originalPrice: 24.99,
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400",
        rating: 4.8,
        reviews: 567,
        badge: "Bestseller",
        description: "Transform your life with practical strategies for personal and professional growth."
    }
];

// ===== Deals =====
const deals = [
    {
        id: 101,
        name: "Premium Headphone Bundle",
        price: 149.99,
        originalPrice: 249.99,
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400",
        discount: 40,
        endsIn: "2 days"
    },
    {
        id: 102,
        name: "Smart Home Starter Kit",
        price: 199.99,
        originalPrice: 349.99,
        image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=400",
        discount: 43,
        endsIn: "1 day"
    },
    {
        id: 103,
        name: "Designer Watch Collection",
        price: 299.99,
        originalPrice: 499.99,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
        discount: 40,
        endsIn: "3 days"
    }
];

// ===== Export functions =====
function getProducts() {
    return products;
}

function getDeals() {
    return deals;
}

function getProductById(id) {
    return products.find(product => product.id === id);
}

function getProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(product => product.category === category);
}

function sortProducts(productsArray, sortBy) {
    const sorted = [...productsArray];
    switch (sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        default:
            return sorted;
    }
}

function searchProducts(query) {
    const lowerQuery = query.toLowerCase();
    return products.filter(product => 
        product.name.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery)
    );
}

// Generate star rating HTML
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}