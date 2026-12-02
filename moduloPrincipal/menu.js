/* =========================================================
   menu.js - Menú hamburguesa y submenú "Nosotros"
   Se usa en todas las páginas del sitio
   ========================================================= */
"use strict";

document.addEventListener("DOMContentLoaded", function () {

    const PUNTO_CORTE = 1100; // mismo valor que en menu.css

    const botonMenu = document.getElementById("menuMovil");
    const enlacesMenu = document.getElementById("enlacesMenu");
    const botonNosotros = document.getElementById("btnNosotros");
    const submenuNosotros = document.getElementById("submenuNosotros");

    function cerrarSubmenu() {
        if (!botonNosotros || !submenuNosotros) {
            return;
        }
        submenuNosotros.classList.remove("abierto");
        botonNosotros.setAttribute("aria-expanded", "false");
        botonNosotros.textContent = "Nosotros ▾";
    }

    function cerrarMenu() {
        if (!botonMenu || !enlacesMenu) {
            return;
        }
        enlacesMenu.classList.remove("mostrar");
        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.textContent = "☰ Menú";
    }

    // 1. Abrir y cerrar el menú hamburguesa
    if (botonMenu && enlacesMenu) {
        botonMenu.addEventListener("click", function () {
            const abierto = enlacesMenu.classList.toggle("mostrar");
            botonMenu.setAttribute("aria-expanded", abierto);
            botonMenu.textContent = abierto ? "✕ Cerrar" : "☰ Menú";
            if (!abierto) {
                cerrarSubmenu();
            }
        });
    }

    // 2. Abrir y cerrar el submenú Nosotros
    if (botonNosotros && submenuNosotros) {
        botonNosotros.addEventListener("click", function (e) {
            e.stopPropagation();
            const abierto = submenuNosotros.classList.toggle("abierto");
            botonNosotros.setAttribute("aria-expanded", abierto);
            botonNosotros.textContent = abierto ? "Nosotros ▴" : "Nosotros ▾";
        });
    }

    // 3. Cerrar todo al elegir una página
    if (enlacesMenu) {
        enlacesMenu.querySelectorAll("a").forEach(function (enlace) {
            enlace.addEventListener("click", function () {
                cerrarSubmenu();
                cerrarMenu();
            });
        });
    }

    // 4. Cerrar el submenú al hacer clic fuera o con Esc
    document.addEventListener("click", function (e) {
        if (submenuNosotros && !submenuNosotros.contains(e.target)) {
            cerrarSubmenu();
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            cerrarSubmenu();
            cerrarMenu();
        }
    });

    // 5. Al agrandar la ventana se restablece el menú
    window.addEventListener("resize", function () {
        if (window.innerWidth > PUNTO_CORTE) {
            cerrarSubmenu();
            cerrarMenu();
        }
    });

});
