/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */


"use strict";
/* =========================================================
   matricula.js  -  Página Matrícula 2027
   Constantes, arreglos 1D y 2D, operadores, estructuras de
   control, funciones, prompt/confirm/alert y DOM.
   ========================================================= */
 
/* ---------- 1. TIPOS DE DATOS ---------- */
const ANIO_MATRICULA = 2027;          // constante numérica
const EDAD_MINIMA = 6;                // constante numérica
const EDAD_MAXIMA = 11;               // constante numérica
let totalRequisitos = 0;              // variable numérica
let enviadas = 0;                     // variable numérica (solicitudes enviadas en esta sesión)
 
/* ---------- 2. ARREGLOS ---------- */
// Arreglo unidimensional
const requisitos = [
    "DNI del estudiante",
    "DNI del padre, madre o apoderado",
    "Partida de nacimiento",
    "Certificado o constancia de estudios (si viene de otra institución)",
    "Carné de vacunación"
];
 
// Arreglo bidimensional: [grado, secciones, vacantes]
const vacantes = [
    ["1.° grado", 2, 12],
    ["2.° grado", 2, 5],
    ["3.° grado", 2, 8],
    ["4.° grado", 2, 0],
    ["5.° grado", 2, 6],
    ["6.° grado", 2, 4]
];
 
/* ---------- 3. FUNCIONES ---------- */
 
// FOREACH: crea la lista de requisitos con casillas
function crearRequisitos() {
    const lista = document.getElementById("listaRequisitos");
    totalRequisitos = requisitos.length;
 
    requisitos.forEach(function (texto, i) {
        const li = document.createElement("li");
        const label = document.createElement("label");
        const check = document.createElement("input");
        check.type = "checkbox";
        check.id = "req" + i;
        check.addEventListener("change", function () {
            // DOM: el <li> es el padre del <label> que contiene la casilla
            check.parentNode.parentNode.classList.toggle("listo", check.checked);
            actualizarProgreso();
        });
        label.append(check, document.createTextNode(texto));
        li.appendChild(label);
        lista.appendChild(li);
    });
    actualizarProgreso();
}
 
// WHILE: cuenta requisitos marcados y actualiza la barra
function actualizarProgreso() {
    let marcados = 0;
    let i = 0;
    while (i < totalRequisitos) {
        if (document.getElementById("req" + i).checked) {
            marcados++;
        }
        i++;
    }
 
    const porcentaje = Math.round((marcados / totalRequisitos) * 100);
    const barra = document.getElementById("barraRelleno");
    barra.style.width = porcentaje + "%";
 
    // IF - ELSE IF - ELSE
    let mensaje;
    if (porcentaje === 100) {
        barra.style.backgroundColor = "#067647";
        mensaje = "Documentos completos (" + porcentaje + "%)";
    } else if (porcentaje >= 50) {
        barra.style.backgroundColor = "#f2bd2e";
        mensaje = "Vas bien: " + marcados + " de " + totalRequisitos + " (" + porcentaje + "%)";
    } else {
        barra.style.backgroundColor = "#b54708";
        mensaje = "Reunidos: " + marcados + " de " + totalRequisitos + " (" + porcentaje + "%)";
    }
    document.getElementById("textoProgreso").textContent = mensaje;
}
 
// Grados cuyas vacantes ya se consultaron (solo esos se muestran en la tabla)
const gradosConsultados = [];

