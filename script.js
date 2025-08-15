function mostrar_mensaje() {
  document.getElementById("resultado").innerHTML="hola esto esta puesto por javascript"
}
function apretar_mensaje() {
    document.getElementById("hola").innerHTML="hola td bien?"

}
document.getElementById("Formulario").addEventListener("submit", function(event) {
  event.preventDefault();

  document.getElementById("mensaje").innerHTML = "Se ha enviado correctamente.";
});
