// ==================================================
// INNOVA ACADEMIA PREUNIVERSITARIA
// Oferta académica, precios, matrículas y WhatsApp
// ==================================================

"use strict";

const ofertaAcademica = {
    primaria: {
        grados: ["4.º grado", "5.º grado", "6.º grado"],
        areas: {
            "Matemática": ["Aritmética", "Álgebra", "Geometría", "Trigonometría", "Razonamiento Matemático"],
            "Comunicación": ["Razonamiento Verbal", "Lenguaje", "Literatura"],
            "Ciencia y Tecnología": ["Química", "Biología"]
        }
    },
    secundaria: {
        grados: ["1.º grado", "2.º grado", "3.º grado", "4.º grado", "5.º grado"],
        areas: {
            "Matemática": ["Aritmética", "Álgebra", "Geometría", "Trigonometría", "Razonamiento Matemático"],
            "Comunicación": ["Razonamiento Verbal", "Lenguaje", "Literatura"],
            "Ciencia y Tecnología": ["Química", "Física"]
        }
    },
    preuniversitario: {
        grados: [],
        areas: {
            "Matemática": ["Aritmética", "Álgebra", "Geometría", "Trigonometría", "Razonamiento Matemático", "Razonamiento Lógico"],
            "Ciencias": ["Física", "Química", "Biología", "Ecología"],
            "Comunicación": ["Lenguaje", "Razonamiento Verbal", "Literatura"],
            "Humanidades": ["Historia", "Geografía", "Economía"]
        }
    }
};

const preciosAcademicos = {
    primaria: { matricula: 50, ciclo: 300 },
    secundaria: { matricula: 80, ciclo: 500 },
    preuniversitario: { matricula: 100, ciclo: 800 }
};

const NOMBRE_NIVEL = {
    primaria: "Primaria",
    secundaria: "Secundaria",
    preuniversitario: "Preuniversitario"
};

const WHATSAPP_INNOVA = "51960830472";

document.addEventListener("DOMContentLoaded", iniciarINNOVA);

function iniciarINNOVA() {
    iniciarNavegacion();
    iniciarOfertaAcademica();
    iniciarMatriculas();
    iniciarBotonMatricularme();
    iniciarMediosPago();
    iniciarComprobante();
    iniciarEnvioMatricula();
}

// Navegación de anclas y cierre del menú en celulares.
function iniciarNavegacion() {
    document.querySelectorAll('.navbar a[href^="#"], a.btn[href^="#"]').forEach(enlace => {
        enlace.addEventListener("click", evento => {
            const destinoId = enlace.getAttribute("href");
            const destino = document.querySelector(destinoId);
            if (!destino) return;

            evento.preventDefault();
            destino.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", destinoId);

            const menu = document.getElementById("menuINNOVA");
            if (menu && menu.classList.contains("show") && window.bootstrap) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        });
    });
}

// Oferta académica.
function iniciarOfertaAcademica() {
    const nivelSelect = document.getElementById("nivelSelect");
    const gradoSelect = document.getElementById("gradoSelect");
    const modalidadPago = document.getElementById("modalidadPagoCiclo");

    if (nivelSelect) {
        nivelSelect.addEventListener("change", actualizarOferta);
        actualizarOferta();
    }

    if (gradoSelect) {
        gradoSelect.addEventListener("change", () => {
            if (nivelSelect && nivelSelect.value && nivelSelect.value !== "preuniversitario" && gradoSelect.value) {
                mostrarCursos(nivelSelect.value);
            } else if (nivelSelect && nivelSelect.value === "preuniversitario") {
                mostrarCursos("preuniversitario");
            }
        });
    }

    if (modalidadPago) {
        modalidadPago.addEventListener("change", calcularTotalPago);
    }
}

