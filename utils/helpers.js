// helpers.js
// Funções utilitárias reutilizáveis

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  
  function formatPrice(price) {
    return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }
  
  function getImageSrc(product) {
    return (
      product.imagem ||
      `/placeholder.svg?height=300&width=300&query=${encodeURIComponent(
        product.nome
      )}`
    );
  }
  
  function handleImageError(img, productName) {
    img.onerror = null;
    img.src = `/placeholder.svg?height=300&width=300&query=${encodeURIComponent(
      productName
    )}`;
  }
  
  function showToast(message) {
    const toast = document.getElementById("toast");
    document.getElementById("toastMessage").textContent = message;
    toast.classList.add("active");
  
    setTimeout(() => {
      toast.classList.remove("active");
    }, 3000);
  }
  
  // Exportar funções para uso global
  window.helpers = {
    capitalizeFirst,
    formatPrice,
    getImageSrc,
    handleImageError,
    showToast
  };