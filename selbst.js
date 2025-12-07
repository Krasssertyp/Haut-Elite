alert("Diese Webseite enthält gute Produkte")

let cartCount = 0;
let cartItems = [];

document.getElementById("cart-button").addEventListener("click", function () {
    const window = document.getElementById("cart-window");
    window.style.display = window.style.display === "block" ? "none" : "block";
});

// Funktion zum Hinzufügen eines Artikels
function addToCart(name, price) {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;

    cartItems.push({name, price});
    updateCartWindow();
}

function updateCartWindow() {
    const cartList = document.getElementById("cart-items");
    cartList.innerHTML = "";

    cartItems.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.name + " - " + item.price + "€";
        cartList.appendChild(li);
    });
}

document.getElementById("checkout-btn").addEventListener("click", function () {
});

document.getElementById("schließen").addEventListener("click", function () {
    document.getElementById("cart-window").style.display = "none";
});