// FOR: dibuja la tabla de vacantes y llena el <select> de grados
function dibujarVacantes() {
    const cuerpo = document.querySelector("#tablaVacantes tbody");
    const select = document.getElementById("grado");
    cuerpo.replaceChildren();
 
    // Solo se agregan las opciones la primera vez
    const primeraVez = select.options.length === 1;
 
    for (let i = 0; i < vacantes.length; i++) {
        const fila = document.createElement("tr");
        const c1 = document.createElement("td");
        const c2 = document.createElement("td");
        const c3 = document.createElement("td");
 
        c1.textContent = vacantes[i][0];
        c2.textContent = vacantes[i][1];
        c2.className = "centro";
        if (gradosConsultados.includes(i)) {
            c3.className = "centro " + (vacantes[i][2] > 0 ? "con-vacante" : "sin-vacante");
            c3.textContent = vacantes[i][2] > 0 ? vacantes[i][2] : "Completo";
        } else {
            c3.className = "centro";
            c3.textContent = "—";
        }
 
        fila.append(c1, c2, c3);
        cuerpo.appendChild(fila);
 
        if (primeraVez) {
            const op = document.createElement("option");
            op.value = i;
            op.textContent = vacantes[i][0];
            select.appendChild(op);

            const opConsulta = document.createElement("option");
            opConsulta.value = i;
            opConsulta.textContent = vacantes[i][0];
            document.getElementById("gradoConsulta").appendChild(opConsulta);
        }
    }
}
 
// Consulta rápida de vacantes: muestra el resultado en la propia página
function consultarGrado() {
    const lista = document.getElementById("gradoConsulta");
    const mensaje = document.getElementById("mensajeConsulta");

    if (lista.value === "") {
        mensaje.textContent = "Elige un grado para consultar sus vacantes.";
        return;
    }

    const indice = parseInt(lista.value, 10);
    const dato = vacantes[indice];

    if (!gradosConsultados.includes(indice)) {
        gradosConsultados.push(indice);
    }
    dibujarVacantes();

    if (dato[2] > 0) {
        mensaje.textContent = dato[0] + ": hay " + dato[2] + " vacantes disponibles.";
    } else {
        mensaje.textContent = dato[0] + ": no hay vacantes disponibles.";
    }
}
 
// OPERADORES ARITMÉTICOS: edad cumplida al 31 de marzo del año de matrícula
function calcularEdad(fechaTexto) {
    const nac = new Date(fechaTexto + "T00:00:00");
    const referencia = new Date(ANIO_MATRICULA, 2, 31);   // 31 de marzo
    let edad = referencia.getFullYear() - nac.getFullYear();
 
    const mesNac = nac.getMonth();
    const diaNac = nac.getDate();
    // Si aún no cumple años a la fecha de referencia, se resta 1
    if (mesNac > 2 || (mesNac === 2 && diaNac > 31)) {
        edad--;
    }
    return edad;
}
 
// SWITCH-CASE: grado sugerido (índice) según la edad
function gradoSugerido(edad) {
    switch (edad) {
        case 6:  return 0;
        case 7:  return 1;
        case 8:  return 2;
        case 9:  return 3;
        case 10: return 4;
        case 11: return 5;
        default: return -1;
    }
}
 
// DOM: marca un campo como válido / con error usando nextElementSibling y parentElement
function marcarCampo(campo, esValido, mensaje) {
    const contenedor = campo.parentElement;
    const msg = campo.nextElementSibling;
 
    contenedor.classList.toggle("error", !esValido);
    contenedor.classList.toggle("ok", esValido);
    if (msg) {
        msg.textContent = mensaje;
    }
    return esValido;
}
 
// Validaciones individuales (IF - ELSE IF anidados)
function validarTexto(campo, etiqueta) {
    const valor = campo.value.trim();
    if (valor === "") {
        return marcarCampo(campo, false, "Ingresa " + etiqueta + ".");
    } else if (valor.length < 5) {
        return marcarCampo(campo, false, "Escribe nombres y apellidos completos.");
    } else if (/\d/.test(valor)) {
        return marcarCampo(campo, false, "No debe contener números.");
    }
    return marcarCampo(campo, true, "✔ Correcto");
}
 
function validarDni() {
    const campo = document.getElementById("dni");
    const valor = campo.value.trim();
    if (valor === "") {
        return marcarCampo(campo, false, "Ingresa el DNI.");
    } else if (!/^\d{8}$/.test(valor)) {
        return marcarCampo(campo, false, "El DNI debe tener 8 dígitos.");
    }
    return marcarCampo(campo, true, "✔ Correcto");
}
 
