// Recoger el ID de la URL
const parametros = new URLSearchParams(window.location.search);
const id = Number(parametros.get("id"));
const origen = parametros.get("origen") || "";

// Buscar la lectura seleccionada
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
    // Mostrar información sin crear una imagen rota si aún no hay portada
    const imagen = contenido.portada
        ? `<img src="${contenido.portada}" alt="Portada de ${contenido.titulo}">`
        : "";

    informacion.innerHTML = `
        ${imagen}
        <h2>${contenido.titulo}</h2>
        <p>Autor: ${contenido.autor}</p>
        <p>Los enlaces abren búsquedas de esta lectura en las tiendas indicadas. Comprueba allí la edición, el formato y el stock.</p>
        <p><a href="detalle.html?id=${contenido.id}&origen=${encodeURIComponent(origen)}">Volver a los detalles de esta lectura</a></p>
    `;

    // Mostrar enlaces digitales
    if (contenido.disponibilidad.digital.length > 0) {
        contenido.disponibilidad.digital.forEach(function(tienda) {
            digital.innerHTML += `
                <p><a href="${tienda.enlace}" target="_blank" rel="noopener noreferrer">
                    ${tienda.nombre}
                </a></p>
            `;
        });
    } else {
        digital.textContent = "No hay enlaces digitales para esta lectura.";
    }

    // Mostrar enlaces físicos
    if (contenido.disponibilidad.fisico.length > 0) {
        contenido.disponibilidad.fisico.forEach(function(tienda) {
            fisico.innerHTML += `
                <p><a href="${tienda.enlace}" target="_blank" rel="noopener noreferrer">
                    ${tienda.nombre}
                </a></p>
            `;
        });
    } else {
        fisico.textContent = "No hay enlaces físicos para esta lectura.";
    }
}
