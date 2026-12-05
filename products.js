let cart = JSON.parse(localStorage.getItem("spawDayCart")) || [];

function updateCartBadge() {
    const cartLink = document.querySelector('a[href="cart.html"]');
    if (!cartLink) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartLink.textContent = totalItems > 0 ? `Cart (${totalItems})` : "Cart";
}

function addToCart(productName, price) {
    const existingItem = cart.find((item) => item.name === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: Number(price),
            quantity: 1
        });
    }

    localStorage.setItem("spawDayCart", JSON.stringify(cart));
    updateCartBadge();
    alert(`Added "${productName}" to cart!`);
}

updateCartBadge();