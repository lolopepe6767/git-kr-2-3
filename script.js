const products = [
  {
    id: 1,
    name: "Смартфон",
    price: 29990,
    rating: 4.7,
    description: "Флагманский смартфон с отличной камерой.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",
  },
  {
    id: 2,
    name: "Ноутбук",
    price: 54990,
    rating: 4.8,
    description: "Мощный ноутбук для работы и учебы.",
    image:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&q=80",
  },
  {
    id: 3,
    name: "Беспроводные наушники",
    price: 4990,
    rating: 4.5,
    description: "Чистый звук и глубокий бас.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
  },
  {
    id: 4,
    name: "Умные часы",
    price: 12990,
    rating: 4.3,
    description: "Следите за здоровьем и уведомлениями.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
  },
  {
    id: 5,
    name: "Игровая мышь",
    price: 3490,
    rating: 4.6,
    description: "Высокая точность и эргономичный дизайн.",
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&q=80",
  },
  {
    id: 6,
    name: "Клавиатура механическая",
    price: 5990,
    rating: 4.9,
    description: "RGB подсветка и приятный отклик клавиш.",
    image:
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80",
  },
  {
    id: 7,
    name: "Монитор 24 дюйма",
    price: 11490,
    rating: 4.4,
    description: "IPS матрица и тонкие рамки.",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80",
  },
  {
    id: 8,
    name: "Рюкзак для ноутбука",
    price: 2990,
    rating: 4.2,
    description: "Влагозащитный материал и много отделений.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
  },
  {
    id: 9,
    name: "Внешний аккумулятор",
    price: 1990,
    rating: 4.6,
    description: "Емкость 20000 мАч, быстрая зарядка.",
    image:
      "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=400&q=80",
  },
  {
    id: 10,
    name: "Настольная лампа",
    price: 1490,
    rating: 4.1,
    description: "Регулировка яркости и цветовой температуры.",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80",
  },
];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsContainer = document.querySelector("#products-container");
const cartContainer = document.querySelector("#cart-container");
const summaryCount = document.querySelector("#summary-count");
const summaryTotal = document.querySelector("#summary-total");
const pageHome = document.querySelector("#page-home");
const pageCart = document.querySelector("#page-cart");
const navHome = document.querySelector("#nav-home");
const navCart = document.querySelector("#nav-cart");
const btnBuy = document.querySelector("#btn-buy");

navHome.addEventListener("click", () => {
  pageHome.classList.add("active");
  pageCart.classList.remove("active");
  navHome.classList.add("active");
  navCart.classList.remove("active");
});

navCart.addEventListener("click", () => {
  pageHome.classList.remove("active");
  pageCart.classList.add("active");
  navHome.classList.remove("active");
  navCart.classList.add("active");
  renderCart();
});

function saveCartToStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderProducts() {
  productsContainer.innerHTML = "";

  products.forEach(function (product) {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.classList.add("product-card__img");

    const title = document.createElement("h3");
    title.textContent = product.name;
    title.classList.add("product-card__name");

    const desc = document.createElement("p");
    desc.textContent = product.description;
    desc.classList.add("product-card__desc");

    const rating = document.createElement("div");
    rating.textContent = "Рейтинг: " + product.rating;
    rating.classList.add("product-card__rating");

    const price = document.createElement("div");
    price.textContent = product.price + " ₽";
    price.classList.add("product-card__price");

    const button = document.createElement("button");
    button.classList.add("btn");

    let isInCart = false;
    cart.forEach(function (item) {
      if (item.id === product.id) {
        isInCart = true;
      }
    });

    if (isInCart === true) {
      button.classList.add("btn--remove");
      button.textContent = "Убрать из корзины";
    } else {
      button.classList.add("btn--add");
      button.textContent = "В корзину";
    }

    button.addEventListener("click", function () {
      toggleCart(product);
    });

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(rating);
    card.appendChild(price);
    card.appendChild(button);
    productsContainer.appendChild(card);
  });
}
function renderCart() {
  cartContainer.innerHTML = "";
  cart.forEach(function (product) {
    const item = document.createElement("div");
    item.classList.add("cart-item");

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.classList.add("cart-item__img");

    const infoDiv = document.createElement("div");
    infoDiv.classList.add("cart-item__info");

    const title = document.createElement("h4");
    title.textContent = product.name;

    const price = document.createElement("div");
    price.textContent = product.price + " ₽";

    infoDiv.appendChild(title);
    infoDiv.appendChild(price);

    const removeBtn = document.createElement("button");
    removeBtn.classList.add("btn", "btn--remove");
    removeBtn.textContent = "Убрать из корзины";

    removeBtn.addEventListener("click", function () {
      toggleCart(product);
    });

    item.appendChild(img);
    item.appendChild(infoDiv);
    item.appendChild(removeBtn);

    cartContainer.appendChild(item);
  });

  updateCartSummary();
}
function toggleCart(product) {
  const index = cart.findIndex((item) => item.id === product.id);

  if (index === -1) {
    cart.push(product);
  } else {
    cart.splice(index, 1);
  }

  saveCartToStorage();
  renderProducts();
  renderCart();
}

function updateCartSummary() {
  summaryCount.textContent = `${cart.length} шт.`;

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  summaryTotal.textContent = `${total} ₽`;
}

btnBuy.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Ваша корзина пуста!");
    return;
  }

  alert("Успешно куплено");
  cart = [];
  saveCartToStorage();
  renderProducts();
  renderCart();
});
renderProducts();
