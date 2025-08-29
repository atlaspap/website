// Controles do carrossel de frotas
document.addEventListener("DOMContentLoaded", function () {
  try {
    const carrossel = document.querySelector(".carrossel-frotas");
    const slides = document.querySelectorAll(".slide-frota");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    if (!carrossel || !slides.length || !prevBtn || !nextBtn) {
      console.warn("Elementos do carrossel não encontrados");
      return;
    }

    let currentSlide = 0;
    const totalSlides = slides.length;

    function showSlide(index) {
      if (index >= 0 && index < totalSlides) {
        slides.forEach((slide, i) => {
          slide.style.display = i === index ? "block" : "none";
        });
        currentSlide = index;
      }
    }

    function nextSlide() {
      showSlide((currentSlide + 1) % totalSlides);
    }

    function prevSlide() {
      showSlide((currentSlide - 1 + totalSlides) % totalSlides);
    }

    // Adicionar event listeners
    prevBtn.addEventListener("click", prevSlide);
    nextBtn.addEventListener("click", nextSlide);

    // Mostrar primeiro slide
    showSlide(0);

    // Adicionar navegação por teclado
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "ArrowRight") {
        nextSlide();
      }
    });
  } catch (error) {
    console.error("Erro ao inicializar carrossel de frotas:", error);
  }
});
