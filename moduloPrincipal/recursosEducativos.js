/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

// : VARIABLES Y ARREGLOS

// Arreglo bidimensional de preguntas
const preguntas = [

    
    ["¿Cuánto es 5 + 3?",
     "6", "8", "10", 1],

    ["¿Cuánto es 9 - 4?",
     "3", "7", "5", 2],

    ["¿Cuánto es 6 x 2?",
     "10", "12", "14", 1],

    ["¿Cuánto es la mitad de 20?",
     "10", "5", "15", 0],

    
    ["¿Qué signo utilizamos al hacer una pregunta?",
     "Signo de admiración", "Punto",
     "Signo de interrogación", 2],

    ["¿Cuál de estas palabras es un sustantivo?",
     "Correr", "Mesa", "Rápidamente", 1],

    ["¿Qué encontramos al inicio de un cuento?",
     "La presentación de los personajes",
     "La conclusión", "El final de la historia", 0],

    ["¿Cuál es un sinónimo de feliz?",
     "Triste", "Enojado", "Alegre", 2],

   
    ["¿Cuál es un hábito saludable?",
     "Evitar beber agua", "Dormir muy poco",
     "Descansar lo suficiente", 2],

    ["¿Qué necesitan las plantas para crecer?",
     "Agua, luz y aire", "Solo juguetes",
     "No necesitan nada", 0],

    ["¿En qué se convierte el agua al congelarse?",
     "Vapor", "Hielo", "Arena", 1],

    ["¿Qué órgano permite bombear la sangre?",
     "El corazón", "El estómago",
     "Los pulmones", 0]

];

// Variables del cuestionario
let numeroPregunta = 0;
let puntaje = 0;


// FILTRAR RECURSOS CON FOR E IF

function mostrarRecursos() {

    const filtro = document.getElementById("filtroTema").value;

    const tarjetas = document.getElementsByClassName("tarjeta");

    let total = 0;

    for (let i = 0; i < tarjetas.length; i++) {

        const area = tarjetas[i].getAttribute("data-area");

        if (filtro === "Todos" || filtro === area) {

            tarjetas[i].style.display = "block";
            total++;

        } else {

            tarjetas[i].style.display = "none";

        }
    }

    document.getElementById("totalRecursos").textContent = total;

    // Estructura SWITCH CASE

    switch (filtro) {

        case "Lectura":
            document.getElementById("descripcionTema").textContent =
                "Ideas para mejorar la lectura y comprensión.";
            break;

        case "Matemática":
            document.getElementById("descripcionTema").textContent =
                "Ejercicios para practicar operaciones.";
            break;

        case "Ciencias":
            document.getElementById("descripcionTema").textContent =
                "Aprendemos sobre la naturaleza y la salud.";
            break;

        default:
            document.getElementById("descripcionTema").textContent =
                "Materiales de todas las áreas educativas.";
    }

}


//  DOM Y NAVEGACION ENTRE ELEMENTOS

function abrirRecomendacion(boton) {

    const cuerpo = boton.parentElement;

    const area = cuerpo.firstElementChild;
    const titulo = area.nextElementSibling;
    const consejo = titulo.nextElementSibling;

    document.getElementById("modalTitulo").textContent =
        titulo.textContent;

    document.getElementById("modalArea").textContent =
        "Área: " + area.textContent;

    document.getElementById("modalConsejo").textContent =
        consejo.textContent;

    document.getElementById("modalRecursos").hidden = false;

    document.body.classList.add("modal-abierto");

}


// CERRAR VENTANA FLOTANTE

function cerrarModal() {

    document.getElementById("modalRecursos").hidden = true;

    document.body.classList.remove("modal-abierto");

}


//  INICIAR CUESTIONARIO

function comenzarReto() {

    if (confirm("¿Deseas iniciar el reto educativo?") === false) {
        return;
    }

    numeroPregunta = 0;
    puntaje = 0;

    document.getElementById("btnEmpezar").hidden = true;
    document.getElementById("btnReiniciar").hidden = true;
    document.getElementById("resultadoFinal").hidden = true;
    document.getElementById("zonaReto").hidden = false;

    mostrarPregunta();

}


// MOSTRAR PREGUNTA

function mostrarPregunta() {

    const pregunta = preguntas[numeroPregunta];

    document.getElementById("avanceReto").textContent =
        "Pregunta " + (numeroPregunta + 1) +
        " de " + preguntas.length;

    document.getElementById("preguntaActual").textContent =
        pregunta[0];

    document.getElementById("mensajeReto").textContent = "";

    document.getElementById("btnSiguiente").hidden = true;

    // Las opciones ya existen en el HTML
    const opciones = document.querySelectorAll("#opciones button");

    for (let i = 0; i < opciones.length; i++) {

        opciones[i].textContent = pregunta[i + 1];

        opciones[i].disabled = false;

    }

}


// RESPONDER UNA PREGUNTA

function responder(indice) {

    const correcta = preguntas[numeroPregunta][4];

    const mensaje = document.getElementById("mensajeReto");

    if (indice === correcta) {

        puntaje = puntaje + 1;

        mensaje.textContent = "¡Correcto! Excelente trabajo.";

    } else {

        mensaje.textContent =
            "Respuesta correcta: " +
            preguntas[numeroPregunta][correcta + 1];

    }

    const opciones = document.querySelectorAll("#opciones button");

    for (let i = 0; i < opciones.length; i++) {
        opciones[i].disabled = true;
    }

    const siguiente = document.getElementById("btnSiguiente");

    siguiente.hidden = false;

    if (numeroPregunta === preguntas.length - 1) {

        siguiente.textContent = "Ver resultado";

    } else {

        siguiente.textContent = "Siguiente pregunta";

    }

}


// SIGUIENTE PREGUNTA

function siguientePregunta() {

    numeroPregunta++;

    if (numeroPregunta < preguntas.length) {

        mostrarPregunta();

    } else {

        finalizarReto();

    }

}


// FINALIZAR CUESTIONARIO

function finalizarReto() {

    document.getElementById("zonaReto").hidden = true;

    document.getElementById("btnReiniciar").hidden = false;

    // Operación matemática
    const porcentaje = Math.round(
        puntaje * 100 / preguntas.length
    );

    let comentario = "";

    // Estructura IF, ELSE IF, ELSE
    if (puntaje === preguntas.length) {

        comentario = "¡Excelente! Todo correcto.";

    } else if (puntaje >= 10) {

        comentario = "¡Muy bien! Sigue practicando.";

    } else {

        comentario = "Puedes intentarlo nuevamente.";

    }

    const resultado = document.getElementById("resultadoFinal");

    resultado.textContent =
        "Respuestas correctas: " + puntaje +
        " de " + preguntas.length +
        " (" + porcentaje + "%). " + comentario;

    resultado.hidden = false;

    alert("Terminaste el reto. Puntaje: " + puntaje);

}


// EVENTOS DEL DOCUMENTO


// Cambiar área
document.getElementById("filtroTema")
    .addEventListener("change", mostrarRecursos);

// Comenzar reto
document.getElementById("btnEmpezar")
    .addEventListener("click", comenzarReto);

// Siguiente pregunta
document.getElementById("btnSiguiente")
    .addEventListener("click", siguientePregunta);

// Repetir reto
document.getElementById("btnReiniciar")
    .addEventListener("click", comenzarReto);

// Cerrar ventana con Escape
document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {
        cerrarModal();
    }

});

// Mostrar los recursos al cargar la página
mostrarRecursos();
