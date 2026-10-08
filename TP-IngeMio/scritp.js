document.addEventListener("DOMContentLoaded", () => {
    const btnPostularse = document.getElementById("boton_postularse");
    const formPostulante = document.getElementById("formulario_postulante");
    const checkAfiliado = document.getElementById("es_afiliado");
    const campoPartido = document.getElementById("campo_partido");

    // Lista en memoria 
    const listaPostulantes = [];

    // Desplegar / ocultar formulario al presionar el botón
    btnPostularse.addEventListener("click", () => {
        formPostulante.classList.toggle("formulario-oculto");
    });

    // Mostrar u ocultar campo de partido político
    checkAfiliado.addEventListener("change", (e) => {
        campoPartido.style.display = e.target.checked ? "block" : "none";
    });

    // Procesar el envío
    formPostulante.addEventListener("submit", (e) => {
        e.preventDefault();

        // 1. Armar el objeto con los datos del postulante
        const nuevoPostulante = {
            id: Date.now(),
            distrito: document.getElementById("distrito").value,
            nombreApellido: document.getElementById("nombre_apellido").value,
            dni: document.getElementById("dni").value,
            fechaNacimiento: document.getElementById("fecha_nacimiento").value,
            direccion: document.getElementById("direccion").value,
            telefono: document.getElementById("telefono").value,
            email: document.getElementById("email").value,
            fueAutoridad: document.getElementById("fue_autoridad").checked,
            cumplioCapacitacion: document.getElementById("cumplio_capacitacion").checked,
            esAfiliado: checkAfiliado.checked,
            partido: checkAfiliado.checked ? document.getElementById("partido").value : null,
            interesCharlas: document.getElementById("interes_charlas").checked,
            fechaRegistro: new Date().toISOString()
        };

        // 2. Agregar a la lista en memoria
        listaPostulantes.push(nuevoPostulante);

        // 3. Generar y descargar el archivo postulantes.json directamente en la PC
        descargarArchivoJSON(listaPostulantes, "postulantes.json");

        // 4. Mensaje al usuario y limpieza del formulario
        alert("¡Su postulación ha sido enviada con éxito!");
        formPostulante.reset();
        campoPartido.style.display = "none";
        formPostulante.classList.add("formulario-oculto");
    });

    
    function descargarArchivoJSON(datos, nombreArchivo) {
        const contenido = JSON.stringify(datos, null, 2);
        const blob = new Blob([contenido], { type: "application/json" });
        const enlace = document.createElement("a");
        enlace.href = URL.createObjectURL(blob);
        enlace.download = nombreArchivo;
        document.body.appendChild(enlace);
        enlace.click();
        document.body.removeChild(enlace);
        URL.revokeObjectURL(enlace.href);
    }
});