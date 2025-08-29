// Seleciona todos os botões do slider
const buttons = document.querySelectorAll(".slider-btn");
// Seleciona todos os sliders
const sliders = document.querySelectorAll(".sliders-space > div");
const sliderContainer = document.querySelector(".sliders-space");

// Verificar se os elementos existem antes de prosseguir
if (!buttons.length || !sliders.length || !sliderContainer) {
  console.warn("Elementos do slider não encontrados");
} else {
  // Função para esconder todos os slides
  function hideAllSlides() {
    sliders.forEach((slider) => {
      slider.classList.remove("active");
    });
  }

  // Função para mostrar o slide ativo e atualizar o botão
  function showSlide(index) {
    if (index >= 0 && index < sliders.length) {
      hideAllSlides();
      sliders[index].classList.add("active");
      updateButtonState(index);
      sliderContainer.style.transform = `translateX(-${index * 100}%)`;
    }
  }

  // Função para controlar o estado ativo dos botões
  function updateButtonState(index) {
    buttons.forEach((button, i) => {
      button.classList.remove("active");
      if (i === index) {
        button.classList.add("active");
      }
    });
  }

  // Variável para controlar a rotação automática
  let currentIndex = 0;
  const totalSlides = sliders.length;
  let autoRotateInterval = null;

  // Função para rotação automática
  function autoRotateSlider() {
    currentIndex = (currentIndex + 1) % totalSlides;
    showSlide(currentIndex);
  }

  // Função para iniciar a rotação automática
  function startAutoRotate() {
    if (autoRotateInterval) {
      clearInterval(autoRotateInterval);
    }
    autoRotateInterval = setInterval(autoRotateSlider, 5000);
  }

  // Adiciona o evento de clique a cada botão
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      clearInterval(autoRotateInterval);
      showSlide(index);
      startAutoRotate();
    });
  });

  // Exibe o primeiro slide por padrão e inicia a rotação
  showSlide(0);
  startAutoRotate();
}

// Inicialização do flatpickr com tratamento de erros
try {
  if (document.querySelector("#data")) {
    flatpickr("#data", {
      dateFormat: "Y-m-d",
      placeholder: "Ida",
      altInput: true,
      altFormat: "d/m/Y",
      allowInput: true,
      disableMobile: true,
      monthSelectorType: "static",
      locale: {
        firstDayOfWeek: 1,
      },
    });
  }

  if (document.querySelector("#data_regresso")) {
    flatpickr("#data_regresso", {
      dateFormat: "Y-m-d",
      placeholder: "Volta",
      altInput: true,
      altFormat: "d/m/Y",
      allowInput: true,
      disableMobile: true,
      monthSelectorType: "static",
      locale: {
        firstDayOfWeek: 1,
      },
    });
  }
} catch (error) {
  console.error("Erro ao inicializar flatpickr:", error);
}

// Adicionar evento de clique ao botão pesquisar com verificação
const btnPesquisar = document.querySelector(".btn-pesquisar");
if (btnPesquisar) {
  btnPesquisar.addEventListener("click", function (e) {
    e.preventDefault();
    alert("A funcionalidade de pesquisa está em desenvolvimento!");
  });
}
