// filters.js
const currentFilters = {
    categoria: "todos",
    aroma: "todos",
    tipo: "todos",
    search: "",
  };
  
  function setupFilters() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filterType = btn.dataset.filter;
        const filterValue = btn.dataset.value;
  
        currentFilters[filterType] = filterValue;
  
        document
          .querySelectorAll(`[data-filter="${filterType}"]`)
          .forEach((b) => {
            b.classList.remove("active");
          });
        btn.classList.add("active");
  
        renderProducts();
      });
    });
  }
  
  function searchProducts() {
    const searchInput = document.getElementById("searchInput");
    currentFilters.search = searchInput.value.toLowerCase();
    renderProducts();
  }
  
  function filterProducts() {
    return products.filter((product) => {
      const matchCategoria =
        currentFilters.categoria === "todos" ||
        product.categoria === currentFilters.categoria;
      const matchAroma =
        currentFilters.aroma === "todos" ||
        product.aroma === currentFilters.aroma;
      const matchTipo =
        currentFilters.tipo === "todos" || product.tipo === currentFilters.tipo;
      const matchSearch =
        currentFilters.search === "" ||
        product.nome.toLowerCase().includes(currentFilters.search) ||
        product.descricao.toLowerCase().includes(currentFilters.search);
  
      return matchCategoria && matchAroma && matchTipo && matchSearch;
    });
  }
  
  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    const noResults = document.getElementById("noResults");
    const filteredProducts = filterProducts();
  
    if (filteredProducts.length === 0) {
      grid.innerHTML = "";
      noResults.style.display = "block";
      return;
    }
  
    noResults.style.display = "none";
  
    grid.innerHTML = filteredProducts
      .map((product) => {
        return `
          <div class="product-card" onclick="modalComponent.openModal(${product.id})">
            <div class="product-image">
              <img src="${helpers.getImageSrc(product)}" alt="${
          product.nome
        }" onerror="helpers.handleImageError(this, '${product.nome}')">
              <div class="product-badges">
                <span class="badge ${
                  product.categoria
                }">${helpers.capitalizeFirst(product.categoria)}</span>
                <span class="badge tipo">${helpers.capitalizeFirst(
                  product.tipo
                )}</span>
              </div>
            </div>
            <div class="product-info">
              <h3 class="product-name">${product.nome}</h3>
              <p class="product-description">${product.descricao}</p>
              <div class="product-footer">
                <span class="product-price">${helpers.formatPrice(
                  product.preco
                )}</span>
                <button class="product-btn" onclick="event.stopPropagation(); cartComponent.addToCart(${
                  product.id
                }, 1)">
                  Adicionar
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }
  
  // Exportar funções de filtro
  window.filterComponent = {
    setupFilters,
    searchProducts,
    renderProducts,
    getCurrentFilters: () => currentFilters
  };