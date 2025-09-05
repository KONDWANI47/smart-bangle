// Hamburger Menu Functionality
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links a');

// Search functionality
const searchToggle = document.querySelector('.search-toggle');
const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('.search-input');
const searchModal = document.getElementById('searchModal');
const closeSearchModal = document.querySelector('.close-search-modal');

// Sample search data - in a real application, this would come from a server
const searchData = [
    { id: 1, title: 'Smart Bangle Pro', type: 'product', url: 'products.html#1', content: 'Premium health tracking with elegant design. Features heart rate monitoring, sleep tracking, and 7-day battery life.' },
    { id: 2, title: 'Tech Bracelet Elite', type: 'product', url: 'products.html#2', content: 'Advanced fitness tracking with style. Activity tracking, Bluetooth sync, and smart notifications.' },
    { id: 3, title: 'Smart Accessories Pack', type: 'product', url: 'products.html#3', content: 'Complete tech accessory collection with wireless earbuds, fast charging, and multi-device sync.' },
    { id: 4, title: 'Wireless Accessories', type: 'product', url: 'products.html#4', content: 'Complete wireless accessory collection with Wi-Fi enabled devices, noise cancellation, and voice assistant.' },
    { id: 5, title: 'Smart Device Integration', type: 'service', url: 'services.html#1', content: 'Seamlessly connect your smart accessories with your devices. Expert setup and integration services.' },
    { id: 6, title: 'Style Consultation', type: 'service', url: 'services.html#2', content: 'Get personalized style advice to match your tech accessories with your fashion preferences.' },
    { id: 7, title: 'Technical Support', type: 'service', url: 'services.html#3', content: '24/7 technical support and maintenance services for all your smart accessories.' },
    { id: 8, title: 'Our Story', type: 'page', url: 'about.html#story', content: 'Born from a passion for innovation and style, we began our journey in 2018 with a vision to revolutionize how people interact with technology.' },
    { id: 9, title: 'Our Founders', type: 'page', url: 'about.html#founders', content: 'Meet our visionary founders Kondwani and Mayamiko who started this journey in a small workshop.' },
    { id: 10, title: 'Contact Us', type: 'page', url: 'contact.html', content: 'Get in touch with our team. We have multiple ways for you to reach us including phone, email, and social media.' },
    { id: 11, title: 'Blog', type: 'page', url: 'blog.html', content: 'Latest news, updates, and insights from our team. Stay informed about our latest products and company news.' },
    { id: 12, title: 'Testimonials', type: 'page', url: 'testimonials.html', content: 'Hear what our valued customers have to say about our products and services.' },
    { id: 13, title: 'Sport Bracelet Pro', type: 'product', url: 'products.html#7', content: 'Professional fitness tracking bracelet with advanced sensors and long battery life.' },
    { id: 14, title: 'Smart Watch Elite', type: 'product', url: 'products.html#8', content: 'Premium smartwatch with advanced features including GPS, music storage, and health monitoring.' },
    { id: 15, title: 'Tech Education', type: 'service', url: 'services.html#4', content: 'Learn how to make the most of your smart accessories with our comprehensive training programs.' },
    { id: 16, title: 'Product Customization', type: 'service', url: 'services.html#5', content: 'Create your unique smart accessory with our customization services.' }
];

// Toggle mobile search
if (searchToggle && searchForm) {
    searchToggle.addEventListener('click', (e) => {
        e.preventDefault();
        searchForm.classList.toggle('active');
        if (searchForm.classList.contains('active')) {
            searchInput.focus();
        }
    });
}

// Close search when clicking outside
document.addEventListener('click', (e) => {
    if (searchForm && searchForm.classList.contains('active') && 
        !searchForm.contains(e.target) && 
        !searchToggle.contains(e.target)) {
        searchForm.classList.remove('active');
    }
});

// Perform search function
function performSearch(query) {
    if (!query) return [];
    
    const lowerQuery = query.toLowerCase();
    return searchData.filter(item => 
        item.title.toLowerCase().includes(lowerQuery) || 
        item.content.toLowerCase().includes(lowerQuery) ||
        item.type.toLowerCase().includes(lowerQuery)
    );
}

