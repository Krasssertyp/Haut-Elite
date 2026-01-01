// Für alle Produkte auf der Seite
document.querySelectorAll(".produkt").forEach(produktEl => {

  // Thumbnail-Klick: Hauptbild wechseln
  const mainImage = produktEl.querySelector(".mainImage");
  if (mainImage) {
    produktEl.querySelectorAll(".thumbnails img").forEach(thumb => {
      thumb.addEventListener("click", () => {
        mainImage.src = thumb.src;
      });
    });
  }

  // Größe auswählen (nur für normale Produkte)
  produktEl.querySelectorAll(".groessen button").forEach(btn => {
    btn.addEventListener("click", () => {
      produktEl.querySelectorAll(".groessen button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // In den Warenkorb
  const addBtn = produktEl.querySelector(".addToCart");
  if (!addBtn) return;

  addBtn.addEventListener("click", () => {

    const isCustom = produktEl.classList.contains("massanfertigung");

    let size = "";
    let color = "";

    if (!isCustom) {
      const activeSizeBtn = produktEl.querySelector(".groessen button.active");
      size = activeSizeBtn ? activeSizeBtn.dataset.size || "" : "";
      const colorSelect = produktEl.querySelector(".farbe");
      color = colorSelect ? (colorSelect.value || "") : "";

      // Keine Alerts mehr – wenn was fehlt, einfach nichts tun
      if (!size || !color) {
        return;
      }
    }

    const product = {
      id: parseInt(produktEl.dataset.id),
      name: produktEl.dataset.name,
      price: parseFloat(produktEl.dataset.price),
      realprice: produktEl.dataset.realprice ? parseFloat(produktEl.dataset.realprice) : null,
      size: size,          // immer String, nie null
      color: color,        // immer String, nie null
      image: mainImage ? mainImage.src : ""
    };

    addToCart(product);
  });
});
