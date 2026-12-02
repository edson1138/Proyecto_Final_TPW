/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

"use strict";
/* =========================================================
   niveles.js  -  Página Niveles y Grados
   Tipos de datos, arreglos 1D y 2D, operadores, estructuras
   de control, funciones, prompt/confirm/alert y DOM.
   ========================================================= */
 
/* ---------- 1. TIPOS DE DATOS ---------- */
const ANIO = 2027;                                   // constante numérica
const INSTITUCION = "I.E. N.° 40157 Jorge Luis Borges"; // constante de texto
let gradoActual = -1;                                // variable numérica (-1 = ninguno)
let nombreEstudiante = "";                           // variable de texto
let cuadroVisible = false;                           // variable booleana
 
/* ---------- 2. ARREGLOS ---------- */
// Arreglo unidimensional
const grados = ["1.° grado", "2.° grado", "3.° grado", "4.° grado", "5.° grado", "6.° grado"];
 
const areas = [
    "Matemática", "Comunicación", "Personal Social", "Ciencia y Tecnología",
    "Educación Religiosa", "Arte y Cultura", "Educación Física", "Inglés", "Tutoría"
];
 
const enfoques = [
    "Resuelve problemas de cantidad, forma, cambio y datos.",
    "Se comunica oralmente, lee y escribe textos.",
    "Construye su identidad y convive con los demás.",
    "Indaga, explica el mundo físico y diseña soluciones.",
    "Reconoce valores y los vive en comunidad.",
    "Aprecia y crea manifestaciones artísticas.",
    "Desarrolla su cuerpo y hábitos saludables.",
    "Se comunica en una lengua extranjera.",
    "Acompañamiento socioafectivo y de convivencia."
];
 
// Arreglo bidimensional: horas[grado][área]
const horas = [
    [7, 7, 3, 3, 2, 2, 2, 2, 2],   // 1.°
    [7, 7, 3, 3, 2, 2, 2, 2, 2],   // 2.°
    [7, 6, 3, 4, 2, 2, 2, 2, 2],   // 3.°
    [7, 6, 3, 4, 2, 2, 2, 2, 2],   // 4.°
    [6, 6, 3, 4, 2, 2, 2, 3, 2],   // 5.°
    [6, 6, 3, 4, 2, 2, 2, 3, 2]    // 6.°
];
 
// Arreglo de objetos para las tarjetas de ciclos
const ciclos = [
    { nombre: "III ciclo", grados: "1.° y 2.° grado", edad: "6 a 7 años",
      texto: "Se consolida la lectoescritura y el pensamiento matemático básico mediante el juego y la exploración." },
    { nombre: "IV ciclo", grados: "3.° y 4.° grado", edad: "8 a 9 años",
      texto: "Se fortalece la comprensión lectora, el razonamiento y la indagación científica." },
    { nombre: "V ciclo", grados: "5.° y 6.° grado", edad: "10 a 11 años",
      texto: "Se desarrolla el pensamiento crítico y la autonomía para la transición a secundaria." }
];
 
/* ---------- 3. FUNCIONES ---------- */
 
// Estructura SWITCH-CASE: devuelve el ciclo según el índice del grado
function obtenerCiclo(indice) {
    switch (indice) {
        case 0:
        case 1:
            return "III ciclo";
        case 2:
        case 3:
            return "IV ciclo";
        case 4:
        case 5:
            return "V ciclo";
        default:
            return "Sin ciclo";
    }
}
 
// Estructura WHILE: suma las horas de un grado
function sumarHoras(indice) {
    let total = 0;
    let i = 0;
    while (i < horas[indice].length) {
        total += horas[indice][i];   // operador aritmético
        i++;
    }
    return total;
}
 
// Estructura FOREACH: crea las tarjetas de ciclos
function crearTarjetasCiclos() {
    const contenedor = document.getElementById("tarjetasCiclos");
    ciclos.forEach(function (c) {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta-ciclo";
 
        const titulo = document.createElement("h3");
        titulo.textContent = c.nombre;
        const edad = document.createElement("span");
        edad.className = "edad";
        edad.textContent = c.edad;
        const g = document.createElement("p");
        g.innerHTML = "<strong>" + c.grados + "</strong>";
        const t = document.createElement("p");
        t.textContent = c.texto;
 
        tarjeta.append(titulo, edad, g, t);
        contenedor.appendChild(tarjeta);
    });
}
 
// Estructura FOR: crea los botones de grados
function crearBotonesGrado() {
    const contenedor = document.getElementById("botonesGrado");
    for (let i = 0; i < grados.length; i++) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "btn-grado";
        b.textContent = grados[i];
        b.addEventListener("click", function () {
            mostrarGrado(i);
        });
        contenedor.appendChild(b);
    }
}
 