function actualizarOferta() {
    const nivelSelect = document.getElementById("nivelSelect");
    const gradoSelect = document.getElementById("gradoSelect");
    const cursosContainer = document.getElementById("cursosContainer");
    if (!nivelSelect || !gradoSelect || !cursosContainer) return;

    const nivel = nivelSelect.value;
    gradoSelect.innerHTML = "";

    if (!ofertaAcademica[nivel]) {
        gradoSelect.disabled = true;
        gradoSelect.innerHTML = '<option value="">Primero selecciona tu nivel</option>';
        cursosContainer.innerHTML = `
            <div class="mensaje-inicial text-center p-4">
                <h5>¡Bienvenido a INNOVA!</h5>
                <p>Selecciona tu nivel académico para conocer nuestros cursos.</p>
            </div>`;
        actualizarPrecios("");
        return;
    }

    if (nivel === "preuniversitario") {
        gradoSelect.disabled = true;
        gradoSelect.innerHTML = '<option value="">No requiere seleccionar grado</option>';
        mostrarCursos(nivel);
    } else {
        gradoSelect.disabled = false;
        gradoSelect.innerHTML = '<option value="">Selecciona tu grado</option>';
        ofertaAcademica[nivel].grados.forEach(grado => {
            const opcion = document.createElement("option");
            opcion.value = grado;
            opcion.textContent = grado;
            gradoSelect.appendChild(opcion);
        });
        cursosContainer.innerHTML = `
            <div class="mensaje-inicial text-center p-4">
                <h5>¡Muy bien!</h5>
                <p>Ahora selecciona tu grado para conocer los cursos.</p>
            </div>`;
    }

    actualizarPrecios(nivel);
}

function mostrarCursos(nivel) {
    const cursosContainer = document.getElementById("cursosContainer");
    if (!cursosContainer || !ofertaAcademica[nivel]) return;

    let contenido = `
        <div class="resultado-cursos">
            <h3 class="text-center mb-2">Nivel ${NOMBRE_NIVEL[nivel]}</h3>
            <p class="text-center text-muted mb-4">Nuestra oferta académica</p>`;

    Object.entries(ofertaAcademica[nivel].areas).forEach(([area, cursos]) => {
        contenido += `<div class="mb-4"><h4 class="titulo-area">${area}</h4><div class="row g-3">`;
        cursos.forEach(curso => {
            contenido += `
                <div class="col-md-6">
                    <div class="curso-item">
                        <span class="icono-curso">✓</span>
                        <span>${curso}</span>
                    </div>
                </div>`;
        });
        contenido += `</div></div>`;
    });

    contenido += "</div>";
    cursosContainer.innerHTML = contenido;
}

// Precios y cálculo del pago: dos cuotas agregan S/ 20 al costo del ciclo.
function actualizarPrecios(nivel) {
    const contenedor = document.getElementById("preciosAcademicos");
    const precioMatricula = document.getElementById("precioMatricula");
    const precioCiclo = document.getElementById("precioCiclo");
    if (!contenedor || !precioMatricula || !precioCiclo) return;

    if (!preciosAcademicos[nivel]) {
        contenedor.classList.add("d-none");
        const total = document.getElementById("totalMatricula");
        const detalle = document.getElementById("detalleCuotas");
        if (total) total.textContent = "S/ 0";
        if (detalle) detalle.textContent = "";
        return;
    }

    precioMatricula.textContent = `S/ ${preciosAcademicos[nivel].matricula}`;
    precioCiclo.textContent = `S/ ${preciosAcademicos[nivel].ciclo}`;
    contenedor.classList.remove("d-none");
    calcularTotalPago();
}

function calcularTotalPago() {
    const nivel = document.getElementById("nivelSelect")?.value;
    const modalidad = document.getElementById("modalidadPagoCiclo")?.value || "una";
    const totalElemento = document.getElementById("totalMatricula");
    const detalleElemento = document.getElementById("detalleCuotas");
    if (!totalElemento || !detalleElemento || !preciosAcademicos[nivel]) return;

    const { matricula, ciclo } = preciosAcademicos[nivel];
    if (modalidad === "dos") {
        const cicloConRecargo = ciclo + 20;
        const cuota = cicloConRecargo / 2;
        totalElemento.textContent = `S/ ${matricula + cicloConRecargo}`;
        detalleElemento.textContent = `Matrícula: S/ ${matricula}. Ciclo: 2 cuotas de S/ ${cuota} (total del ciclo: S/ ${cicloConRecargo}).`;
    } else {
        totalElemento.textContent = `S/ ${matricula + ciclo}`;
        detalleElemento.textContent = `Matrícula: S/ ${matricula} + ciclo: S/ ${ciclo}.`;
    }
}

