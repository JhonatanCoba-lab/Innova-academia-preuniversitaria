
// ==================================================
// INNOVA ACADEMIA PREUNIVERSITARIA
// SISTEMA DE OFERTA ACADÉMICA Y MATRÍCULAS
// ==================================================


// 1. BASE DE DATOS ACADÉMICA

const ofertaAcademica = {

    primaria: {
        grados: ["4.º grado", "5.º grado", "6.º grado"],
        areas: {
            "Matemática": [
                "Aritmética",
                "Álgebra",
                "Geometría",
                "Trigonometría",
                "Razonamiento Matemático"
            ],
            "Comunicación": [
                "Razonamiento Verbal",
                "Lenguaje",
                "Literatura"
            ],
            "Ciencia y Tecnología": [
                "Química",
                "Biología"
            ]
        }
    },

    secundaria: {
        grados: [
            "1.º grado",
            "2.º grado",
            "3.º grado",
            "4.º grado",
            "5.º grado"
        ],
        areas: {
            "Matemática": [
                "Aritmética",
                "Álgebra",
                "Geometría",
                "Trigonometría",
                "Razonamiento Matemático"
            ],
            "Comunicación": [
                "Razonamiento Verbal",
                "Lenguaje",
                "Literatura"
            ],
            "Ciencia y Tecnología": [
                "Química",
                "Física"
            ]
        }
    },

    preuniversitario: {
        grados: [],
        areas: {
            "Matemática": [
                "Aritmética",
                "Álgebra",
                "Geometría",
                "Trigonometría",
                "Razonamiento Matemático",
                "Razonamiento Lógico"
            ],
            "Ciencias": [
                "Física",
                "Química",
                "Biología",
                "Ecología"
            ],
            "Comunicación": [
                "Lenguaje",
                "Razonamiento Verbal",
                "Literatura"
            ],
            "Humanidades": [
                "Historia",
                "Geografía",
                "Economía"
            ]
        }
    }

};


// 2. PRECIOS DE INNOVA

const preciosAcademicos = {
    primaria: {
        matricula: 50,
        ciclo: 300
    },
    secundaria: {
        matricula: 80,
        ciclo: 500
    },
    preuniversitario: {
        matricula: 100,
        ciclo: 800
    }
};


// 3. INICIAR TODO EL SISTEMA

function iniciarINNOVA() {

    iniciarOfertaAcademica();
    iniciarMatriculas();
    iniciarEnvioMatricula();
    iniciarBotonMatricularme();

}


// 4. OFERTA ACADÉMICA

function iniciarOfertaAcademica() {

    const nivelSelect = document.getElementById("nivelSelect");
    const gradoSelect = document.getElementById("gradoSelect");

    if (!nivelSelect || !gradoSelect) {
        return;
    }

    // Cuando cambia el nivel académico

    nivelSelect.addEventListener("change", actualizarOferta);

    // Cuando cambia el grado

    gradoSelect.addEventListener("change", function () {

        const nivel = nivelSelect.value;

        if (
            nivel &&
            nivel !== "preuniversitario" &&
            this.value
        ) {
            mostrarCursos(nivel);
        } else {

            const cursosContainer =
                document.getElementById("cursosContainer");

            if (cursosContainer) {
                cursosContainer.innerHTML = `
                    <div class="mensaje-inicial text-center p-4">
                        <p>
                            Selecciona tu grado para visualizar los cursos.
                        </p>
                    </div>
                `;
            }
        }
    });

    // Inicializar selector de pago

    const modalidadPagoCiclo =
        document.getElementById("modalidadPagoCiclo");

    if (modalidadPagoCiclo) {
        modalidadPagoCiclo.addEventListener(
            "change",
            calcularTotalPago
        );
    }

    // Estado inicial

    actualizarOferta();

}


// 5. ACTUALIZAR OFERTA SEGÚN EL NIVEL

