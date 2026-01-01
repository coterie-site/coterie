// ui.js
function toggleMobileMenu() {
    document.getElementById("mobileMenu").classList.toggle("active");
  }
  
  // Configurar tecla ESC para fechar modais
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modalComponent.closeModal();
      if (document.getElementById("cartSidebar").classList.contains("active")) {
        cartComponent.toggleCart();
      }
    }
  });
  
  // Limpar carrinho ao sair (opcional)
  window.addEventListener("beforeunload", () => {
    // localStorage.removeItem("coterieCart"); // Descomente se quiser limpar o carrinho
  });
  
  // Exportar funções de UI
  window.uiComponent = {
    toggleMobileMenu
  };