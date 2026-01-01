// Warenkorb aus localStorage laden
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Warenkorb anzeigen
function renderCart() {
  let cartItemsDiv = document.getElementById("cart-items");
  cartItemsDiv.innerHTML = "";
  cart.forEach(item => {
    let div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <strong>${item.name}</strong><br>
        Größe: ${item.size}, Farbe: ${item.color}<br>
        Menge: ${item.quantity} × ${item.price.toFixed(2)} €
      </div>
    `;
    cartItemsDiv.appendChild(div);
  });
  updateTotalWithShipping();
}

// Zwischensumme berechnen
function calculateTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// Kreditkartenformatierung
document.getElementById("creditCard").addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, "").substring(0, 16);
  let formatted = value.match(/.{1,4}/g)?.join(" ") || "";
  e.target.value = formatted;
});

// Validierung
function isValidCreditCard(number) {
  let clean = number.replace(/\s+/g, "");
  return /^\d{16}$/.test(clean);
}
function isValidExpiry(expiry) {
  return /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
}
function isValidCVV(cvv) {
  return /^\d{3}$/.test(cvv);
}

// Versandkosten
function getShippingCost(speed) {
  switch (speed) {
    case "standard": return 20;
    case "express": return 30;
    case "ich bin Reich & Schön Versand": return 89.99;
    default: return 0;
  }
}

// Live-Update der Gesamtsumme
function updateTotalWithShipping() {
  let subtotal = calculateTotal();
  let shippingSpeed = document.getElementById("shippingSpeed").value;
  let shippingCost = getShippingCost(shippingSpeed);
  let total = subtotal + shippingCost;

  document.getElementById("cart-total").innerText =
    `Zwischensumme: ${subtotal.toFixed(2)} € | Versand: ${shippingCost.toFixed(2)} € | Gesamt: ${total.toFixed(2)} €`;
}

// Event-Listener für Versandoptionen
document.getElementById("shippingSpeed").addEventListener("change", updateTotalWithShipping);

// Checkout-Button
document.getElementById("checkout").addEventListener("click", () => {
  let subtotal = calculateTotal();
  let provider = document.getElementById("paymentProvider").value;
  let creditCard = document.getElementById("creditCard").value;
  let expiry = document.getElementById("expiry").value;
  let cvv = document.getElementById("cvv").value;

  let shippingProvider = document.getElementById("shippingProvider").value;
  let shippingSpeed = document.getElementById("shippingSpeed").value;
  let address = document.getElementById("address").value;
  let city = document.getElementById("city").value;
  let zip = document.getElementById("zip").value;
  let country = document.getElementById("country").value;

  if (!provider || !isValidCreditCard(creditCard) || !isValidExpiry(expiry) || !isValidCVV(cvv)) {
    return;
  }
  if (!shippingProvider || !shippingSpeed || !address || !city || !zip || !country) {
    return;
  }

  let shippingCost = getShippingCost(shippingSpeed);
  let total = (subtotal + shippingCost).toFixed(2);

  let orderNumber = "ORD-" + Math.floor(Math.random() * 1000000);

  document.getElementById("cart-section").style.display = "none";
  document.getElementById("confirmation-section").style.display = "block";

  document.getElementById("order-number").innerText = orderNumber;

  let confirmationItemsDiv = document.getElementById("confirmation-items");
  confirmationItemsDiv.innerHTML = "";
  cart.forEach(item => {
    let div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <strong>${item.name}</strong> – Menge: ${item.quantity} × ${item.price.toFixed(2)} €
    `;
    confirmationItemsDiv.appendChild(div);
  });

  document.getElementById("confirmation-total").innerText =
    `Zwischensumme: ${subtotal.toFixed(2)} €\nVersandkosten: ${shippingCost.toFixed(2)} €\nGesamtsumme: ${total} €`;

  document.getElementById("confirmation-shipping-provider").innerText = shippingProvider.toUpperCase();
  document.getElementById("confirmation-shipping-speed").innerText = shippingSpeed;
  document.getElementById("confirmation-address").innerText = address;
  document.getElementById("confirmation-city").innerText = city;
  document.getElementById("confirmation-zip").innerText = zip;
  document.getElementById("confirmation-country").innerText = country;

  localStorage.removeItem("cart");
});

// Initial render
renderCart();
