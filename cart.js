const cartContainer = document.getElementById("cartContainer");
const cartSummary = document.getElementById("cartSummary");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* --------------- SAVE CART---------------  */
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

/*---------------  RENDER CART---------------  */
function renderCart() {
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty">
        <h2>Your cart is empty </h2>
        <p>Add some products to get started.</p>
      </div>
    `;
    cartSummary.innerHTML = "";
    return;
  }

  let subtotal = 0;

  cart.forEach((item, index) => {
    subtotal += item.price * item.quantity;

    cartContainer.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="">
        <div class="item-details">
          <div class="item-title">${item.title}</div>
          <div class="item-price">$${item.price}</div>

          <div class="quantity-controls">
            <button onclick="decreaseQuantity(${index})">-</button>
            <span>${item.quantity}</span>
            <button onclick="increaseQuantity(${index})">+</button>
          </div>

          <div class="remove-btn" onclick="removeItem(${index})">
            Remove
          </div>
        </div>
      </div>
    `;
  });

  cartSummary.innerHTML = `
    <div class="summary-row">
      <span>Subtotal</span>
      <span>$${subtotal.toFixed(2)}</span>
    </div>
    <div class="summary-row">
      <strong>Total</strong>
      <strong>$${subtotal.toFixed(2)}</strong>
    </div>
    <button class="checkout-btn">Proceed to Checkout</button>
  `;
}

/* --------------- INCREASE --------------- */
function increaseQuantity(index) {
  cart[index].quantity++;
  saveCart();
  updateCartCount();

  renderCart();
}

/*---------------  DECREASE---------------  */
function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1);
  }
  saveCart();
  updateCartCount();

  renderCart();
}

/*---------------  REMOVE---------------  */
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartCount();

  renderCart();
}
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
renderCart();
updateCartCount();