// Selector de grado en la ficha de matrícula. También sincroniza el nivel
// con la sección de precios para que el monto enviado corresponda al estudiante.
function iniciarMatriculas() {
    const nivelSelect = document.getElementById("matriculaNivel");
    const gradoSelect = document.getElementById("matriculaGrado");
    const contenedorGrado = document.getElementById("contenedorGrado");
    if (!nivelSelect || !gradoSelect || !contenedorGrado) return;

    function actualizarGradosMatricula() {
        const nivel = nivelSelect.value;
        gradoSelect.innerHTML = '<option value="">Seleccione su grado</option>';

        if (nivel === "primaria" || nivel === "secundaria") {
            contenedorGrado.style.display = "block";
            gradoSelect.required = true;
            ofertaAcademica[nivel].grados.forEach(grado => {
                const opcion = document.createElement("option");
                opcion.value = grado;
                opcion.textContent = grado;
                gradoSelect.appendChild(opcion);
            });
        } else {
            contenedorGrado.style.display = "none";
            gradoSelect.required = false;
            gradoSelect.value = "";
        }

        const ofertaNivel = document.getElementById("nivelSelect");
        if (ofertaNivel && nivel && ofertaNivel.value !== nivel) {
            ofertaNivel.value = nivel;
            actualizarOferta();
        }
    }

    nivelSelect.addEventListener("change", actualizarGradosMatricula);
    actualizarGradosMatricula();
}

function iniciarBotonMatricularme() {
    const boton = document.getElementById("btnMatricularme");
    const formulario = document.getElementById("formularioMatricula");
    if (!boton || !formulario) return;

    boton.addEventListener("click", () => {
        formulario.scrollIntoView({ behavior: "smooth", block: "start" });
    });
}

// Mostrar datos bancarios elegidos.
function iniciarMediosPago() {
    const medioPago = document.getElementById("medioPago");
    const datosYape = document.getElementById("datosYape");
    const datosBCP = document.getElementById("datosBCP");
    if (!medioPago || !datosYape || !datosBCP) return;

    function actualizarMedioPago() {
        datosYape.style.display = medioPago.value === "Yape" ? "block" : "none";
        datosBCP.style.display = medioPago.value === "Transferencia BCP" ? "block" : "none";
    }
    medioPago.addEventListener("change", actualizarMedioPago);
    actualizarMedioPago();
}

// Validación del archivo. El archivo debe adjuntarse manualmente en WhatsApp:
// wa.me no permite transferir automáticamente archivos desde una página estática.
function iniciarComprobante() {
    const comprobante = document.getElementById("comprobantePago");
    const nombreComprobante = document.getElementById("nombreComprobante");
    if (!comprobante || !nombreComprobante) return;

    comprobante.addEventListener("change", () => {
        const archivo = comprobante.files[0];
        nombreComprobante.textContent = "";
        if (!archivo) return;

        const tiposPermitidos = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
        if (!tiposPermitidos.includes(archivo.type)) {
            alert("Selecciona una imagen JPG, PNG, WEBP o un PDF.");
            comprobante.value = "";
            return;
        }
        if (archivo.size > 5 * 1024 * 1024) {
            alert("El comprobante no debe superar los 5 MB.");
            comprobante.value = "";
            return;
        }
        nombreComprobante.textContent = `Archivo seleccionado: ${archivo.name}`;
    });
}

// ÚNICO evento submit: evita abrir WhatsApp dos veces.
function iniciarEnvioMatricula() {
    const formulario = document.getElementById("formularioMatricula");
    if (!formulario) return;

    formulario.addEventListener("submit", evento => {
        evento.preventDefault();

        const obtener = id => document.getElementById(id);
        const nombre = obtener("nombreEstudiante")?.value.trim() || "";
        const dni = obtener("dniEstudiante")?.value.trim() || "";
        const fecha = obtener("fechaNacimiento")?.value || "";
        const celular = obtener("celularEstudiante")?.value.trim() || "";
        const nivel = obtener("matriculaNivel")?.value || "";
        const gradoSeleccionado = obtener("matriculaGrado")?.value || "";
        const grado = gradoSeleccionado || "No corresponde";
        const modalidad = obtener("modalidadMatricula")?.value || "";
        const grupo = obtener("grupoMatricula")?.value || "";
        const medioPago = obtener("medioPago")?.value || "";
        const comprobante = obtener("comprobantePago");

        if (!nivel || !modalidad || !grupo || !medioPago) {
            alert("Completa todos los datos académicos y selecciona un medio de pago.");
            return;
        }
        if ((nivel === "primaria" || nivel === "secundaria") && !gradoSeleccionado) {
            alert("Selecciona el grado del estudiante.");
            obtener("matriculaGrado")?.focus();
            return;
        }
        if (!comprobante || !comprobante.files.length) {
            alert("Adjunta tu comprobante de pago antes de continuar.");
            return;
        }

        const nivelPrecios = preciosAcademicos[nivel];
        const formaPago = obtener("modalidadPagoCiclo")?.value || "una";
        const recargo = formaPago === "dos" ? 20 : 0;
        const total = nivelPrecios.matricula + nivelPrecios.ciclo + recargo;
        const detalleCiclo = formaPago === "dos"
            ? `2 cuotas de S/ ${(nivelPrecios.ciclo + 20) / 2} (incluye S/ 20 de recargo)`
            : `Un pago de S/ ${nivelPrecios.ciclo}`;

        const mensaje = `
¡NUEVA INSCRIPCIÓN - INNOVA ACADEMIA PREUNIVERSITARIA!

DATOS DEL ESTUDIANTE
Nombre completo: ${nombre}
DNI: ${dni}
Fecha de nacimiento: ${fecha}
Celular: ${celular}

INFORMACIÓN ACADÉMICA
Nivel: ${NOMBRE_NIVEL[nivel]}
Grado: ${grado}
Modalidad: ${modalidad}
Grupo de inicio: ${grupo}

INFORMACIÓN DEL PAGO
Medio elegido: ${medioPago}
Matrícula: S/ ${nivelPrecios.matricula}
Ciclo: ${detalleCiclo}
Total: S/ ${total}

Comprobante seleccionado: ${comprobante.files[0].name}
Adjuntaré el comprobante en este chat para validar la inscripción.

¡Gracias!`;

        const url = `https://wa.me/${WHATSAPP_INNOVA}?text=${encodeURIComponent(mensaje)}`;
        const ventana = window.open(url, "_blank");
        if (!ventana) {
            alert("El navegador bloqueó la ventana. Permite las ventanas emergentes para abrir WhatsApp.");
        }
    });
}


