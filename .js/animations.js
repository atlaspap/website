// Animação para o body-info nas Frotas
document.addEventListener("DOMContentLoaded", function () {
  const bodyInfo = document.querySelector(".body-info");
  if (bodyInfo) {
    setTimeout(() => {
      bodyInfo.classList.add("animate");
    }, 600);
  }
});

// Animação para o contact-container no Contact
document.addEventListener("DOMContentLoaded", function () {
  const contactContainer = document.querySelector(".contact-container");
  if (contactContainer) {
    setTimeout(() => {
      contactContainer.classList.add("animate");
    }, 600);
  }
});
