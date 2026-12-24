
// Product data
let products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Shoes",
        price: 2499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 5,
        name: "Camera",
        price: 4999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 799,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    }
];

// Cart array
let cart = [];

// Display products
function displayProducts() {

    let productList = document.getElementById("product-list");

    products.forEach(function(product) {

        productList.innerHTML += `
            <div class="col-md-4 col-sm-6">
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}">

                    <h5>${product.name}</h5>

                    <p>Price: ₹${product.price}</p>

                    <button class="btn btn-primary"
                    onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    });
}

// Add product to cart
function addToCart(id) {

    let selectedProduct = products.find(function(product) {
        return product.id === id;
    });

    let existingProduct = cart.find(function(item) {
        return item.id === id;
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    displayCart();
}

// Display cart
function displayCart() {

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(function(item) {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <h6>${item.name}</h6>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div>
                    <button class="btn btn-sm btn-secondary"
                    onclick="changeQuantity(${item.id}, -1)">-</button>

                    <span>${item.quantity}</span>

                    <button class="btn btn-sm btn-secondary"
                    onclick="changeQuantity(${item.id}, 1)">+</button>

                    <button class="btn btn-sm btn-danger"
                    onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </div>

            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p class='text-center'>Your cart is empty!</p>";
    }

    document.getElementById("total-price").innerText = total;
    document.getElementById("cart-count").innerText = count;
}

// Change quantity
function changeQuantity(id, change) {

    let item = cart.find(function(product) {
        return product.id === id;
    });

    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            removeItem(id);
            return;
        }
    }

    displayCart();
}

// Remove product
function removeItem(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    displayCart();
}

// Clear cart
function clearCart() {

    cart = [];
    displayCart();
}

// Show cart
function showCart() {

    document.querySelector(".cart-section").scrollIntoView({
        behavior: "smooth"
    });
}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully!");
        clearCart();
    }
}

// Initial function calls
displayProducts();
displayCart();