function validarTelefono() {
    const campo = document.getElementById("telefono");
    const valor = campo.value.trim();
    if (valor === "") {
        return marcarCampo(campo, false, "Ingresa un celular.");
    } else if (!/^9\d{8}$/.test(valor)) {
        return marcarCampo(campo, false, "Debe tener 9 dígitos y empezar con 9.");
    }
    return marcarCampo(campo, true, "✔ Correcto");
}
 
function validarCorreo() {
    const campo = document.getElementById("correo");
    const valor = campo.value.trim();
    if (valor === "") {
        return marcarCampo(campo, false, "Ingresa un correo.");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
        return marcarCampo(campo, false, "Correo no válido.");
    }
    return marcarCampo(campo, true, "✔ Correcto");
}
 
function validarSelect(campo, etiqueta) {
    if (campo.value === "") {
        return marcarCampo(campo, false, "Selecciona " + etiqueta + ".");
    }
    return marcarCampo(campo, true, "✔ Correcto");
}
 
// Validación de fecha con edad y comparación con el grado elegido
function validarNacimiento() {
    const campo = document.getElementById("nacimiento");
    if (campo.value === "") {
        return marcarCampo(campo, false, "Ingresa la fecha de nacimiento.");
    }
 
    const edad = calcularEdad(campo.value);
    if (edad < EDAD_MINIMA) {
        return marcarCampo(campo, false, "Edad al 31/03/" + ANIO_MATRICULA + ": " + edad + " años. La primaria inicia a los 6.");
    } else if (edad > EDAD_MAXIMA) {
        return marcarCampo(campo, false, "Edad al 31/03/" + ANIO_MATRICULA + ": " + edad + " años. Consulta en secretaría.");
    }
 
    const idx = gradoSugerido(edad);
    return marcarCampo(campo, true, "✔ Edad: " + edad + " años · Grado sugerido: " + vacantes[idx][0]);
}
 
function validarAcepto() {
    const campo = document.getElementById("acepto");
    const msg = campo.parentElement.nextElementSibling;
    const ok = campo.checked;
    msg.textContent = ok ? "" : "Debes aceptar la declaración.";
    return ok;
}
 
// Genera un código de matrícula (arreglo de caracteres + operadores)
function generarCodigo() {
    const numero = Math.floor(Math.random() * 9000) + 1000;
    return "MAT-" + ANIO_MATRICULA + "-" + numero;
}
 
// Envío del formulario: CONFIRM, ALERT y ventana flotante
function enviarFormulario(evento) {
    evento.preventDefault();
 
    // Se evalúan todas (sin cortar en la primera) para marcar cada campo
    const resultados = [
        validarTexto(document.getElementById("apoderado"), "el nombre del apoderado"),
        validarDni(),
        validarSelect(document.getElementById("parentesco"), "el parentesco"),
        validarTelefono(),
        validarCorreo(),
        validarTexto(document.getElementById("estudiante"), "el nombre del estudiante"),
        validarNacimiento(),
        validarSelect(document.getElementById("grado"), "un grado"),
        validarAcepto()
    ];
 
    // Operador lógico: todos deben ser verdaderos
    let todoCorrecto = true;
    resultados.forEach(function (r) {
        todoCorrecto = todoCorrecto && r;
    });
 
    if (!todoCorrecto) {
        alert("Revisa los campos marcados en rojo antes de enviar.");
        return;
    }
 
    const idxGrado = parseInt(document.getElementById("grado").value, 10);
    const edad = calcularEdad(document.getElementById("nacimiento").value);
    const sugerido = gradoSugerido(edad);
 
    // IF anidado: vacantes y coherencia con la edad
    if (vacantes[idxGrado][2] === 0) {
        alert("El " + vacantes[idxGrado][0] + " no tiene vacantes disponibles. Elige otro grado o consulta en secretaría.");
        return;
    } else if (idxGrado !== sugerido) {
        const seguir = confirm(
            "Por su edad (" + edad + " años) se sugiere " + vacantes[sugerido][0] +
            ", pero elegiste " + vacantes[idxGrado][0] + ".\n¿Deseas continuar de todas formas?"
        );
        if (!seguir) {
            return;
        }
    }
 
    const confirmar = confirm("¿Confirmas el envío de la solicitud de matrícula?");
    if (!confirmar) {
        return;
    }
 
    // Se descuenta una vacante y se actualiza la tabla
    vacantes[idxGrado][2]--;
    enviadas++;
    dibujarVacantes();
 
    mostrarResumen(idxGrado, edad);
    document.getElementById("formMatricula").reset();
    limpiarMarcas();
    actualizarContador();
}
 
