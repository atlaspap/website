// Função para iniciar o chat
function iniciarChat(event) {
  event.preventDefault();
  event.stopPropagation();
  alert("Funcionalidade de chat em desenvolvimento!");
}

// Função para lidar com o envio do formulário
function enviarFormulario(event) {
  event.preventDefault();
  event.stopPropagation();
  alert("Funcionalidade de envio de mensagens em desenvolvimento!");
}

// Inicialização dos event listeners
document.addEventListener("DOMContentLoaded", function () {
  // Event listener para o botão de chat
  const chatButton = document.querySelector(".chat-button");
  if (chatButton) {
    chatButton.addEventListener("click", iniciarChat);
  }

  // Event listener para o formulário
  const form = document.getElementById("emailForm");
  if (form) {
    form.addEventListener("submit", enviarFormulario);
  }
});
