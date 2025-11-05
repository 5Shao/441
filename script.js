// script.js
// Authentication
document.addEventListener('DOMContentLoaded', () => {
    checkLogin();
    if (document.getElementById('courses-list')) {
        loadCourses();
    }
    renderCartPreview(); // Call on load for products page
});

function checkLogin() {
    if (!localStorage.getItem('loggedIn') && window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
        window.location.href = 'index.html';
    }
}

const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('reg-username').value;
        const password = document.getElementById('reg-password').value;
        localStorage.setItem('user', JSON.stringify({ username, password }));
        document.getElementById('auth-message').textContent = 'Registered! Now login.';
    });
}

const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.username === username && user.password === password) {
            localStorage.setItem('loggedIn', 'true');
            window.location.href = 'products.html'; // Redirect to courses after login
        } else {
            document.getElementById('auth-message').textContent = 'Invalid credentials.';
        }
    });
}

function logout() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('cart');
    setTimeout(() => { window.location.href = 'index.html'; }, 2000);
}

// Courses
function loadCourses() {
    fetch('courses.json')
        .then(response => response.json())
        .then(courses => {
            const coursesList = document.getElementById('courses-list');
            courses.forEach(course => {
                const div = document.createElement('div');
                div.className = 'course';
                div.innerHTML = `
                    <img src="${course.image}" alt="${course.name}">
                    <h2>${course.name}</h2>
                    <p>${course.description}</p>
                    <p>Price: $${course.price}</p>
                    <button onclick='addToCart(${JSON.stringify(course)})'>Add to Cart</button>
                `;
                coursesList.appendChild(div);
            });
        });
}

function addToCart(course) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(course);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
    renderCartPreview(); // Update preview after adding
}

function renderCartPreview() {
    const preview = document.getElementById('cart-preview');
    if (preview) {
        preview.innerHTML = '';
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.forEach(course => {
            const div = document.createElement('div');
            div.className = 'course'; // Reuse course class for styling
            div.innerHTML = `
                <img src="${course.image}" alt="${course.name}">
                <h3>${course.name}</h3>
                <p>${course.description}</p>
                <p>Price: $${course.price}</p>
            `;
            preview.appendChild(div);
        });
    }

    const cartButton = document.getElementById('go-to-cart');
    if (cartButton) {
        cartButton.addEventListener('click', () => {
            window.location.href = 'cart.html';
        });
    }
}

// Cart
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
if (cartItems && cartTotal) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = 0;
    cart.forEach((course, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <h3>${course.name}</h3>
            <p>${course.description}</p>
            <p>Price: $${course.price}</p>
            <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
        `;
        cartItems.appendChild(div);
        total += course.price;
    });
    cartTotal.textContent = `Total: $${total}`;
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    location.reload(); // Reload to update the cart display and total
}

const confirmBtn = document.getElementById('confirm-cart');
if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
        window.location.href = 'checkout.html';
    });
}

// Checkout
const checkoutItems = document.getElementById('checkout-items');
const checkoutTotal = document.getElementById('checkout-total');
if (checkoutItems && checkoutTotal) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = 0;
    cart.forEach(course => {
        const div = document.createElement('div');
        div.className = 'checkout-item';
        div.innerHTML = `
            <h3>${course.name}</h3>
            <p>${course.description}</p>
            <p>Price: $${course.price}</p>
        `;
        checkoutItems.appendChild(div);
        total += course.price;
    });
    checkoutTotal.textContent = `Total: $${total}`;
}

const checkoutForm = document.getElementById('checkout-form');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        localStorage.removeItem('cart');
        document.getElementById('checkout-message').textContent = 'Purchase complete! (Simulated)';
    });
}