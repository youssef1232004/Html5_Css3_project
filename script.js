 function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartCount = document.getElementById("cartCount");

    if (!cartCount) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (totalItems > 0) {
      cartCount.style.display = "inline-block";
      cartCount.textContent = totalItems;
    } else {
      cartCount.style.display = "none";
    }
  }

  updateCartCount();