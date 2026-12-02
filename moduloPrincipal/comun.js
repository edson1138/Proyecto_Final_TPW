/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
//para niveles y matricula
"use strict";
/* =========================================================
   comun.js  -  Ventana flotante (modal)
   Se usa en Niveles.html y Matricula.html
   ========================================================= */
 
/* ---------- VENTANA FLOTANTE ---------- */
const modalFondo = document.getElementById("modalFondo");
const modalTitulo = document.getElementById("modalTitulo");
const modalCuerpo = document.getElementById("modalCuerpo");
const modalCerrar = document.getElementById("modalCerrar");
 
function abrirModal(titulo, contenido) {
    modalTitulo.textContent = titulo;
    modalCuerpo.replaceChildren(contenido);
    modalFondo.classList.add("visible");
    modalFondo.setAttribute("aria-hidden", "false");
    modalCerrar.focus();
}
 
function cerrarModal() {
    modalFondo.classList.remove("visible");
    modalFondo.setAttribute("aria-hidden", "true");
}
 
modalCerrar.addEventListener("click", cerrarModal);
 
// Cerrar al hacer clic en el fondo oscuro (no dentro de la ventana)
modalFondo.addEventListener("click", function (e) {
    if (e.target === modalFondo) {
        cerrarModal();
    }
});
 
// Cerrar con la tecla Esc
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        cerrarModal();
    }
});

