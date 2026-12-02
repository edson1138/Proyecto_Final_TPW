/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */


// Arreglo unidimensional de categorias
const categorias = [
    "Todas",
    "Académico",
    "Deporte",
    "Familia"
];

//  FILTRAR ACTIVIDADES
// USANDO WHILE, IF Y OPERADORES

function mostrarActividades() {

    const filtro = document.getElementById("filtroCategoria").value;

    const texto = document.getElementById("buscador")
        .value.trim().toLowerCase();

    // Obtener las tarjetas escritas en HTML
    const tarjetas = document.getElementsByClassName("tarjeta");

    let i = 0;
    let encontrados = 0;

    // Recorrer las tarjetas con WHILE
    while (i < tarjetas.length) {

        // Obtener la categoria de cada tarjeta
        const categoria = tarjetas[i].getAttribute("data-categoria");

        // Obtener el titulo de cada actividad
        const titulo = tarjetas[i].getElementsByTagName("h3")[0]
            .textContent.toLowerCase();

        // Condicional IF - ELSE
        if ((filtro === "Todas" || filtro === categoria) &&
            titulo.includes(texto)) {

            tarjetas[i].style.display = "block";

            encontrados++;

        } else {

            tarjetas[i].style.display = "none";

        }

        i++;

    }

    // Mostrar cantidad de resultados
    document.getElementById("estadoActividades").textContent =
        "Actividades encontradas: " + encontrados;

    // Mensaje cuando no hay resultados
    if (encontrados === 0) {

        document.getElementById("mensajeVacio").hidden = false;

    } else {

        document.getElementById("mensajeVacio").hidden = true;

    }

}

// DOM Y NAVEGACION
// ENTRE ELEMENTOS HTML

function abrirDetalle(boton) {

    // Obtener los elementos de la tarjeta
    const cuerpo = boton.parentElement;

    const categoria = cuerpo.firstElementChild;

    const titulo = categoria.nextElementSibling;

    const fecha = titulo.nextElementSibling;

    const descripcion = fecha.nextElementSibling;

    // Colocar los datos en la ventana flotante
    document.getElementById("modalTitulo").textContent =
        titulo.textContent;

    document.getElementById("modalCategoria").textContent =
        "Categoría: " + categoria.textContent;

    document.getElementById("modalFecha").textContent =
        fecha.textContent;

    document.getElementById("modalDescripcion").textContent =
        descripcion.textContent;

    // Mostrar ventana
    document.getElementById("modalAgenda").hidden = false;

    document.body.classList.add("modal-abierto");

}

//  CERRAR VENTANA FLOTANTE

function cerrarModal() {

    document.getElementById("modalAgenda").hidden = true;

    document.body.classList.remove("modal-abierto");

}

//  RECOMENDAR ACTIVIDADES
// PROMPT, SWITCH, CONFIRM Y ALERT


function recomendarActividad() {

    let opcion = prompt(
        "¿Qué tipo de actividad te interesa?\n" +
        "1. Académico\n" +
        "2. Deporte\n" +
        "3. Familia"
    );

    // Cancelar
    if (opcion === null) {

        return;

    }

    let categoria = "";

    // SWITCH - CASE
    switch (opcion.trim()) {

        case "1":

            categoria = "Académico";
            break;

        case "2":

            categoria = "Deporte";
            break;

        case "3":

            categoria = "Familia";
            break;

        default:

            alert("Selecciona una opción válida: 1, 2 o 3.");

            return;

    }

    // Preguntar si desea consultar las actividades
    let respuesta = confirm(
        "¿Deseas ver las actividades de " + categoria + "?"
    );

    // IF
    if (respuesta === true) {

        document.getElementById("filtroCategoria").value = categoria;

        document.getElementById("buscador").value = "";

        mostrarActividades();

        alert("Aquí tienes las actividades de " + categoria + ".");

    }

}

// LIMPIAR FILTROS


function limpiarFiltros() {

    document.getElementById("filtroCategoria").value = "Todas";

    document.getElementById("buscador").value = "";

    mostrarActividades();

}

// EVENTOS DEL DOCUMENTO

// Configurar el menu responsive


// FOREACH
// Agregar categorias al SELECT

categorias.forEach(function (categoria) {

    const opcion = document.createElement("option");

    opcion.value = categoria;

    opcion.textContent = categoria;

    document.getElementById("filtroCategoria")
        .appendChild(opcion);

});


// Filtrar por categoria
document.getElementById("filtroCategoria")
    .addEventListener("change", mostrarActividades);


// Buscar actividad
document.getElementById("buscador")
    .addEventListener("input", mostrarActividades);


// Recomendar actividades
document.getElementById("btnRecomendar")
    .addEventListener("click", recomendarActividad);


// Limpiar los filtros
document.getElementById("btnLimpiar")
    .addEventListener("click", limpiarFiltros);


// Cerrar la ventana flotante
document.getElementById("cerrarAgenda")
    .addEventListener("click", cerrarModal);

document.getElementById("aceptarAgenda")
    .addEventListener("click", cerrarModal);