// Muestra la tabla de áreas de un grado
function mostrarGrado(indice) {
    gradoActual = indice;
 
    // Marcar el botón activo recorriendo los hijos del contenedor
    const botones = document.getElementById("botonesGrado").children;
    for (let i = 0; i < botones.length; i++) {
        botones[i].classList.toggle("activo", i === indice);
    }
 
    const total = sumarHoras(indice);
    const ciclo = obtenerCiclo(indice);
 
    // Estructura IF - ELSE IF - ELSE
    let mensaje;
    if (total >= 30) {
        mensaje = "Jornada completa de 30 horas pedagógicas semanales.";
    } else if (total >= 25) {
        mensaje = "Jornada intermedia.";
    } else {
        mensaje = "Jornada reducida.";
    }
 
    const cont = document.getElementById("resultadoGrado");
    cont.replaceChildren();
    // Reinicia la animación
    cont.classList.remove("resultado");
    void cont.offsetWidth;
    cont.classList.add("resultado");
 
    const h = document.createElement("h3");
    h.style.color = "#073969";
    h.textContent = grados[indice] + " · " + ciclo;
    cont.appendChild(h);
 
    const tabla = document.createElement("table");
    tabla.className = "tabla";
    tabla.innerHTML = "<thead><tr><th>Área curricular</th><th class='centro'>Horas/semana</th></tr></thead>";
    const tbody = document.createElement("tbody");
 
    for (let j = 0; j < areas.length; j++) {
        const fila = document.createElement("tr");
        const c1 = document.createElement("td");
        const c2 = document.createElement("td");
        c1.textContent = areas[j];
        c2.textContent = horas[indice][j];
        c2.className = "centro";
        fila.append(c1, c2);
        tbody.appendChild(fila);
    }
    tabla.appendChild(tbody);
 
    const pie = document.createElement("tfoot");
    pie.innerHTML = "<tr><td>Total semanal</td><td class='centro'>" + total + "</td></tr>";
    tabla.appendChild(pie);
 
    const envoltura = document.createElement("div");
    envoltura.className = "tabla-scroll";
    envoltura.appendChild(tabla);
    cont.appendChild(envoltura);
 
    const p = document.createElement("p");
    p.className = "nota-pie";
    p.textContent = mensaje;
    cont.appendChild(p);
}
 
// Valida y guarda el nombre (IF - ELSE IF - ELSE). Devuelve true si se guardó
function guardarNombre(texto) {
    const limpio = texto.trim();
    const msg = document.getElementById("msgNombre");
 
    if (limpio === "") {
        msg.textContent = "No escribiste ningún nombre.";
        return false;
    } else if (limpio.length < 3) {
        msg.textContent = "El nombre debe tener al menos 3 caracteres.";
        return false;
    } else if (/\d/.test(limpio)) {
        msg.textContent = "El nombre no debe contener números.";
        return false;
    }
 
    nombreEstudiante = limpio;
    msg.textContent = "";
    document.getElementById("saludo").textContent =
        "¡Bienvenido(a), " + nombreEstudiante + "! Estás explorando la oferta académica " + ANIO + " de " + INSTITUCION + ".";
    return true;
}
 
// Opción 1: campo de texto + botón
function guardarDesdeCampo() {
    const campo = document.getElementById("inputNombre");
    if (guardarNombre(campo.value)) {
        campo.value = "";
    }
}
 
// VENTANA FLOTANTE con el detalle del grado
function verDetalle() {
    if (gradoActual === -1) {
        alert("Primero selecciona un grado.");
        return;
    }
    const lista = document.createElement("dl");
    areas.forEach(function (area, k) {
        const dt = document.createElement("dt");
        dt.textContent = area + " (" + horas[gradoActual][k] + " h)";
        const dd = document.createElement("dd");
        dd.textContent = enfoques[k];
        lista.append(dt, dd);
    });
    abrirModal(grados[gradoActual] + " · " + obtenerCiclo(gradoActual), lista);
}
 
// CONFIRM + FOR anidado: cuadro general 6 x 9 con totales
function alternarCuadro() {
    const cont = document.getElementById("cuadroGeneral");
    const boton = document.getElementById("btnCuadro");
 
    if (cuadroVisible) {
        cont.replaceChildren();
        cuadroVisible = false;
        boton.textContent = "Mostrar cuadro general";
        return;
    }
 
    const ok = confirm("¿Deseas ver el cuadro general de los 6 grados?");
    if (!ok) {
        return;
    }
 
    const tabla = document.createElement("table");
    tabla.className = "tabla";
    tabla.innerHTML = "<caption>Horas semanales por grado y área</caption>";
 
    let encabezado = "<thead><tr><th>Área</th>";
    for (let g = 0; g < grados.length; g++) {
        encabezado += "<th class='centro'>" + (g + 1) + ".°</th>";
    }
    encabezado += "</tr></thead>";
    tabla.innerHTML += encabezado;
 
    const tbody = document.createElement("tbody");
    for (let a = 0; a < areas.length; a++) {
        const fila = document.createElement("tr");
        let celdas = "<td>" + areas[a] + "</td>";
        for (let g = 0; g < grados.length; g++) {
            celdas += "<td class='centro'>" + horas[g][a] + "</td>";
        }
        fila.innerHTML = celdas;
        tbody.appendChild(fila);
    }
    tabla.appendChild(tbody);
 
    let totales = "<tr><td>Total</td>";
    for (let g = 0; g < grados.length; g++) {
        totales += "<td class='centro'>" + sumarHoras(g) + "</td>";
    }
    totales += "</tr>";
    const tfoot = document.createElement("tfoot");
    tfoot.innerHTML = totales;
    tabla.appendChild(tfoot);
 
    cont.replaceChildren(tabla);
    cuadroVisible = true;
    boton.textContent = "Ocultar cuadro general";
}
 
/* ---------- 4. EVENTOS E INICIO ---------- */
crearTarjetasCiclos();
crearBotonesGrado();
 
document.getElementById("btnGuardarNombre").addEventListener("click", guardarDesdeCampo);
document.getElementById("inputNombre").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        guardarDesdeCampo();
    }
});
document.getElementById("btnDetalle").addEventListener("click", verDetalle);
document.getElementById("btnCuadro").addEventListener("click", alternarCuadro);

