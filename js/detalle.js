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

    detalle.innerHTML = `
        <img src="${contenido.portada}" alt="${contenido.titulo}">

        <h2>${contenido.titulo}</h2>

        <p>Tipo: ${contenido.tipo}</p>

        <p>Autor: ${contenido.autor}</p>

        <p>Géneros: ${contenido.generos.join(", ")}</p>

        <p>${contenido.sinopsis}</p>
    `;

} else {

    detalle.textContent = "Contenido no encontrado.";

}