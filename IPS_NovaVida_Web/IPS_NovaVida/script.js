document.getElementById("appointment-form").addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("form-message").textContent =
    "¡Gracias! El formulario funciona como demostración; no se enviaron datos.";
  this.reset();
});
