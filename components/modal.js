// modal.js
let selectedProduct = null;

function openModal(productId) {
  selectedProduct = products.find((p) => p.id === productId);
  if (!selectedProduct) return;

  document.getElementById("modalImage").src = helpers.getImageSrc(selectedProduct);
  document.getElementById("modalImage").onerror = function () {
    helpers.handleImageError(this, selectedProduct.nome);
  };
  document.getElementById("modalCategory").textContent = `${helpers.capitalizeFirst(
    selectedProduct.categoria
  )} • ${helpers.capitalizeFirst(selectedProduct.tipo)}`;
  document.getElementById("modalTitle").textContent = selectedProduct.nome;
  document.getElementById("modalDescription").textContent =
    selectedProduct.descricao;
  document.getElementById("modalTipo").textContent = helpers.capitalizeFirst(
    selectedProduct.tipo
  );
  document.getElementById("modalAroma").textContent = helpers.capitalizeFirst(
    selectedProduct.aroma
  );
  document.getElementById("modalVolume").textContent = selectedProduct.volume;
  document.getElementById("modalNotas").textContent = selectedProduct.notas;
  document.getElementById("modalPrice").textContent = helpers.formatPrice(
    selectedProduct.preco
  );
  document.getElementById("modalQuantity").value = 1;

  document.getElementById("productModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("productModal").classList.remove("active");
  document.body.style.overflow = "";
  selectedProduct = null;
}

function changeQuantity(delta) {
  const input = document.getElementById("modalQuantity");
  let value = Number.parseInt(input.value) + delta;
  if (value < 1) value = 1;
  if (value > 10) value = 10;
  input.value = value;
}

function addToCartFromModal() {
  if (!selectedProduct) return;
  const quantity = Number.parseInt(
    document.getElementById("modalQuantity").value
  );
  cartComponent.addToCart(selectedProduct.id, quantity);
  closeModal();
}

// Configurar fechamento do modal ao clicar fora
document.getElementById("productModal").addEventListener("click", (e) => {
  if (e.target.id === "productModal") {
    closeModal();
  }
});

// Exportar funções do modal
window.modalComponent = {
  openModal,
  closeModal,
  changeQuantity,
  addToCartFromModal,
  getSelectedProduct: () => selectedProduct
};