// Display search results
function displaySearchResults(results, query) {
    const searchResultsContainer = document.querySelector('.search-results');
    if (!searchResultsContainer) return;
    
    if (results.length === 0) {
        searchResultsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No results found</h3>
                <p>We couldn't find anything matching "${query}". Try different keywords.</p>
            </div>
        `;
        return;
    }
    
    let resultsHTML = '';
    results.forEach(result => {
        resultsHTML += `
            <div class="search-result">
                <h3 class="result-title">${result.title}</h3>
                <span class="result-type">${result.type}</span>
                <p class="result-content">${result.content}</p>
                <a href="${result.url}" class="result-link">View Details →</a>
            </div>
        `;
    });
    
    searchResultsContainer.innerHTML = resultsHTML;
}

// Open search modal
function openSearchModal() {
    if (searchModal) {
        searchModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

// Close search modal
function closeSearchModalFunc() {
    if (searchModal) {
        searchModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Handle search form submission
if (searchForm && searchInput) {
    // Handle search form submission
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const query = searchInput.value.trim();
        
        if (query.length > 0) {
            const results = performSearch(query);
            displaySearchResults(results, query);
            openSearchModal();
            searchInput.value = '';
            searchForm.classList.remove('active');
        }
    });
}

// Close modal event listeners
if (closeSearchModal) {
    closeSearchModal.addEventListener('click', closeSearchModalFunc);
}

if (searchModal) {
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            closeSearchModalFunc();
        }
    });
}

// Handle ESC key to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchModal && searchModal.style.display === 'flex') {
        closeSearchModalFunc();
    }
});

// Toggle mobile menu
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        // Toggle hamburger menu
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (navLinks.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });

    // Close menu when clicking a link
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') && 
            !navLinks.contains(e.target) && 
            !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate elements when they come into view
document.querySelectorAll('.product-card, .bundle-card, .service-card, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Navbar scroll effect
// Removed scroll behavior to keep navbar visible at all times

// Cart functionality
const cartIcon = document.getElementById('cart-icon');
const cartCount = document.querySelector('.cart-count');
let cartItems = 0;

if (cartIcon) {
    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        // In a real application, this would open the cart modal
        alert(`Your cart has ${cartItems} items.\nIn a real application, this would open the shopping cart.`);
    });
}

// Function to update cart count
function updateCartCount(count) {
    if (cartCount) {
        cartItems = count;
        cartCount.textContent = count;
        cartCount.style.display = count > 0 ? 'flex' : 'none';
    }
}

// Initialize cart count
updateCartCount(0);

// Product Review System
const modal = document.getElementById('reviewModal');
const closeModal = document.querySelector('.close-modal');
const submitReviewBtn = document.getElementById('submitReview');
const ratingStars = document.querySelectorAll('.rating-input .star');

// Sample reviews data (in a real application, this would come from a database)
const reviewsData = {
    1: [
        { author: 'John D.', rating: 5, text: 'Amazing product! The quality is outstanding.', date: '2024-03-15' },
        { author: 'Sarah M.', rating: 4, text: 'Great features, but a bit pricey.', date: '2024-03-10' }
    ],
    2: [
        { author: 'Mike R.', rating: 5, text: 'Perfect for daily use!', date: '2024-03-14' },
        { author: 'Lisa K.', rating: 4, text: 'Good product, fast delivery.', date: '2024-03-08' }
    ],
    // Add more reviews for other products...
};

let currentProductId = null;
let selectedRating = 0;

// Product Categories Filtering Functionality
// Get all category buttons
const categoryButtons = document.querySelectorAll('.category-btn');
// Get all product cards
const productCards = document.querySelectorAll('.product-card');

// Add event listeners to category buttons
categoryButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Get the category filter
        const category = this.getAttribute('data-category');
        
        // Filter products
        filterProducts(category);
    });
});

// Function to filter products by category
function filterProducts(category) {
    productCards.forEach(card => {
        if (category === 'all') {
            // Show all products
            card.style.display = 'block';
        } else {
            // Get the product's category
            const productCategory = card.getAttribute('data-category');
            
            // Show/hide based on category match
            if (productCategory === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

// Open modal when clicking on a product
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
        const productId = card.dataset.productId;
        currentProductId = productId;
        
        // Update modal content
        const productImage = card.querySelector('img').src;
        const productName = card.querySelector('h3').textContent;
        const productDescription = card.querySelector('p').textContent;
        
        document.getElementById('modalProductImage').src = productImage;
        document.getElementById('modalProductName').textContent = productName;
        document.getElementById('modalProductDescription').textContent = productDescription;
        
        // Display reviews
        displayReviews(productId);
        
        // Show modal
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal functions
function closeReviewModal() {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

if (closeModal) {
    closeModal.addEventListener('click', closeReviewModal);
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (modal && e.target === modal) {
        closeReviewModal();
    }
});

// Handle ESC key to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.style.display === 'block') {
        closeReviewModal();
    }
});

// Handle star rating selection
if (ratingStars.length > 0) {
    ratingStars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            selectedRating = rating;
            
            // Update stars display
            ratingStars.forEach(s => {
                s.classList.toggle('active', parseInt(s.dataset.rating) <= rating);
            });
        });
        
        star.addEventListener('mouseover', () => {
            const rating = parseInt(star.dataset.rating);
            ratingStars.forEach(s => {
                s.classList.toggle('active', parseInt(s.dataset.rating) <= rating);
            });
        });
        
        star.addEventListener('mouseout', () => {
            ratingStars.forEach(s => {
                s.classList.toggle('active', parseInt(s.dataset.rating) <= selectedRating);
            });
        });
    });
}

// Display reviews for a product
function displayReviews(productId) {
    const reviewsList = document.getElementById('reviewsList');
    if (!reviewsList) return;
    
    reviewsList.innerHTML = '';
    
    const reviews = reviewsData[productId] || [];
    
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p>No reviews yet. Be the first to review!</p>';
        return;
    }
    
    reviews.forEach(review => {
        const reviewElement = document.createElement('div');
        reviewElement.className = 'review';
        reviewElement.innerHTML = `
            <div class="review-header">
                <span class="review-author">${review.author}</span>
                <span class="review-date">${review.date}</span>
            </div>
            <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}</div>
            <div class="review-text">${review.text}</div>
        `;
        reviewsList.appendChild(reviewElement);
    });
}

// Submit review
if (submitReviewBtn) {
    submitReviewBtn.addEventListener('click', () => {
        const reviewText = document.getElementById('reviewText')?.value.trim();
        
        if (!selectedRating) {
            alert('Please select a rating');
            return;
        }
        
        if (!reviewText) {
            alert('Please write a review');
            return;
        }
        
        // In a real application, this would send the review to a server
        const newReview = {
            author: 'You',
            rating: selectedRating,
            text: reviewText,
            date: new Date().toISOString().split('T')[0]
        };
        
        if (!reviewsData[currentProductId]) {
            reviewsData[currentProductId] = [];
        }
        
        reviewsData[currentProductId].unshift(newReview);
        displayReviews(currentProductId);
        
        // Reset form
        if (document.getElementById('reviewText')) {
            document.getElementById('reviewText').value = '';
        }
        selectedRating = 0;
        ratingStars.forEach(star => star.classList.remove('active'));
        
        // Update product card rating
        updateProductRating(currentProductId);
    });
}

// Update product card rating
function updateProductRating(productId) {
    const productCard = document.querySelector(`[data-product-id="${productId}"]`);
    const reviews = reviewsData[productId] || [];
    
    if (reviews.length > 0 && productCard) {
        const averageRating = Math.round(reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length);
        const starsElement = productCard.querySelector('.stars');
        const reviewCountElement = productCard.querySelector('.review-count');
        
        if (starsElement) {
            starsElement.textContent = '★'.repeat(averageRating) + '☆'.repeat(5-averageRating);
        }
        if (reviewCountElement) {
            reviewCountElement.textContent = `(${reviews.length} reviews)`;
        }
    }
} 

// Newsletter Signup Form
const newsletterForm = document.getElementById('newsletterForm');
const newsletterConfirmation = document.getElementById('newsletterConfirmation');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('newsletterEmail')?.value;
        
        if (!email) return;
        
        // In a real application, you would send this to your server
        // For now, we'll just show the confirmation message
        console.log('Newsletter signup for:', email);
        
        // Show confirmation message
        newsletterForm.style.display = 'none';
        if (newsletterConfirmation) {
            newsletterConfirmation.style.display = 'block';
        }
    });
}

// FAQ Accordion Functionality
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't already open
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Payment Gateway Integration
// Function to handle the purchase process
function handlePurchase(productId, productName, productPrice) {
    // For demonstration purposes, we'll show a confirmation and open the payment modal
    const confirmation = confirm(`Proceed to purchase for ${productName} - Price: MK${parseInt(productPrice).toLocaleString()}?`);
    
    if (confirmation) {
        // We'll add the item to cart and open the payment modal
        // Add item to cart
        addToCart(productId, productName, parseInt(productPrice));
        
        // Open payment modal directly
        openPaymentModal();
    }
}

// Function to handle service booking
function handleServiceBooking(serviceId, serviceName, servicePrice) {
    // For demonstration purposes, we'll show a confirmation and open the payment modal
    const confirmation = confirm(`Proceed to book ${serviceName} - Price: MK${parseInt(servicePrice).toLocaleString()}?`);
    
    if (confirmation) {
        // We'll add the service to cart and open the payment modal
        // Add service to cart with a prefix to distinguish from products
        addToCart(`service-${serviceId}`, serviceName, parseInt(servicePrice));
        
        // Open payment modal directly
        openPaymentModal();
    }
}

// Add event listeners to all buy buttons
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.buy-btn').forEach(button => {
        // Skip the submit review button which also has the buy-btn class
        if (button.id === 'submitReview') return;
        
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent triggering other events
            
            const productId = this.getAttribute('data-product-id');
            const productName = this.getAttribute('data-product-name');
            const productPrice = this.getAttribute('data-product-price');
            
            const serviceId = this.getAttribute('data-service-id');
            const serviceName = this.getAttribute('data-service-name');
            const servicePrice = this.getAttribute('data-service-price');
            
            // Check if it's a product purchase
            if (productId && productName && productPrice) {
                handlePurchase(productId, productName, productPrice);
            }
            // Check if it's a service booking
            else if (serviceId && serviceName && servicePrice) {
                handleServiceBooking(serviceId, serviceName, servicePrice);
            } else {
                // If it's a "View Details" button, let the existing modal functionality handle it
                // This is for backward compatibility
                console.log('Button without purchase or booking data clicked');
            }
        });
    });
});
    
// Handle payment form submission
const paymentForm = document.getElementById('payment-form');
if (paymentForm) {
    paymentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const address = document.getElementById('address').value;
        
        // Basic validation
        if (!name || !email || !address) {
            alert('Please fill in all required fields');
            return;
        }
        
        // In a real implementation, you would process the payment here
        // For now, we'll just show a success message and redirect
        alert(`Order placed successfully!\n\nName: ${name}\nEmail: ${email}\nAddress: ${address}\n\nThis is a demo. In a real application, your payment would be processed securely.`);
        
        // Redirect to success page
        window.location.href = 'success.html';
    });
}

// Prevent buy buttons from opening the product modal
document.querySelectorAll('.product-card .buy-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
    });
});

// Cart functionality
document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const cartIcon = document.getElementById('cart-icon');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.querySelector('.cart-count');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    
    // Payment modal elements - get the appropriate modal for the current page
    let paymentModal = document.getElementById('productsPaymentModal');
    if (!paymentModal) paymentModal = document.getElementById('indexPaymentModal');
    if (!paymentModal) paymentModal = document.getElementById('aboutPaymentModal');
    if (!paymentModal) paymentModal = document.getElementById('servicesPaymentModal');
    if (!paymentModal) paymentModal = document.getElementById('contactPaymentModal');
    if (!paymentModal) paymentModal = document.getElementById('blogPaymentModal');
    if (!paymentModal) paymentModal = document.getElementById('testimonialsPaymentModal');
    
    let closePayment = document.getElementById('closeProductsPayment');
    if (!closePayment) closePayment = document.getElementById('closeIndexPayment');
    if (!closePayment) closePayment = document.getElementById('closeAboutPayment');
    if (!closePayment) closePayment = document.getElementById('closeServicesPayment');
    if (!closePayment) closePayment = document.getElementById('closeContactPayment');
    if (!closePayment) closePayment = document.getElementById('closeBlogPayment');
    if (!closePayment) closePayment = document.getElementById('closeTestimonialsPayment');
    
    const paymentOptions = document.querySelectorAll('.payment-option');
    
    let completePaymentBtn = document.getElementById('completeProductsPaymentBtn');
    if (!completePaymentBtn) completePaymentBtn = document.getElementById('completeIndexPaymentBtn');
    if (!completePaymentBtn) completePaymentBtn = document.getElementById('completeAboutPaymentBtn');
    if (!completePaymentBtn) completePaymentBtn = document.getElementById('completeServicesPaymentBtn');
    if (!completePaymentBtn) completePaymentBtn = document.getElementById('completeContactPaymentBtn');
    if (!completePaymentBtn) completePaymentBtn = document.getElementById('completeBlogPaymentBtn');
    if (!completePaymentBtn) completePaymentBtn = document.getElementById('completeTestimonialsPaymentBtn');
    
    // Load cart from localStorage if available
    let cart = [];
    if (localStorage.getItem('cart')) {
        cart = JSON.parse(localStorage.getItem('cart'));
    }
    
    // Initialize cart count on page load
    updateCartDisplay();
    
    // Add event listeners to buy buttons
    document.querySelectorAll('.buy-btn').forEach(button => {
        // Skip the submit review button which also has the buy-btn class
        if (button.id === 'submitReview') return;
        
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent triggering other events
            
            const productId = this.getAttribute('data-product-id');
            const productName = this.getAttribute('data-product-name');
            const productPrice = parseFloat(this.getAttribute('data-product-price'));
            
            const serviceId = this.getAttribute('data-service-id');
            const serviceName = this.getAttribute('data-service-name');
            const servicePrice = parseFloat(this.getAttribute('data-service-price'));
            
            // Check if it's a product purchase
            if (productId && productName && productPrice) {
                addToCart(productId, productName, productPrice);
            }
            // Check if it's a service booking
            else if (serviceId && serviceName && servicePrice) {
                // Add service to cart with a prefix to distinguish from products
                addToCart(`service-${serviceId}`, serviceName, servicePrice);
            }
        });
    });
    
    // Open cart modal when cart icon is clicked
    if (cartIcon) {
        cartIcon.addEventListener('click', function(e) {
            e.preventDefault();
            if (cartModal) {
                cartModal.style.display = 'block';
                document.body.style.overflow = 'hidden';
                
                // Update cart display when opening
                if (localStorage.getItem('cart')) {
                    cart = JSON.parse(localStorage.getItem('cart'));
                }
                updateCartDisplay();
            }
        });
    }
    
    // Close cart modal when close button is clicked
    if (closeCart) {
        closeCart.addEventListener('click', function() {
            if (cartModal) {
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Close cart modal when clicking outside
    window.addEventListener('click', function(e) {
        if (cartModal && e.target === cartModal) {
            cartModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Checkout button functionality
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                showNotification('Your cart is empty!', 'warning');
                return;
            }
            
            // Close cart modal
            if (cartModal) {
                cartModal.style.display = 'none';
            }
            
            // Open payment modal
            openPaymentModal();
        });
    }
    
    // Function to update cart display
    function updateCartDisplay() {
        // Update cart count with animation
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        if (cartCount) {
            cartCount.textContent = totalItems;
            
            // Add animation effect when cart count changes
            if (totalItems > 0) {
                cartCount.style.display = 'flex';
                cartCount.style.animation = 'none';
                setTimeout(() => {
                    cartCount.style.animation = 'pulse 0.5s';
                }, 10);
            } else {
                cartCount.style.display = 'none';
            }
        }
        
        // Show/hide empty cart message
        if (emptyCartMessage) {
            if (cart.length === 0) {
                emptyCartMessage.style.display = 'block';
                if (checkoutBtn) {
                    checkoutBtn.disabled = true;
                    checkoutBtn.style.opacity = '0.6';
                }
            } else {
                emptyCartMessage.style.display = 'none';
                if (checkoutBtn) {
                    checkoutBtn.disabled = false;
                    checkoutBtn.style.opacity = '1';
                }
            }
        }
        
        // Clear cart items container
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = '';
        }
        
        // Add items to cart display
        let total = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            if (cartItemsContainer) {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <img src="${getProductImage(item.id)}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <div class="cart-item-header">
                            <h3 class="cart-item-name">${item.name}</h3>
                            <div class="cart-item-price">MK${itemTotal.toLocaleString()}</div>
                        </div>
                        <div class="cart-item-controls">
                            <div class="quantity-control">
                                <button class="quantity-btn decrease-btn" data-id="${item.id}">-</button>
                                <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                                <button class="quantity-btn increase-btn" data-id="${item.id}">+</button>
                            </div>
                            <button class="remove-btn" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItem);
            }
        });
        
        // Update total with formatting
        if (cartTotal) {
            cartTotal.innerHTML = `Total: <strong>MK${total.toLocaleString()}</strong>`;
        }
        
        // Add event listeners to quantity buttons
        document.querySelectorAll('.decrease-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                updateQuantity(id, -1);
            });
        });
        
        document.querySelectorAll('.increase-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                updateQuantity(id, 1);
            });
        });
        
        // Add event listeners to quantity inputs
        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', function() {
                const id = this.getAttribute('data-id');
                const newQuantity = parseInt(this.value);
                if (!isNaN(newQuantity) && newQuantity > 0) {
                    updateQuantity(id, 0, newQuantity);
                } else {
                    this.value = 1;
                    updateQuantity(id, 0, 1);
                }
            });
        });
        
        // Add event listeners to remove buttons
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                removeFromCart(id);
            });
        });
    }

    // Function to update item quantity with validation
    function updateQuantity(productId, change, newQuantity = null) {
        const item = cart.find(item => item.id === productId);
        if (item) {
            if (newQuantity !== null) {
                // Validate new quantity
                if (isNaN(newQuantity) || newQuantity < 1) {
                    newQuantity = 1;
                } else if (newQuantity > 99) {
                    newQuantity = 99;
                    showNotification('Maximum quantity per item is 99', 'warning');
                }
                item.quantity = parseInt(newQuantity);
            } else {
                // Apply change to existing quantity
                item.quantity += change;
                if (item.quantity < 1) item.quantity = 1;
                
                // Validate quantity is reasonable
                if (item.quantity > 99) {
                    item.quantity = 99;
                    showNotification('Maximum quantity per item is 99', 'warning');
                }
            }
            
            // Save cart to localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Update cart display
            updateCartDisplay();
            
            // Show confirmation message
            if (change > 0) {
                showNotification(`${item.name} quantity increased to ${item.quantity}`, 'success');
            } else if (change < 0) {
                showNotification(`${item.name} quantity decreased to ${item.quantity}`, 'info');
            } else {
                showNotification(`${item.name} quantity updated to ${item.quantity}`, 'info');
            }
        }
    }

    // Function to remove item from cart with confirmation
    function removeFromCart(productId) {
        const itemIndex = cart.findIndex(item => item.id === productId);
        if (itemIndex !== -1) {
            const item = cart[itemIndex];
            const confirmed = confirm(`Are you sure you want to remove ${item.name} from your cart?`);
            
            if (confirmed) {
                cart.splice(itemIndex, 1);
                
                // Save cart to localStorage
                localStorage.setItem('cart', JSON.stringify(cart));
                
                // Update cart display
                updateCartDisplay();
                
                // Show confirmation message
                showNotification(`${item.name} removed from cart`, 'warning');
            }
        }
    }

    // Function to show notification messages
    function showNotification(message, type = 'info') {
        // Remove any existing notifications
        const existingNotification = document.querySelector('.cart-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `cart-notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.padding = '15px 25px';
        notification.style.borderRadius = '12px';
        notification.style.color = 'white';
        notification.style.fontWeight = '600';
        notification.style.zIndex = '9999';
        notification.style.boxShadow = '0 6px 15px rgba(0,0,0,0.2)';
        notification.style.transform = 'translateX(150%)';
        notification.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        notification.style.display = 'flex';
        notification.style.alignItems = 'center';
        notification.style.gap = '12px';
        notification.style.maxWidth = '400px';
        
        // Set background color based on type
        switch(type) {
            case 'success':
                notification.style.background = 'linear-gradient(45deg, #27ae60, #2ecc71)';
                break;
            case 'warning':
                notification.style.background = 'linear-gradient(45deg, #f39c12, #f1c40f)';
                break;
            case 'error':
                notification.style.background = 'linear-gradient(45deg, #c0392b, #e74c3c)';
                break;
            default:
                notification.style.background = 'linear-gradient(45deg, #2980b9, #3498db)';
        }
        
        // Add to document
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Remove after delay
        setTimeout(() => {
            notification.style.transform = 'translateX(150%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 400);
        }, 3000);
    }
    
    // Helper function to get notification icon based on type
    function getNotificationIcon(type) {
        switch(type) {
            case 'success': return 'check-circle';
            case 'warning': return 'exclamation-triangle';
            case 'error': return 'exclamation-circle';
            default: return 'info-circle';
        }
    }
    
    // Payment method selection
    if (paymentOptions) {
        paymentOptions.forEach(option => {
            option.addEventListener('click', function() {
                // Remove active class from all options
                paymentOptions.forEach(opt => opt.classList.remove('active'));
                
                // Add active class to clicked option
                this.classList.add('active');
                
                // Hide all payment forms
                document.querySelectorAll('.payment-form').forEach(form => {
                    form.style.display = 'none';
                });
                
                // Show selected payment form
                const method = this.getAttribute('data-method');
                const formId = method + 'Form';
                const form = document.getElementById(formId);
                if (form) {
                    form.style.display = 'block';
                }
            });
        });
    }
    
    // Bank selection handler
    document.addEventListener('change', function(e) {
        if (e.target.id === 'bankName') {
            const bankDetails = document.getElementById('bankDetails');
            const accountNumber = document.getElementById('accountNumber');
            const branchName = document.getElementById('branchName');
            
            if (e.target.value) {
                if (bankDetails) {
                    bankDetails.style.display = 'block';
                }
                
                // Update account details based on selected bank
                const bankInfo = {
                    'national_bank': {
                        name: 'National Bank of Malawi',
                        account: '1234567890',
                        branch: 'Lilongwe Branch'
                    },
                    'standard_bank': {
                        name: 'Standard Bank Malawi',
                        account: '2345678901',
                        branch: 'City Centre Branch'
                    },
                    'fdh_bank': {
                        name: 'FDH Bank',
                        account: '3456789012',
                        branch: 'Area 25 Branch'
                    },
                    'access_bank': {
                        name: 'Access Bank',
                        account: '4567890123',
                        branch: 'Chichiri Branch'
                    },
                    'first_merchant_bank': {
                        name: 'First Merchant Bank',
                        account: '5678901234',
                        branch: 'Limbe Branch'
                    }
                };
                
                const selectedBank = bankInfo[e.target.value];
                if (selectedBank) {
                    if (accountNumber) {
                        accountNumber.textContent = selectedBank.account;
                    }
                    if (branchName) {
                        branchName.textContent = selectedBank.branch;
                    }
                }
            } else {
                if (bankDetails) {
                    bankDetails.style.display = 'none';
                }
            }
        }
    });
    
    // Close payment modal when close button is clicked
    if (closePayment) {
        closePayment.addEventListener('click', function() {
            if (paymentModal) {
                paymentModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Close payment modal when clicking outside
    window.addEventListener('click', function(e) {
        if (paymentModal && e.target === paymentModal) {
            paymentModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Complete payment button functionality
    if (completePaymentBtn) {
        completePaymentBtn.addEventListener('click', function() {
            // Get selected payment method
            const activeOption = document.querySelector('.payment-option.active');
            if (!activeOption) {
                alert('Please select a payment method');
                return;
            }
            
            const method = activeOption.getAttribute('data-method');
            
            // Validate payment method specific fields
            if (method === 'airtel') {
                const phone = document.getElementById('airtelPhone')?.value.trim();
                const recipient = document.getElementById('airtelRecipient')?.value.trim();
                const pin = document.getElementById('airtelPin')?.value.trim();
                
                if (!phone || !recipient || !pin) {
                    alert('Please enter your phone number, recipient number, and PIN');
                    return;
                }
                
                if (!/^\d{9,10}$/.test(phone)) {
                    alert('Please enter a valid Airtel phone number');
                    return;
                }
                
                if (!/^\d{9,10}$/.test(recipient)) {
                    alert('Please enter a valid recipient phone number');
                    return;
                }
            } else if (method === 'tnm') {
                const phone = document.getElementById('tnmPhone')?.value.trim();
                const recipient = document.getElementById('tnmRecipient')?.value.trim();
                const pin = document.getElementById('tnmPin')?.value.trim();
                
                if (!phone || !recipient || !pin) {
                    alert('Please enter your phone number, recipient number, and PIN');
                    return;
                }
                
                if (!/^\d{9,10}$/.test(phone)) {
                    alert('Please enter a valid TNM phone number');
                    return;
                }
                
                if (!/^\d{9,10}$/.test(recipient)) {
                    alert('Please enter a valid recipient phone number');
                    return;
                }
            } else if (method === 'bank') {
                const bankName = document.getElementById('bankName')?.value.trim();
                const reference = document.getElementById('bankReference')?.value.trim();
                
                if (!bankName) {
                    alert('Please select a bank');
                    return;
                }
                
                if (!reference) {
                    alert('Please enter the bank transaction reference');
                    return;
                }
            } else if (method === 'cash') {
                const address = document.getElementById('deliveryAddress')?.value.trim();
                
                if (!address) {
                    alert('Please enter your delivery address');
                    return;
                }
            }
            
            // Process payment (in a real implementation, this would connect to a payment gateway)
            processPayment(method);
        });
    }
    
    // Function to process payment
    function processPayment(method) {
        // Show processing message
        if (completePaymentBtn) {
            completePaymentBtn.textContent = 'Processing...';
            completePaymentBtn.disabled = true;
        }
        
        // Store cart data in localStorage for success page
        localStorage.setItem('orderData', JSON.stringify({
            items: cart,
            method: method,
            timestamp: new Date().toISOString()
        }));
        
        // Clear cart
        localStorage.removeItem('cart');
        
        // Simulate payment processing
        setTimeout(() => {
            // Reset button
            if (completePaymentBtn) {
                completePaymentBtn.textContent = 'Complete Payment';
                completePaymentBtn.disabled = false;
            }
            
            // Show success message
            alert(`Payment successful via ${getMethodDisplayName(method)}! Your order has been placed.`);
            
            // Update cart display
            updateCartDisplay();
            
            // Close payment modal
            if (paymentModal) {
                paymentModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            
            // Redirect to success page
            window.location.href = 'success.html';
        }, 2000);
    }
    
    // Function to get display name for payment method
    function getMethodDisplayName(method) {
        const methodNames = {
            'airtel': 'Airtel Money',
            'tnm': 'TNM Mpamba',
            'bank': 'Bank Transfer',
            'cash': 'Cash on Delivery'
        };
        
        return methodNames[method] || method;
    }
    
    // Function to add item to cart
    function addToCart(productId, productName, productPrice) {
        // Check if product is already in cart
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            // Increase quantity if item already exists
            existingItem.quantity += 1;
        } else {
            // Add new item to cart
            cart.push({
                id: productId,
                name: productName,
                price: productPrice,
                quantity: 1
            });
        }
        
        // Save cart to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update cart display if modal is open
        if (cartModal && cartModal.style.display === 'block') {
            updateCartDisplay();
        }
        
        // Show confirmation using notification system
        showNotification(`${productName} added to cart!`, 'success');
    }

    // Function to get product image based on product ID
    function getProductImage(productId) {
        // Check if it's a service (starts with "service-")
        if (productId && productId.startsWith && productId.startsWith('service-')) {
            // Map service IDs to image sources
            const serviceId = productId.replace('service-', '');
            const serviceImageMap = {
                '1': 'services/smart-device.jpg',
                '2': 'services/style-consultation.jpg',
                '3': 'services/technical-support.jpg',
                '4': 'services/tech-education.jpg',
                '5': 'services/customization.jpg',
                '6': 'services/warranty.jpg'
            };
            
            return serviceImageMap[serviceId] || 'logo.jpg';
        }
        
        // Map product IDs to image sources
        const imageMap = {
            '1': 'bangle 1.jpg',
            '2': 'bracets.jpg',
            '3': 'ora.jpg',
            '4': 'wireless.jpg',
            '5': 'blacets.jpg',
            '6': 'bangle 1.jpg',
            '7': 'bracets.jpg',
            '8': 'blacets.jpg',
            '9': 'bangle 1.jpg',
            '10': 'bracets.jpg',
            '11': 'blacets.jpg',
            '12': 'bangle 1.jpg'
        };
        
        return imageMap[productId] || 'logo.jpg';
    }

    // Function to open payment modal
    function openPaymentModal() {
        // Load cart from localStorage if available
        if (localStorage.getItem('cart')) {
            cart = JSON.parse(localStorage.getItem('cart'));
        }
        
        // Populate payment modal with cart data
        populatePaymentModal();
        
        // Show payment modal - get the appropriate modal for the current page
        let paymentModal = document.getElementById('productsPaymentModal');
        if (!paymentModal) paymentModal = document.getElementById('indexPaymentModal');
        if (!paymentModal) paymentModal = document.getElementById('aboutPaymentModal');
        if (!paymentModal) paymentModal = document.getElementById('servicesPaymentModal');
        if (!paymentModal) paymentModal = document.getElementById('contactPaymentModal');
        if (!paymentModal) paymentModal = document.getElementById('blogPaymentModal');
        if (!paymentModal) paymentModal = document.getElementById('testimonialsPaymentModal');
        
        if (paymentModal) {
            paymentModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }

    // Function to populate payment modal
    function populatePaymentModal() {
        // DOM elements
        const paymentOrderItems = document.getElementById('paymentOrderItems');
        const paymentTotal = document.getElementById('paymentTotal');
        
        // Clear existing order items
        if (paymentOrderItems) {
            paymentOrderItems.innerHTML = '';
        }
        
        // Add cart items to payment modal
        let total = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            if (paymentOrderItems) {
                const orderItem = document.createElement('div');
                orderItem.className = 'order-item';
                orderItem.innerHTML = `
                    <img src="${getProductImage(item.id)}" alt="${item.name}">
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <p>Quantity: ${item.quantity}</p>
                        <p class="price">MK${itemTotal.toLocaleString()}</p>
                    </div>
                `;
                paymentOrderItems.appendChild(orderItem);
            }
        });
        
        // Update total price
        if (paymentTotal) {
            paymentTotal.textContent = `MK${total.toLocaleString()}`;
        }
    }
});

// Function to toggle password visibility
function togglePassword(fieldId) {
    const passwordField = document.getElementById(fieldId);
    const toggleIcon = passwordField.nextElementSibling.querySelector('i');
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordField.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Enhanced Authentication functionality
document.addEventListener('DOMContentLoaded', function() {
    // Update navigation based on authentication status
    updateNavigationAuthStatus();
    
    // Populate profile page with user information
    populateProfilePage();
    
    // Handle registration form submission
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('registerEmail').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const termsAccepted = document.getElementById('terms').checked;
            
            // Validation
            if (!firstName || !lastName || !email || !password) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showNotification('Passwords do not match', 'error');
                return;
            }
            
            if (password.length < 6) {
                showNotification('Password must be at least 6 characters long', 'error');
                return;
            }
            
            if (!termsAccepted) {
                showNotification('Please accept the Terms and Conditions', 'error');
                return;
            }
            
            // Check if email is already registered
            let users = JSON.parse(localStorage.getItem('users')) || [];
            if (users.some(user => user.email === email)) {
                showNotification('This email is already registered', 'error');
                return;
            }
            
            // Create new user
            const newUser = {
                id: Date.now().toString(),
                firstName,
                lastName,
                email,
                phone,
                address,
                password
            };
            
            // Add to users array
            users.push(newUser);
            
            // Save to localStorage
            localStorage.setItem('users', JSON.stringify(users));
            
            // Show success message
            showNotification('Registration successful! Welcome to TechStyle Hub.', 'success');
            
            // Automatically log in the user
            const session = {
                userId: newUser.id,
                email: newUser.email,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                phone: newUser.phone,
                address: newUser.address,
                timestamp: new Date().getTime()
            };
            
            // Store session
            localStorage.setItem('userSession', JSON.stringify(session));
            
            // Update navigation
            updateNavigationAuthStatus();
            
            // Redirect to main.html after a short delay
            setTimeout(() => {
                window.location.href = 'main.html';
            }, 1500);
        });
    }
    
    // Handle login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            // Simple validation
            if (!email || !password) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // In a real application, you would send this to a server
            // For this demo, we'll just check if the user exists in localStorage
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                // Store user session with all user information
                const session = {
                    userId: user.id,
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    phone: user.phone,
                    address: user.address,
                    timestamp: new Date().getTime()
                };
                
                if (rememberMe) {
                    localStorage.setItem('userSession', JSON.stringify(session));
                } else {
                    sessionStorage.setItem('userSession', JSON.stringify(session));
                }
                
                // Show success message
                showNotification(`Welcome back, ${user.firstName}!`, 'success');
                
                // Update navigation
                updateNavigationAuthStatus();
                
                // Redirect to main.html after a short delay
                setTimeout(() => {
                    window.location.href = 'main.html';
                }, 1500);
            } else {
                showNotification('Invalid email or password. Please try again.', 'error');
            }
        });
    }
    
    // Handle profile form submission
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get user from session
            const userSession = checkUserSession();
            if (!userSession) {
                showNotification('You must be logged in to update your profile', 'error');
                return;
            }
            
            // Get updated values
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;
            
            // Validation
            if (!firstName || !lastName || !email) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            // Update user in localStorage
            let users = JSON.parse(localStorage.getItem('users')) || [];
            const userIndex = users.findIndex(u => u.email === userSession.email);
            
            if (userIndex !== -1) {
                // Check if email is being changed and if it already exists
                if (email !== userSession.email && users.some(u => u.email === email)) {
                    showNotification('This email is already registered to another account', 'error');
                    return;
                }
                
                // Update user information
                users[userIndex].firstName = firstName;
                users[userIndex].lastName = lastName;
                users[userIndex].email = email;
                users[userIndex].phone = phone;
                users[userIndex].address = address;
                
                // Save updated users array
                localStorage.setItem('users', JSON.stringify(users));
                
                // Update session
                const updatedSession = {
                    userId: users[userIndex].id,
                    email: users[userIndex].email,
                    firstName: users[userIndex].firstName,
                    lastName: users[userIndex].lastName,
                    phone: users[userIndex].phone,
                    address: users[userIndex].address,
                    timestamp: new Date().getTime()
                };
                
                // Update session storage
                if (localStorage.getItem('userSession')) {
                    localStorage.setItem('userSession', JSON.stringify(updatedSession));
                }
                if (sessionStorage.getItem('userSession')) {
                    sessionStorage.setItem('userSession', JSON.stringify(updatedSession));
                }
                
                // Update navigation with new name if it changed
                updateNavigationAuthStatus();
                
                showNotification('Profile updated successfully!', 'success');
            } else {
                showNotification('User not found', 'error');
            }
        });
    }
    
    const backToTopButton = document.getElementById('backToTop');
    
    if (backToTopButton) {
        // Show/hide back to top button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });
        
        // Scroll to top when button is clicked
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

// Function to check if user is logged in
function checkUserSession() {
    const session = sessionStorage.getItem('userSession') || localStorage.getItem('userSession');
    return session ? JSON.parse(session) : null;
}

// Function to populate profile page with user information
function populateProfilePage() {
    // Check if we're on the profile page
    if (window.location.pathname.includes('profiles.html') || 
        window.location.href.includes('profiles.html')) {
        
        const user = checkUserSession();
        if (user) {
            // Populate personal information form
            if (document.getElementById('firstName')) {
                document.getElementById('firstName').value = user.firstName || '';
            }
            if (document.getElementById('lastName')) {
                document.getElementById('lastName').value = user.lastName || '';
            }
            if (document.getElementById('email')) {
                document.getElementById('email').value = user.email || '';
            }
            if (document.getElementById('phone')) {
                document.getElementById('phone').value = user.phone || '';
            }
            if (document.getElementById('address')) {
                document.getElementById('address').value = user.address || '';
            }
            
            // Set the profile image alt text to user's name
            const profileImage = document.querySelector('.profile-image img');
            if (profileImage) {
                profileImage.alt = `${user.firstName} ${user.lastName}`;
            }
        }
    }
}

// Function to update navigation based on authentication status
function updateNavigationAuthStatus() {
    const user = checkUserSession();
    const authLink = document.getElementById('authLink');
    
    if (authLink) {
        if (user) {
            // User is logged in - show logout option
            authLink.innerHTML = `<i class="fas fa-user"></i> ${user.firstName}`;
            authLink.href = '#';
            authLink.id = 'logoutLink';
            
            // Add logout event listener
            document.getElementById('logoutLink').addEventListener('click', function(e) {
                e.preventDefault();
                logout();
            });
        } else {
            // User is not logged in - show login option
            authLink.innerHTML = 'Login';
            authLink.href = 'index.html';
            authLink.id = 'authLink';
        }
    }
}

// Function to logout user
function logout() {
    sessionStorage.removeItem('userSession');
    localStorage.removeItem('userSession');
    showNotification('You have been logged out successfully', 'info');
    
    // Update navigation
    updateNavigationAuthStatus();
    
    // Redirect to home page after a short delay
    setTimeout(() => {
        if (!window.location.href.includes('main.html')) {
            window.location.href = 'main.html';
        } else {
            location.reload();
        }
    }, 1500);
}

// Enhanced notification function
function showNotification(message, type = 'info') {
    // Remove any existing notifications
    const existingNotification = document.querySelector('.auth-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `auth-notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '12px';
    notification.style.color = 'white';
    notification.style.fontWeight = '600';
    notification.style.zIndex = '9999';
    notification.style.boxShadow = '0 6px 15px rgba(0,0,0,0.2)';
    notification.style.transform = 'translateX(150%)';
    notification.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    notification.style.display = 'flex';
    notification.style.alignItems = 'center';
    notification.style.gap = '12px';
    notification.style.maxWidth = '400px';
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.background = 'linear-gradient(45deg, #27ae60, #2ecc71)';
            break;
        case 'error':
            notification.style.background = 'linear-gradient(45deg, #c0392b, #e74c3c)';
            break;
        case 'warning':
            notification.style.background = 'linear-gradient(45deg, #f39c12, #f1c40f)';
            break;
        default:
            notification.style.background = 'linear-gradient(45deg, #2980b9, #3498db)';
    }
    
    // Add to document
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 400);
    }, 5000);
}

// Helper function to get notification icon based on type
function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// Back to Top Button Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Update navigation based on authentication status
    updateNavigationAuthStatus();
    
    // Populate profile page with user information
    populateProfilePage();
    
    const backToTopButton = document.getElementById('backToTop');
    
    if (backToTopButton) {
        // Show/hide back to top button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });
        
        // Scroll to top when button is clicked
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // FAQ Accordion Functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
});