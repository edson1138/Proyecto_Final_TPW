document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. ELEMENTOS DEL CARRUSEL
    // =====================================

    const imagenes = document.querySelectorAll(".carrusel-imagenes img");

    const botonAnterior = document.getElementById("anterior");

    const botonSiguiente = document.getElementById("siguiente");

    const indicadores = document.querySelectorAll(".indicador");

    // Posicion inicial del carrusel
    let indiceActual = 0;

    // Variable para controlar el cambio automatico
    let intervalo;


    // =====================================
    // 2. MOSTRAR UNA IMAGEN
    // =====================================

    function mostrarImagen(indice) {

        // Ocultar todas las imagenes
        imagenes.forEach(function (imagen) {
            imagen.classList.remove("activa");
        });

        // Desactivar todos los indicadores
        indicadores.forEach(function (indicador) {
            indicador.classList.remove("activo");
        });

        // Mostrar la imagen seleccionada
        imagenes[indice].classList.add("activa");

        // Activar su indicador
        indicadores[indice].classList.add("activo");

        // Actualizar la posicion actual
        indiceActual = indice;

    }


    // =====================================
    // 3. AVANZAR A LA SIGUIENTE IMAGEN
    // =====================================

    function siguienteImagen() {

        indiceActual++;

        // Volver a la primera imagen al llegar al final
        if (indiceActual >= imagenes.length) {
            indiceActual = 0;
        }

        mostrarImagen(indiceActual);

    }


    // =====================================
    // 4. REGRESAR A LA IMAGEN ANTERIOR
    // =====================================

    function anteriorImagen() {

        indiceActual--;

        // Ir a la ultima imagen si estamos en la primera
        if (indiceActual < 0) {
            indiceActual = imagenes.length - 1;
        }

        mostrarImagen(indiceActual);

    }


    // =====================================
    // 5. CAMBIO AUTOMATICO
    // =====================================

    function iniciarCarrusel() {

        intervalo = setInterval(function () {

            siguienteImagen();

        }, 4000);

    }


    // =====================================
    // 6. REINICIAR EL TIEMPO
    // =====================================

    function reiniciarCarrusel() {

        clearInterval(intervalo);

        iniciarCarrusel();

    }


    // =====================================
    // 7. EVENTOS DE LOS BOTONES
    // =====================================

    botonSiguiente.addEventListener("click", function () {

        siguienteImagen();

        reiniciarCarrusel();

    });


    botonAnterior.addEventListener("click", function () {

        anteriorImagen();

        reiniciarCarrusel();

    });


    // =====================================
    // 8. EVENTOS DE LOS INDICADORES
    // =====================================

    indicadores.forEach(function (indicador, indice) {

        indicador.addEventListener("click", function () {

            mostrarImagen(indice);

            reiniciarCarrusel();

        });

    });


    // =====================================
    // 9. INICIAR EL CARRUSEL
    // =====================================

    iniciarCarrusel();

});
