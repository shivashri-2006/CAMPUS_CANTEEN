
let cart = JSON.parse(
    localStorage.getItem("cart")
) || [];

function displayCart() {
    let cartList = document.getElementById("cart");
    let total = 0;

    cartList.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");

        li.textContent =
            item.name + " - ₹" + item.price;

        cartList.appendChild(li);

        total += item.price;
    });

    document.getElementById("total").textContent = total;

    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price) {
    cart.push({ name, price });
    displayCart();
}

function placeOrder() {
    if (cart.length === 0) {
        document.getElementById("message").textContent =
            "Please add food items first!";
        return;
    }

    alert("Your order has been placed successfully!");

    cart = [];
    displayCart();

    document.getElementById("message").textContent =
        "Thank you! Visit again.";
}

// Display saved cart
displayCart();

// Register Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js")
            .then(() => console.log("Service Worker Registered"))
            .catch(error => console.log(error));
    });
}
