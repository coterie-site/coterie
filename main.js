// main.js
// Inicialização da aplicação
document.addEventListener("DOMContentLoaded", () => {
  // Inicializar componentes
  filterComponent.renderProducts();
  cartComponent.updateCartUI();
  filterComponent.setupFilters();
  
  // Configurar busca
  document
    .getElementById("searchInput")
    .addEventListener("keyup", () => filterComponent.searchProducts());
  
  console.log("Aplicação Coterie inicializada com sucesso!");
});