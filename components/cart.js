// cart.js
// Estado do carrinho
let cart = JSON.parse(localStorage.getItem("coterieCart")) || [];

// Funções do carrinho
function addToCart(productId, quantity) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      nome: product.nome,
      preco: product.preco,
      imagem: product.imagem,
      quantity: quantity,
    });
  }

  saveCart();
  updateCartUI();
  helpers.showToast(`${product.nome} adicionado ao carrinho!`);
}

function updateCartQuantity(productId, delta) {
  const item = cart.find((item) => item.id === productId);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem("coterieCart", JSON.stringify(cart));
}

function updateCartUI() {
  const cartItems = document.getElementById("cartItems");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartFooter = document.getElementById("cartFooter");
  const cartCount = document.getElementById("cartCount");

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItems.classList.remove("has-items");
    cartEmpty.classList.remove("hidden");
    cartFooter.classList.remove("has-items");
  } else {
    cartItems.classList.add("has-items");
    cartEmpty.classList.add("hidden");
    cartFooter.classList.add("has-items");

    cartItems.innerHTML = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.id);
        const imageSrc = product
          ? helpers.getImageSrc(product)
          : `/placeholder.svg?height=70&width=70&query=${encodeURIComponent(
              item.nome
            )}`;

        return `
          <div class="cart-item">
            <img src="${imageSrc}" alt="${
          item.nome
        }" class="cart-item-image" onerror="helpers.handleImageError(this, '${
          item.nome
        }')">
            <div class="cart-item-info">
              <h4 class="cart-item-name">${item.nome}</h4>
              <span class="cart-item-price">${helpers.formatPrice(
                item.preco
              )}</span>
              <div class="cart-item-controls">
                <button onclick="cartComponent.updateCartQuantity(${
                  item.id
                }, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="cartComponent.updateCartQuantity(${
                  item.id
                }, 1)">+</button>
              </div>
            </div>
            <div class="cart-item-remove" onclick="cartComponent.removeFromCart(${
              item.id
            })">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const total = cart.reduce((sum, item) => sum + item.preco * item.quantity, 0);
  document.getElementById("cartTotal").textContent = helpers.formatPrice(total);
}

function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");

  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");

  if (sidebar.classList.contains("active")) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
}

function checkout() {
  if (cart.length === 0) {
    helpers.showToast("Seu carrinho está vazio!");
    return;
  }

  const whatsappNumber = "5521995176456";

  let message = "🛒 *Pedido Coterie*\n\n";

  cart.forEach((item) => {
    message += `• ${item.nome} (x${item.quantity}) - ${helpers.formatPrice(
      item.preco * item.quantity
    )}\n`;
  });

  const total = cart.reduce((sum, item) => sum + item.preco * item.quantity, 0);
  message += `\n*Total: ${helpers.formatPrice(total)}*`;

  const encodedMessage = encodeURIComponent(message);
  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
    "_blank"
  );
}

// Exportar funções do carrinho
window.cartComponent = {
  addToCart,
  updateCartQuantity,
  removeFromCart,
  toggleCart,
  checkout,
  updateCartUI,
  getCart: () => cart
};