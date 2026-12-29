// Recoger el ID de la URL
const parametros = new URLSearchParams(window.location.search);
const id = Number(parametros.get("id"));
const origen = parametros.get("origen") || "";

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

    const nombresTipo = {
        libro: "Libro",
        comic: "Cómic",
        manga: "Manga",
        teatro: "Teatro"
    };

    const informacionColeccion = contenido.tipo === "manga"
        ? `<p>Tomos de la colección: ${contenido.tomosColeccion}</p>`
        : contenido.numeroColeccion
            ? `<p>Número de colección: ${contenido.numeroColeccion}</p>`
            : "";

    detalle.innerHTML = `
        ${imagen}
        <h2>${contenido.titulo}</h2>
        <p>Tipo: ${nombresTipo[contenido.tipo] || contenido.tipo}</p>
        <p>Autor: ${contenido.autor}</p>
        <p>Géneros: ${contenido.generos.join(", ")}</p>
        <p>Colección: ${contenido.coleccion}</p>
        ${informacionColeccion}
        <p>Sinopsis: ${contenido.sinopsis}</p>
        <p><a href="disponibilidad.html?id=${contenido.id}&origen=${encodeURIComponent(origen)}">Dónde encontrarlo</a></p>
    `;

    // Volver a la búsqueda original, conservando tipo y géneros.
    document.getElementById("volver-resultados").href = origen
        ? "resultados.html" + origen
        : "index.html";
} else {
    detalle.textContent = "Contenido no encontrado.";
}
