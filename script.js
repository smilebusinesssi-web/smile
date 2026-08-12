// Sample Ebook Database Array
const BOOKS = [
    { id: 1, title: "The Power of a Smile", author: "Dr. Miles Joy", price: 9.99, emoji: "📚" },
    { id: 2, title: "Coding with Happiness", author: "Dev Happy", price: 14.99, emoji: "💻" },
    { id: 3, title: "Positivity Architecture", author: "Anna Hope", price: 11.49, emoji: "🌱" },
    { id: 4, title: "Digital Joyride", author: "Leo Spark", price: 7.99, emoji: "🚀" },
    { id: 5, title: "Mindset Shifts 101", author: "Sophia Clear", price: 12.99, emoji: "🧠" },
    { id: 6, title: "The Creative Engine", author: "Marcus Craft", price: 8.50, emoji: "🎨" }
];

let cart = JSON.parse(localStorage.getItem('smile_cart')) || [];

// Render Books Grid View
function renderBooks(bookList) {
    const grid = document.getElementById('book-grid');
    grid.innerHTML = '';

    if(bookList.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #888;">No books match your search criteria.</p>';
        return;
    }

    bookList.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <div>
                <div class="book-cover-placeholder">${book.emoji}</div>
                <div class="book-title">${book.title}</div>
                <div class="book-author">By ${book.author}</div>
            </div>
            <div class="book-footer">
                <div class="price">$${book.price.toFixed(2)}</div>
                <button class="add-btn" onclick="addToCart(${book.id})">Add</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Search Filter Logic
function filterBooks() {
    const query = document.getElementById('search-bar').value.toLowerCase();
    const filtered = BOOKS.filter(book => 
        book.title.toLowerCase().includes(query) || 
        book.author.toLowerCase().includes(query)
    );
    renderBooks(filtered);
}

// Cart Drawer Open/Close Toggling
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}

// Add Item To Shopping Basket array
function addToCart(bookId) {
    const book = BOOKS.find(b => b.id === bookId);
    const existingItem = cart.find(item => item.id === bookId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...book, quantity: 1 });
    }
    
    updateCartUI();
}

// Remove Single Item Entity from Basket
function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    updateCartUI();
}

// Keep Counter, Price Totalization & Cache Store Synced
function updateCartUI() {
    localStorage.setItem('smile_cart', JSON.stringify(cart));
    
    // Count Badge and Drawer Container elements
    const countSpan = document.getElementById('cart-count');
    const itemsContainer = document.getElementById('cart-items');
    const totalSpan = document.getElementById('cart-total');
    
    let totalCount = 0;
    let totalPrice = 0;
    itemsContainer.innerHTML = '';

    cart.forEach(item => {
        totalCount += item.quantity;
        totalPrice += item.price * item.quantity;

        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <div>
                <div style="font-weight:600;">${item.title}</div>
                <div style="font-size:0.85rem; color:#666;">$${item.price.toFixed(2)} x ${item.quantity}</div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        itemsContainer.appendChild(row);
    });

    countSpan.textContent = totalCount;
    totalSpan.textContent = totalPrice.toFixed(2);
}

// Clear Checkout action mock execution
function checkout() {
    if(cart.length === 0) return alert('Your shopping cart is empty!');
    alert('Thank you for your order! Your digital files are ready for delivery.');
    cart = [];
    updateCartUI();
    toggleCart();
}

// Initialize System on Windows lifecycle mount
window.onload = () => {
    renderBooks(BOOKS);
    updateCartUI();
};
// Default Fallback Ebook Database Array
const DEFAULT_BOOKS = [
    { id: 1, title: "The Power of a Smile", author: "Dr. Miles Joy", price: 9.99, emoji: "📚" },
    { id: 2, title: "Coding with Happiness", author: "Dev Happy", price: 14.99, emoji: "💻" },
    { id: 3, title: "Positivity Architecture", author: "Anna Hope", price: 11.49, emoji: "🌱" },
    { id: 4, title: "Digital Joyride", author: "Leo Spark", price: 7.99, emoji: "🚀" },
    { id: 5, title: "Mindset Shifts 101", author: "Sophia Clear", price: 12.99, emoji: "🧠" },
    { id: 6, title: "The Creative Engine", author: "Marcus Craft", price: 8.50, emoji: "🎨" }
];

// Load books from local storage if they exist; otherwise use default books
let BOOKS = JSON.parse(localStorage.getItem('smile_catalog')) || DEFAULT_BOOKS;
let cart = JSON.parse(localStorage.getItem('smile_cart')) || [];

// Process submission form event values to inject a new product profile
function handleFormSubmit(event) {
    event.preventDefault();

    const title = document.getElementById('form-title').value;
    const author = document.getElementById('form-author').value;
    const price = parseFloat(document.getElementById('form-price').value);
    const emoji = document.getElementById('form-emoji').value;

    // Build unique ID item payload structure
    const newBook = {
        id: Date.now(), // Generate a unique numeric timestamp key id
        title: title,
        author: author,
        price: price,
        emoji: emoji
    };

    // Update state memory references and commit records persistent write arrays
    BOOKS.push(newBook);
    localStorage.setItem('smile_catalog', JSON.stringify(BOOKS));

    // Refresh UI render frames instantly
    renderBooks(BOOKS);

    // Reset layout fields to clear form input text lines
    document.getElementById('add-book-form').reset();
}

// Modify your window.onload module hook to cache defaults gracefully if empty
window.onload = () => {
    if (!localStorage.getItem('smile_catalog')) {
        localStorage.setItem('smile_catalog', JSON.stringify(DEFAULT_BOOKS));
    }
    renderBooks(BOOKS);
    updateCartUI();
};

/* Keep all the other remaining functions (renderBooks, filterBooks, addToCart, etc.) exactly the same as before */
