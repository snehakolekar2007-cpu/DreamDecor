
// DecorDream - Product Details and Shopping Cart

// Update current year
const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// VIEW DESIGN DETAILS
const detailButtons = document.querySelectorAll(".view-design-btn");

detailButtons.forEach(button => {
    button.addEventListener("click", function () {
        document.getElementById("detailTitle").textContent =
            this.dataset.title;

        document.getElementById("detailStyle").textContent =
            this.dataset.style;

        document.getElementById("detailDescription").textContent =
            this.dataset.description;

        document.getElementById("detailImage").src =
            this.dataset.image;

        const modal = new bootstrap.Modal(
            document.getElementById("designDetailsModal")
        );

        modal.show();
    });
});

// GET CART FROM LOCAL STORAGE
function getCart() {
    return JSON.parse(localStorage.getItem("decorDreamCart")) || [];
}

// SAVE CART TO LOCAL STORAGE
function saveCart(cart) {
    localStorage.setItem("decorDreamCart", JSON.stringify(cart));
}

// UPDATE CART COUNT
function updateCartCount() {
    const cart = getCart();

    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    const countElement = document.getElementById("cartCount");

    if (countElement) {
        countElement.textContent = totalItems;
    }
}

// ADD PRODUCT TO CART
const addButtons = document.querySelectorAll(".add-cart-btn");

addButtons.forEach(button => {
    button.addEventListener("click", function () {

        const id = this.dataset.id;
        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        let cart = getCart();

        const existingProduct = cart.find(item => item.id === id);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                id: id,
                name: name,
                price: price,
                quantity: 1
            });
        }

        saveCart(cart);
        updateCartCount();
        displayCart();

        alert(name + " added to your cart!");
    });
});

// DISPLAY CART PRODUCTS
function displayCart() {
    const cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";
        document.getElementById("cartTotal").textContent = "0";
        return;
    }

    let total = 0;
    cartItems.innerHTML = "";

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartRow = document.createElement("div");
        cartRow.className =
            "cart-item d-flex justify-content-between align-items-center flex-wrap gap-3 py-3 border-bottom";

        const productInfo = document.createElement("div");

        const productName = document.createElement("h6");
        productName.textContent = item.name;

        const productPrice = document.createElement("p");
        productPrice.className = "mb-0 text-muted";
        productPrice.textContent =
            "₹" + item.price.toLocaleString("en-IN") +
            " × " + item.quantity;

        productInfo.append(productName, productPrice);

        const itemTotalText = document.createElement("strong");
        itemTotalText.textContent =
            "₹" + itemTotal.toLocaleString("en-IN");

        const removeButton = document.createElement("button");
        removeButton.className = "btn btn-sm btn-outline-danger";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {
            removeFromCart(item.id);
        });

        cartRow.append(productInfo, itemTotalText, removeButton);
        cartItems.appendChild(cartRow);
    });

    document.getElementById("cartTotal").textContent =
        total.toLocaleString("en-IN");
}

// REMOVE PRODUCT FROM CART
function removeFromCart(productId) {
    let cart = getCart();

    cart = cart.filter(item => item.id !== productId);

    saveCart(cart);
    displayCart();
    updateCartCount();
}

// CLEAR ENTIRE CART
const clearCartButton = document.getElementById("clearCartBtn");

if (clearCartButton) {
    clearCartButton.addEventListener("click", function () {
        if (confirm("Are you sure you want to clear your cart?")) {
            localStorage.removeItem("decorDreamCart");
            displayCart();
            updateCartCount();
        }
    });
}

// INITIALIZE CART
updateCartCount();
displayCart();
