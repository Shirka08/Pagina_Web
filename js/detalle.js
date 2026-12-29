// Recoger el ID de la URL
const parametros = new URLSearchParams(window.location.search);
const id = Number(parametros.get("id"));

// Buscar el contenido en el catálogo
const contenido = catalogo.find(function(elemento) {
    return elemento.id === id;
});

// Mostrar la información
const detalle = document.getElementById("detalle");

if (contenido) {
    const imagen = contenido.portada
        ? `<img src="${contenido.portada}" alt="Portada de ${contenido.titulo}">`
        : "";

    const informacionColeccion = contenido.tipo === "manga"
        ? `<p>Tomos de la colección: ${contenido.tomosColeccion}</p>`
        : `<p>Número de colección: ${contenido.numeroColeccion}</p>`;

    detalle.innerHTML = `
        ${imagen}
        <h2>${contenido.titulo}</h2>
        <p>Tipo: ${contenido.tipo}</p>
        <p>Autor: ${contenido.autor}</p>
        <p>Géneros: ${contenido.generos.join(", ")}</p>
        <p>Colección: ${contenido.coleccion}</p>
        ${informacionColeccion}
        <p>Sinopsis: ${contenido.sinopsis}</p>
        <h3>Disponibilidad</h3>
        <p>Física: ${contenido.disponibilidad.fisica}</p>
        <p>Digital: ${contenido.disponibilidad.digital}</p>
    `;
} else {
    detalle.textContent = "Contenido no encontrado.";
}