document.getElementById("fondoAgenda")
    .addEventListener("click", cerrarModal);


// Cerrar la ventana al presionar ESC
document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {

        cerrarModal();

    }

});


// Mostrar las actividades al cargar la pagina
mostrarActividades();

// CUARTA ENTREGA - CLASES Y OBJETOS

class ActividadPlan {

    constructor(nombre, categoria, minutos) {
        this.nombre = nombre;
        this.categoria = categoria;
        this.minutos = minutos;
    }

    calcularHoras() {
        return this.minutos / 60;
    }

    editar(nombre, categoria, minutos) {
        this.nombre = nombre;
        this.categoria = categoria;
        this.minutos = minutos;
    }
}


// ARREGLO UNIDIMENSIONAL DE OBJETOS

const planActividades = [];

let actividadEditada = null;


// INSERTAR Y GUARDAR CAMBIOS

function guardarPlan(evento) {

    evento.preventDefault();

    let nombre = document.getElementById("nombrePlan").value.trim();
    let categoria = document.getElementById("categoriaPlan").value;
    let minutos = Number(document.getElementById("minutosPlan").value);

    if (nombre === "" || minutos <= 0) {
        alert("Completa correctamente los datos.");
        return;
    }

    if (actividadEditada === null) {

        let actividad = new ActividadPlan(
            nombre, categoria, minutos
        );

        planActividades.push(actividad);

    } else {

        actividadEditada.editar(
            nombre, categoria, minutos
        );

    }

    limpiarPlan();
    mostrarTodoPlan();
}


// MOSTRAR Y BUSCAR ACTIVIDADES

function mostrarPlan() {

    let lista = document.getElementById("listaPlan");

    let buscar = document.getElementById("buscarPlan")
        .value.toLowerCase();

    lista.innerHTML = "";

    for (let i = 0; i < planActividades.length; i++) {

        let actividad = planActividades[i];

        if (actividad.nombre.toLowerCase().includes(buscar)) {

            let fila = lista.insertRow();

            fila.insertCell().textContent = actividad.nombre;
            fila.insertCell().textContent = actividad.categoria;
            fila.insertCell().textContent = actividad.minutos;

            let acciones = fila.insertCell();

            let botonEditar = document.createElement("button");
            botonEditar.textContent = "Editar";

            botonEditar.onclick = function () {
                editarPlan(i);
            };

            let botonEliminar = document.createElement("button");
            botonEliminar.textContent = "Eliminar";

            botonEliminar.onclick = function () {
                eliminarPlan(i);
            };

            acciones.appendChild(botonEditar);
            acciones.appendChild(botonEliminar);

        }
    }

    calcularTotalPlan();
}


// EDITAR ACTIVIDAD

function editarPlan(indice) {

    actividadEditada = planActividades[indice];

    document.getElementById("nombrePlan").value =
        actividadEditada.nombre;

    document.getElementById("categoriaPlan").value =
        actividadEditada.categoria;

    document.getElementById("minutosPlan").value =
        actividadEditada.minutos;

    document.getElementById("btnGuardarPlan").textContent =
        "Guardar cambios";
}


// ELIMINAR ACTIVIDAD

function eliminarPlan(indice) {

    if (confirm("¿Deseas eliminar esta actividad?")) {

        if (actividadEditada === planActividades[indice]) {
            limpiarPlan();
        }

        planActividades.splice(indice, 1);

        mostrarPlan();
    }
}


// ORDENAR ACTIVIDADES

function ordenarPlan() {

    planActividades.sort(function (a, b) {
        return a.nombre.localeCompare(b.nombre);
    });

    mostrarPlan();
}


// MOSTRAR TODAS LAS ACTIVIDADES

function mostrarTodoPlan() {

    document.getElementById("buscarPlan").value = "";

    mostrarPlan();
}


// LIMPIAR FORMULARIO

function limpiarPlan() {

    document.getElementById("formPlan").reset();

    actividadEditada = null;

    document.getElementById("btnGuardarPlan").textContent =
        "Agregar actividad";
}


// CALCULOS Y ARREGLO BIDIMENSIONAL

function calcularTotalPlan() {

    let totalMinutos = 0;
    let totalHoras = 0;

    let resumen = [
        ["Académico", 0],
        ["Deporte", 0],
        ["Familia", 0]
    ];

    for (let i = 0; i < planActividades.length; i++) {

        totalMinutos += planActividades[i].minutos;

        totalHoras += planActividades[i].calcularHoras();

        for (let j = 0; j < resumen.length; j++) {

            if (planActividades[i].categoria === resumen[j][0]) {

                resumen[j][1]++;

            }
        }
    }

    document.getElementById("totalPlan").textContent =
        "Total de actividades: " + planActividades.length +
        " | Tiempo: " + totalMinutos + " minutos" +
        " | Horas: " + totalHoras.toFixed(2);

    document.getElementById("resumenPlan").textContent =
        resumen[0][0] + ": " + resumen[0][1] + " | " +
        resumen[1][0] + ": " + resumen[1][1] + " | " +
        resumen[2][0] + ": " + resumen[2][1];
}

mostrarPlan();