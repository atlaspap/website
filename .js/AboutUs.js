// Animação suave ao scroll para os elementos da página
document.addEventListener("DOMContentLoaded", function () {
  try {
    // Função para animar elementos quando aparecem no viewport
    function animarAoScroll() {
      const elementos = document.querySelectorAll(
        ".about-section, .values-container, .team-container"
      );

      if (!elementos.length) {
        console.warn("Elementos para animação não encontrados");
        return;
      }

      elementos.forEach((elemento) => {
        if (elemento) {
          const posicaoElemento = elemento.getBoundingClientRect().top;
          const alturaTela = window.innerHeight;

          if (posicaoElemento < alturaTela - 100) {
            elemento.style.opacity = 1;
            elemento.style.transform = "translateY(0)";
          }
        }
      });
    }

    // Aplicar estilos iniciais
    const elementos = document.querySelectorAll(
      ".about-section, .values-container, .team-container"
    );

    if (elementos.length) {
      elementos.forEach((elemento) => {
        if (elemento) {
          elemento.style.opacity = 0;
          elemento.style.transform = "translateY(20px)";
          elemento.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        }
      });

      // Executar a animação no carregamento e ao rolar a página
      animarAoScroll();
      window.addEventListener("scroll", animarAoScroll);

      // Animação para cards de valores e equipe
      const cards = document.querySelectorAll(".value-card, .team-card");
      if (cards.length) {
        cards.forEach((card, index) => {
          if (card) {
            card.style.transitionDelay = `${index * 0.05}s`;
          }
        });
      }
    }
  } catch (error) {
    console.error("Erro ao inicializar animações:", error);
  }
});