function actualizarOferta() {

    const nivelSelect = document.getElementById("nivelSelect");
    const gradoSelect = document.getElementById("gradoSelect");
    const cursosContainer = document.getElementById("cursosContainer");

    if (!nivelSelect || !gradoSelect || !cursosContainer) {
        return;
    }

    const nivel = nivelSelect.value;

    gradoSelect.innerHTML = "";
    cursosContainer.innerHTML = "";

    // Actualizar precios

    actualizarPrecios(nivel);

    // Si no seleccionó nivel

    if (!nivel || !ofertaAcademica[nivel]) {

        gradoSelect.disabled = true;

        gradoSelect.innerHTML = `
            <option value="">
                Primero selecciona tu nivel
            </option>
        `;

        cursosContainer.innerHTML = `
            <div class="mensaje-inicial text-center p-4">
                <h5>¡Bienvenido a INNOVA!</h5>
                <p>
                    Selecciona tu nivel académico
                    para conocer nuestros cursos.
                </p>
            </div>
        `;

        return;
    }

    // Preuniversitario no necesita grado

    if (nivel === "preuniversitario") {

        gradoSelect.disabled = true;

        gradoSelect.innerHTML = `
            <option value="">
                No requiere seleccionar grado
            </option>
        `;

        mostrarCursos(nivel);

        return;
    }

    // Cargar grados de Primaria o Secundaria

    gradoSelect.disabled = false;

    gradoSelect.innerHTML = `
        <option value="">
            Selecciona tu grado
        </option>
    `;

    ofertaAcademica[nivel].grados.forEach(function (grado) {

        const opcion = document.createElement("option");

        opcion.value = grado;
        opcion.textContent = grado;

        gradoSelect.appendChild(opcion);

    });

    cursosContainer.innerHTML = `
        <div class="mensaje-inicial text-center p-4">
            <h5>¡Muy bien!</h5>
            <p>
                Ahora selecciona tu grado
                para conocer los cursos.
            </p>
        </div>
    `;

}


// 6. ACTUALIZAR PRECIOS SEGÚN EL NIVEL

function actualizarPrecios(nivel) {

    const contenedorPrecios =
        document.getElementById("preciosAcademicos");

    const precioMatricula =
        document.getElementById("precioMatricula");

    const precioCiclo =
        document.getElementById("precioCiclo");

    if (!contenedorPrecios || !precioMatricula || !precioCiclo) {
        return;
    }

    if (!preciosAcademicos[nivel]) {

        contenedorPrecios.classList.add("d-none");

        const totalMatricula =
            document.getElementById("totalMatricula");

        const detalleCuotas =
            document.getElementById("detalleCuotas");

        if (totalMatricula) totalMatricula.textContent = "S/ 0";
        if (detalleCuotas) detalleCuotas.textContent = "";

        return;
    }

    precioMatricula.textContent =
        "S/ " + preciosAcademicos[nivel].matricula;

    precioCiclo.textContent =
        "S/ " + preciosAcademicos[nivel].ciclo;

    contenedorPrecios.classList.remove("d-none");

    calcularTotalPago();

}


// 7. CALCULAR TOTAL DE MATRÍCULA Y CICLO

function calcularTotalPago() {

    const nivelSelect = document.getElementById("nivelSelect");
    const modalidadPagoCiclo =
        document.getElementById("modalidadPagoCiclo");

    const totalMatricula =
        document.getElementById("totalMatricula");

    const detalleCuotas =
        document.getElementById("detalleCuotas");

    if (
        !nivelSelect ||
        !modalidadPagoCiclo ||
        !totalMatricula ||
        !detalleCuotas
    ) {
        return;
    }

    const nivel = nivelSelect.value;
    const modalidad = modalidadPagoCiclo.value;

    if (!preciosAcademicos[nivel]) {
        return;
    }

    const matricula = preciosAcademicos[nivel].matricula;
    const ciclo = preciosAcademicos[nivel].ciclo;

    if (modalidad === "dos") {

        // Se agrega S/ 20 al costo del ciclo

        const cicloConRecargo = ciclo + 20;
        const cuota = cicloConRecargo / 2;
        const total = matricula + cicloConRecargo;

        totalMatricula.textContent = "S/ " + total;

        detalleCuotas.textContent =
            "Matrícula: S/ " + matricula +
            ". Ciclo: 2 cuotas de S/ " + cuota +
            " (total del ciclo: S/ " + cicloConRecargo + ").";

    } else {

        // Un solo pago, sin recargo

        const total = matricula + ciclo;

        totalMatricula.textContent = "S/ " + total;

        detalleCuotas.textContent =
            "Matrícula: S/ " + matricula +
            " + ciclo: S/ " + ciclo + ".";

    }

}


// 8. MOSTRAR LOS CURSOS POR ÁREAS

