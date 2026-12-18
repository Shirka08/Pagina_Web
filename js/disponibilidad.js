// Recoger el ID de la URL
const parametros = new URLSearchParams(window.location.search);
const id = Number(parametros.get("id"));

// Buscar el contenido seleccionado
const contenido = catalogo.find(function(elemento) {
    return elemento.id === id;
});

// Obtener los contenedores
const informacion = document.getElementById("informacion");
const digital = document.getElementById("digital");
const fisico = document.getElementById("fisico");

if (!contenido) {
    informacion.textContent = "No se ha encontrado esta lectura.";
} else {
    // Mostrar información de la lectura
    informacion.innerHTML = `
        <img src="${contenido.portada}" alt="${contenido.titulo}">
        <h2>${contenido.titulo}</h2>
        <p>Autor: ${contenido.autor}</p>
    `;

    // Comprobar si hay disponibilidad digital
    if (contenido.disponibilidad && contenido.disponibilidad.digital &&
        contenido.disponibilidad.digital.length > 0) {
        contenido.disponibilidad.digital.forEach(function(tienda) {
            digital.innerHTML += `
                <p><a href="${tienda.enlace}" target="_blank" rel="noopener noreferrer">
                    ${tienda.nombre}
                </a></p>
            `;
        });
    } else {
        digital.textContent = "Todavía no hay información de disponibilidad digital.";
    }

    // Comprobar si hay disponibilidad física
    if (contenido.disponibilidad && contenido.disponibilidad.fisico &&
        contenido.disponibilidad.fisico.length > 0) {
        contenido.disponibilidad.fisico.forEach(function(tienda) {
            fisico.innerHTML += `
                <p><a href="${tienda.enlace}" target="_blank" rel="noopener noreferrer">
                    ${tienda.nombre}
                </a></p>
            `;
        });
    } else {
        fisico.textContent = "Todavía no hay información de disponibilidad física.";
    }
}
