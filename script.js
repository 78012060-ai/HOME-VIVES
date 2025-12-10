const heroBtn = document.getElementById("hero-btn");
heroBtn.addEventListener("click", function () {
  alert("Gracias por tu interés. Te mostraremos más información 👇");
});
const enviarBtn = document.getElementById("enviar-btn");
const estadoEnvio = document.getElementById("estado-envio");
enviarBtn.addEventListener("click", function () {
  estadoEnvio.textContent = "✅ Mensaje enviado (simulación). Nos contactaremos pronto.";
});