console.log("¡El archivo script.js fue cargado exitosamente desde VS Code!");

let contador = 0;

// Obtenemos los elementos del DOM
const boton = document.getElementById("btnProbar");
const textoResultado = document.getElementById("resultado");

// Escuchamos el evento de clic
boton.addEventListener("click", () => {
  contador++;
  textoResultado.textContent = `¡JavaScript funcionando! Clics realizados: ${contador}`;
  console.log(`Botón presionado ${contador} vez/veces.`);
});