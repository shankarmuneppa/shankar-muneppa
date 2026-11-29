// Shopping Cart

let cart = [];

const cartItems = document.getElementById("cartItems");

// Add products to cart

document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(
            item => item.name === name
        );
        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name,
                price,
                quantity: 1
            });
        }
        displayCart();
    });
});

// Display Cart

function displayCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

    cartItems.innerHTML += 
    <div class="cart-item">
        <span>${item.name}</span>
        <span>${item.price}</span>
        <span>Qty: ${item.quantity}</span>
        <button class="remove-btn"
            onClick="removeItem(${index})">Remove</button>
    </div>
    });
document.getElementById("totalPrice").textContent = total;
document.getElementById("cartCount").textContent = count;

}

// Remove Product

function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

// Search Products

const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", filterProducts);

// Category Filter

document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.category;

        filterProducts(category);
    });
});

// Filter Products

let selectedCategory = "all";

function filterProducts(category = selectedCategory) {
    selectedCategory = category;

    const searchValue = searchInput.value.toLowerCase();
    const products = document.querySelectorAll(".product-card");

    let visibleCount = 0;
    products.forEach(product => {
        const name = product.querySelector("h3").textContent.toLowerCase();
        const productCategory = product.dataset.category;
        const matchesSearch = name.includes(searchValue);

        const matchesCategory = category === "all" || productCategory === category;
        if (matchesSearch && matchesCategory) {
            product.computedStyleMap.display = "block";
            visibleCount++;
        } else {
            product.computedStyleMap.display = "none";
        }
    });
    document.getElementById("noProducts").hidden = visibleCount !== 0;
}