// Decoración automática según el mes. No altera la navegación continua.
document.addEventListener("DOMContentLoaded", () => {
    const mes = new Date().getMonth() + 1;
    const temporadas = {
        1: { clase: "summer", decoracion: "☀  Verano 2027  ☀" },
        2: { clase: "carnival", decoracion: "✦  Alegría y aprendizaje  ✦" },
        3: { clase: "school", decoracion: "✎  Inicio de clases  ✎" },
        4: { clase: "easter", decoracion: "✿  Tiempo de reflexión  ✿" },
        5: { clase: "mothers", decoracion: "✿  Feliz mes de mamá  ✿" },
        6: { clase: "fathers", decoracion: "★  Mes de papá  ★" },
        7: { clase: "patrias", decoracion: "◆  ¡Felices Fiestas Patrias!  ◆" },
        8: { clase: "summer", decoracion: "☀  Seguimos aprendiendo  ☀" },
        9: { clase: "spring", decoracion: "✿  Primavera y juventud  ✿" },
        10: { clase: "purple", decoracion: "✦  Octubre de tradición  ✦" },
        11: { clase: "study", decoracion: "✎  Preparándonos para nuevos retos  ✎" },
        12: { clase: "christmas", decoracion: "✦  Feliz Navidad  ✦" }
    };
    const temporada = temporadas[mes] || { clase: "normal", decoracion: "INNOVA" };
    document.body.dataset.season = temporada.clase;
    const navbar = document.querySelector(".navbar");
    if (navbar) navbar.dataset.seasonDecoration = temporada.decoracion;
});


// Inicio explícito del carrusel: asegura reproducción automática cada 5 segundos.
document.addEventListener("DOMContentLoaded", () => {
    const carruselElement = document.getElementById("carruselFlyersINNOVA");
    if (carruselElement && window.bootstrap && window.bootstrap.Carousel) {
        const carrusel = window.bootstrap.Carousel.getOrCreateInstance(carruselElement, {
            interval: 5000,
            ride: "carousel",
            pause: false,
            wrap: true,
            touch: true
        });
        carrusel.cycle();
    }

    // Efecto de nieve solo durante diciembre.
    if (document.body.dataset.season === "christmas" && !document.getElementById("innova-nieve")) {
        const capaNieve = document.createElement("div");
        capaNieve.id = "innova-nieve";
        capaNieve.setAttribute("aria-hidden", "true");
        const cantidadCopos = window.matchMedia("(max-width: 600px)").matches ? 24 : 48;
        for (let i = 0; i < cantidadCopos; i++) {
            const copo = document.createElement("span");
            copo.className = "copo";
            copo.textContent = i % 3 === 0 ? "❄" : "❅";
            copo.style.left = `${(i * 37) % 100}%`;
            copo.style.fontSize = `${10 + (i % 5) * 3}px`;
            copo.style.animationDuration = `${8 + (i % 9)}s`;
            copo.style.animationDelay = `-${(i % 14)}s`;
            copo.style.opacity = `${0.45 + (i % 5) * 0.1}`;
            capaNieve.appendChild(copo);
        }
        document.body.appendChild(capaNieve);
    }
});
