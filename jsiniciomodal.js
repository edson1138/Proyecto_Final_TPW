/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */


// Obtener los elementos HTML
const modal = document.getElementById("modalAviso");

const botonCerrar = document.getElementById("cerrarModal");

const botonAceptar = document.getElementById("aceptarModal");


// Esperar a que cargue el documento HTML
document.addEventListener("DOMContentLoaded", function () {

    // Mostrar la ventana emergente
    modal.style.display = "flex";

});


// Función para cerrar la ventana
function cerrarVentana() {

    modal.style.display = "none";

}


// Cerrar al presionar la X
botonCerrar.addEventListener("click", cerrarVentana);


// Cerrar al presionar Entendido
botonAceptar.addEventListener("click", cerrarVentana);


// Cerrar al hacer clic fuera del cuadro
modal.addEventListener("click", function (evento) {

    if (evento.target === modal) {
        cerrarVentana();
    }

});


// Cerrar al presionar ESC
document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {
        cerrarVentana();
    }

});