function mostrarCursos(nivel) {

    const cursosContainer =
        document.getElementById("cursosContainer");

    if (!cursosContainer || !ofertaAcademica[nivel]) {
        return;
    }

    const areas = ofertaAcademica[nivel].areas;

    const nombresNiveles = {
        primaria: "Nivel Primaria",
        secundaria: "Nivel Secundaria",
        preuniversitario: "Nivel Preuniversitario"
    };

    let contenido = `

        <div class="resultado-cursos">

            <h3 class="text-center mb-2">
                ${nombresNiveles[nivel]}
            </h3>

            <p class="text-center text-muted mb-4">
                Nuestra oferta académica
            </p>

    `;

    Object.keys(areas).forEach(function (area) {

        contenido += `

            <div class="mb-4">

                <h4 class="titulo-area">
                    ${area}
                </h4>

                <div class="row g-3">

        `;

        areas[area].forEach(function (curso) {

            contenido += `

                <div class="col-md-6">

                    <div class="curso-item">

                        <span class="icono-curso">✓</span>

                        <span>${curso}</span>

                    </div>

                </div>

            `;

        });

        contenido += `

                </div>

            </div>

        `;

    });

    contenido += `
        </div>
    `;

    cursosContainer.innerHTML = contenido;

}


// 9. FORMULARIO DE MATRÍCULAS

