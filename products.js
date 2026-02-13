const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const priceSelect = document.getElementById("priceSelect");
const loading = document.getElementById("loading");

let products = [];
let filteredProducts = [];

async function fetchProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    products = await res.json();
    filteredProducts = products;

    populateCategories();
    renderProducts(filteredProducts);
    loading.style.display = "none";
  } catch (error) {
    loading.innerText = "Failed to load products.";
  }
}

/*--------------- RENDER PRODUCTS--------------- */

function renderProducts(data) {
  productGrid.innerHTML = "";

  if (data.length === 0) {
    productGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  data.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${product.image}" alt="">
      <div class="card-body">
        <div class="category">${product.category}</div>
        <h3>${product.title}</h3>
        <div class="price">$${product.price}</div>
        <button class="add-btn">
          <i class="fa-solid fa-cart-plus"></i> Add
        </button>
      </div>
    `;

    card
      .querySelector(".add-btn")
      .addEventListener("click", () => addToCart(product));

    productGrid.appendChild(card);
  });
}

/*--------------- ADD TO CART--------------- */

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();
}

/*--------------- POPULATE CATEGORIES--------------- */

function populateCategories() {
  const categories = [...new Set(products.map((p) => p.category))];

  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });
}

/*----------------- FILTER PRODUCTS--------------- */

function filterProducts() {
  const searchValue = searchInput.value.toLowerCase();
  const selectedCategory = categorySelect.value;
  const selectedPrice = priceSelect.value;

  filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchValue);

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    let matchesPrice = true;

    if (selectedPrice !== "all") {
      const [min, max] = selectedPrice.split("-").map(Number);
      matchesPrice = product.price >= min && product.price <= max;
    }

    return matchesSearch && matchesCategory && matchesPrice;
  });

  renderProducts(filteredProducts);
}

/*---------------  EVENT LISTENERS--------------- */

searchInput.addEventListener("input", filterProducts);
categorySelect.addEventListener("change", filterProducts);
priceSelect.addEventListener("change", filterProducts);

/* --------------- INIT --------------- */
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
fetchProducts();
updateCartCount();
