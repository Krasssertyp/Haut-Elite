// Warenkorb aus localStorage laden oder neu anlegen
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Warenkorb speichern
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Produkt hinzufügen
function addToCart(product) {
  let item = cart.find(p =>
    p.id === product.id &&
    p.size === product.size &&
    p.color === product.color
  );
  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  updateCart();
}

// Produkt entfernen
function removeItem(id, size, color) {
  cart = cart.filter(p => !(p.id === id && p.size === size && p.color === color));
  saveCart();
  updateCart();
}

// Menge ändern
function changeQuantity(id, size, color, delta) {
  let item = cart.find(p => p.id === id && p.size === size && p.color === color);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeItem(id, size, color);
      return;
    }
  }
  saveCart();
  updateCart();
}

// Warenkorb komplett leeren
function clearCart() {
  cart = [];
  saveCart();
  updateCart();
}

// Warenkorb aktualisieren (Anzeige)
function updateCart() {
  // Anzahl aktualisieren
  let count = cart.reduce((sum, p) => sum + p.quantity, 0);
  const countEl = document.getElementById("cart-count");
  if (countEl) countEl.innerText = count;

  // Items rendern
  let container = document.getElementById("cart-items");
  if (!container) return;

  container.innerHTML = "";
  if (cart.length === 0) {
    container.innerHTML = "<p>Warenkorb ist leer.</p>";
    const totalEl = document.getElementById("cart-total");
    if (totalEl) totalEl.innerText = "Summe: 0,00 €";
    return;
  }

  cart.forEach(item => {
    container.innerHTML += `
      <div class="cart-item">
        <div class="cart-details">
          ${item.name}
          ${item.size ? " – Größe: " + item.size : ""}
          ${item.color ? ", Farbe: " + item.color : ""}
          ${item.realprice
        ? "(<span class='price-hinweis'>Vor Ort zu zahlen</span>)"
        : "(<span class='price'>" + item.price.toFixed(2) + " €</span>)"

      }
        </div>
        <div class="cart-controls">
        <span class="minus" onclick="changeQuantity(${item.id}, ${JSON.stringify(item.size)}, ${JSON.stringify(item.color)}, -1)">−</span>
        <span class="quantity">${item.quantity}</span>
        <span class="plus" onclick="changeQuantity(${item.id}, ${JSON.stringify(item.size)}, ${JSON.stringify(item.color)}, 1)">+</span>
        <span class="trash" onclick="removeItem(${item.id}, ${JSON.stringify(item.size)}, ${JSON.stringify(item.color)})">✕</span>
        </div>

      </div>
    `;
  });

  let total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const totalEl = document.getElementById("cart-total");
  if (totalEl) totalEl.innerText = "Summe: " + total.toFixed(2) + " €";
}

// Warenkorb-Popup ein-/ausblenden
function toggleCart() {
  let popup = document.getElementById("cart-popup");
  if (!popup) return;
  popup.style.display = popup.style.display === "block" ? "none" : "block";
}

// Kasse
function checkout() {
  if (cart.length === 0) {
    return;
  }
  window.location.href = "neuekasse.html";
}

// Initial laden
updateCart();