function iniciarMatriculas() {

    const nivelSelect =
        document.getElementById("matriculaNivel");

    const gradoSelect =
        document.getElementById("matriculaGrado");

    const contenedorGrado =
        document.getElementById("contenedorGrado");

    if (!nivelSelect || !gradoSelect || !contenedorGrado) {
        return;
    }

    function actualizarGradosMatricula() {

        const nivel = nivelSelect.value;

        gradoSelect.innerHTML = `
            <option value="">
                Seleccione su grado
            </option>
        `;

        if (nivel === "primaria" || nivel === "secundaria") {

            contenedorGrado.style.display = "block";
            gradoSelect.required = true;

            ofertaAcademica[nivel].grados.forEach(function (grado) {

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

    }

    nivelSelect.addEventListener(
        "change",
        actualizarGradosMatricula
    );

    actualizarGradosMatricula();

}


// 10. BOTÓN MATRICULARME

function iniciarBotonMatricularme() {

    const boton = document.getElementById("btnMatricularme");

    const formulario = document.getElementById("formularioMatricula");

    if (!boton || !formulario) {
        return;
    }

    boton.addEventListener("click", function () {

        formulario.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}


// 11. ENVÍO DE INSCRIPCIONES POR WHATSAPP

function iniciarEnvioMatricula() {

    const formulario =
        document.getElementById("formularioMatricula");

    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        const nombre =
            document.getElementById("nombreEstudiante").value.trim();

        const dni =
            document.getElementById("dniEstudiante").value.trim();

        const fecha =
            document.getElementById("fechaNacimiento").value;

        const celular =
            document.getElementById("celularEstudiante").value.trim();

        const nivel =
            document.getElementById("matriculaNivel").value;

        const grado =
            document.getElementById("matriculaGrado").value;

        const modalidad =
            document.getElementById("modalidadMatricula").value;

        const grupo =
            document.getElementById("grupoMatricula").value;

        const nombresNiveles = {
            primaria: "Primaria",
            secundaria: "Secundaria",
            preuniversitario: "Preuniversitario"
        };

        const modalidadPago =
            document.getElementById("modalidadPagoCiclo");

        const formaPago = modalidadPago
            ? modalidadPago.value
            : "una";

        const mensaje = `
¡Hola INNOVA Academia Preuniversitaria!
Deseo realizar una inscripción.

DATOS DEL ESTUDIANTE:
Nombre: ${nombre}
DNI: ${dni}
Fecha de nacimiento: ${fecha}
Celular: ${celular}

DATOS ACADÉMICOS:
Nivel: ${nombresNiveles[nivel] || nivel}
Grado: ${grado || "No aplica"}
Modalidad: ${modalidad}
Grupo: ${grupo}

FORMA DE PAGO DEL CICLO:
${formaPago === "dos" ? "Dos cuotas (con recargo de S/ 20)" : "Un solo pago"}

¡Hola, INNOVA Academia Preuniversitaria!

He completado mi proceso de inscripción y adjuntado mi comprobante de pago a través de la página web.

Solicito confirmar la recepción del comprobante y validar mi inscripción.

¡Muchas gracias!
COMPROBANTE DE PAGO:

El estudiante ha seleccionado su comprobante en la página web.
Por favor, adjuntar la imagen o PDF en este chat de WhatsApp
para completar la inscripción.

¡Gracias!`;
const comprobante = document.getElementById("comprobantePago");

if (!comprobante || !comprobante.files.length) {
    alert("Por favor, selecciona tu comprobante de pago.");
    return;
}
        const numero = "51960830472";

        const url =
            `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

        window.open(url, "_blank");

    });

}


// 12. EJECUTAR CUANDO CARGUE LA PÁGINA

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        iniciarINNOVA
    );

} else {

    iniciarINNOVA();

}


// ==================================================
// FIN DEL SISTEMA INNOVA
// ==================================================



// ==========================================
//  ENVÍO DE INSCRIPCIONES POR WHATSAPP
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formularioMatricula");

    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        // DATOS DEL ESTUDIANTE
        const nombre = document.getElementById("nombreEstudiante").value.trim();
        const dni = document.getElementById("dniEstudiante").value.trim();
        const fecha = document.getElementById("fechaNacimiento").value;
        const celular = document.getElementById("celularEstudiante").value.trim();

        // INFORMACIÓN ACADÉMICA
        const nivelSelect = document.getElementById("matriculaNivel");
        const gradoSelect = document.getElementById("matriculaGrado");
        const modalidadSelect = document.getElementById("modalidadMatricula");
        const grupoSelect = document.getElementById("grupoMatricula");

        const nivel = nivelSelect.options[nivelSelect.selectedIndex].text;
        const grado = gradoSelect && gradoSelect.value
            ? gradoSelect.options[gradoSelect.selectedIndex].text
            : "No corresponde";

        const modalidad = modalidadSelect.options[modalidadSelect.selectedIndex].text;
        const grupo = grupoSelect.options[grupoSelect.selectedIndex].text;
// INFORMACIÓN DEL PAGO
const medioPago = document.getElementById("medioPago").value;

const montoTotal = document.getElementById("totalMatricula").textContent;

const detallePago = document.getElementById("detalleCuotas").textContent;

        // MENSAJE PARA WHATSAPP
        const mensaje = `
¡NUEVA INSCRIPCIÓN - INNOVA ACADEMIA PREUNIVERSITARIA!

DATOS DEL ESTUDIANTE

Nombre completo: ${nombre}
DNI: ${dni}
Fecha de nacimiento: ${fecha}
Celular: ${celular}

INFORMACIÓN ACADÉMICA

Nivel: ${nivel}
Grado: ${grado}
Modalidad: ${modalidad}
Grupo de inicio: ${grupo}

Solicito información sobre el proceso de matrícula.
MEDIO DE PAGO

Medio elegido: ${medioPago}
Monto total: ${montoTotal}
Detalle: ${detallePago}
¡Gracias!
        `;

        // NÚMERO DE WHATSAPP DE INNOVA
        const numeroWhatsApp = "51960830472";

        const url = "https://wa.me/" + numeroWhatsApp +
            "?text=" + encodeURIComponent(mensaje);

        // ABRIR WHATSAPP
        window.open(url, "_blank");

    });

});

// ==========================================
//  SELECCIÓN DEL MEDIO DE PAGO
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const medioPago = document.getElementById("medioPago");
    const datosYape = document.getElementById("datosYape");
    const datosBCP = document.getElementById("datosBCP");

    if (!medioPago || !datosYape || !datosBCP) {
        return;
    }

    medioPago.addEventListener("change", function () {

        datosYape.style.display = "none";
        datosBCP.style.display = "none";

        if (medioPago.value === "Yape") {
            datosYape.style.display = "block";
        }

        if (medioPago.value === "Transferencia BCP") {
            datosBCP.style.display = "block";
        }

    });

});

// ==========================================
//  SELECCIÓN DE COMPROBANTE DE PAGO
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const comprobante = document.getElementById("comprobantePago");
    const nombreComprobante = document.getElementById("nombreComprobante");

    if (!comprobante || !nombreComprobante) {
        return;
    }

    comprobante.addEventListener("change", function () {

        const archivo = comprobante.files[0];

        if (!archivo) {
            nombreComprobante.textContent = "";
            return;
        }

        const tiposPermitidos = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "application/pdf"
        ];

        if (!tiposPermitidos.includes(archivo.type)) {
            alert("Selecciona una imagen JPG, PNG, WEBP o un PDF.");
            comprobante.value = "";
            nombreComprobante.textContent = "";
            return;
        }

        if (archivo.size > 5 * 1024 * 1024) {
            alert("El comprobante no debe superar los 5 MB.");
            comprobante.value = "";
            nombreComprobante.textContent = "";
            return;
        }

        nombreComprobante.textContent =
            "Archivo seleccionado: " + archivo.name;

    });

});