// VENTANA FLOTANTE con el resumen
function mostrarResumen(idxGrado, edad) {
    const contenido = document.createElement("div");
 
    const parrafo = document.createElement("p");
    parrafo.textContent = "Tu solicitud fue registrada. Guarda este código:";
    const codigo = document.createElement("span");
    codigo.className = "codigo-mat";
    codigo.textContent = generarCodigo();
 
    const dl = document.createElement("dl");
    const datos = [
        ["Estudiante", document.getElementById("estudiante").value.trim()],
        ["Edad al 31/03/" + ANIO_MATRICULA, edad + " años"],
        ["Grado solicitado", vacantes[idxGrado][0]],
        ["Apoderado", document.getElementById("apoderado").value.trim()],
        ["Correo", document.getElementById("correo").value.trim()],
        ["Solicitudes enviadas en esta sesión", String(enviadas)]
    ];
    datos.forEach(function (par) {
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = par[0];
        dd.textContent = par[1];
        dl.append(dt, dd);
    });
 
    const nota = document.createElement("p");
    nota.className = "nota-pie";
    nota.textContent = "La secretaría confirmará la matrícula tras revisar los documentos.";
 
    contenido.append(parrafo, codigo, dl, nota);
    abrirModal("¡Solicitud enviada!", contenido);
}
 
function limpiarMarcas() {
    const campos = document.querySelectorAll("#formMatricula .campo");
    campos.forEach(function (c) {
        c.classList.remove("error", "ok");
        const msg = c.querySelector(".msg");
        if (msg) {
            msg.textContent = "";
        }
    });
}
 
function actualizarContador() {
    const obs = document.getElementById("obs");
    document.getElementById("contador").textContent = obs.value.length + " / " + obs.maxLength;
}
 
/* ---------- 4. EVENTOS E INICIO ---------- */
crearRequisitos();
dibujarVacantes();
 
document.getElementById("formMatricula").addEventListener("submit", enviarFormulario);
document.getElementById("btnConsultar").addEventListener("click", consultarGrado);
document.getElementById("obs").addEventListener("input", actualizarContador);
 
document.getElementById("btnReset").addEventListener("click", function () {
    document.getElementById("formMatricula").reset();
    limpiarMarcas();
    actualizarContador();
});
 
// Validación en vivo al salir de cada campo
document.getElementById("apoderado").addEventListener("blur", function () { validarTexto(this, "el nombre del apoderado"); });
document.getElementById("estudiante").addEventListener("blur", function () { validarTexto(this, "el nombre del estudiante"); });
document.getElementById("dni").addEventListener("blur", validarDni);
document.getElementById("telefono").addEventListener("blur", validarTelefono);
document.getElementById("correo").addEventListener("blur", validarCorreo);
document.getElementById("nacimiento").addEventListener("change", validarNacimiento);
document.getElementById("parentesco").addEventListener("change", function () { validarSelect(this, "el parentesco"); });
document.getElementById("grado").addEventListener("change", function () { validarSelect(this, "un grado"); });
