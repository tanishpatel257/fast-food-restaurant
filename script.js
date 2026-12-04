
let cart = [];

function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    updateCart();

    alert(name + " added to your cart!");
}

function updateCart() {
    document.getElementById("cart-count").innerText = cart.length;
}

function showCart() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "YOUR SHOPPING CART\n\n";
    let total = 0;

    cart.forEach((item, index) => {
        message += (index + 1) + ". " + item.name +
                   " - ₹" + item.price + "\n";

        total += item.price;
    });

    message += "\nTotal Amount: ₹" + total;

    alert(message);
}

function toggleMenu() {
    document.getElementById("navLinks")
        .classList.toggle("active");
}
