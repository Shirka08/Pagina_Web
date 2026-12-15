// Recoger los parámetros de la URL
const parametros = new URLSearchParams(window.location.search);

const tipo = parametros.get("tipo");
const generos = parametros.getAll("genero");

// Filtrar el catálogo
const encontrados = catalogo.filter(function(contenido) {

    // Comprobar el tipo
    const mismoTipo = contenido.tipo === tipo;

    // Comprobar los géneros
    const mismoGenero = generos.length === 0 ||
        contenido.generos.some(function(genero) {
            return generos.includes(genero);
        });

    return mismoTipo && mismoGenero;

});

// Mostrar el título
document.getElementById("titulo-resultados").textContent =
    "Resultados: " + tipo;

// Mostrar los contenidos
const contenedor = document.getElementById("resultados");

if (encontrados.length === 0) {

    contenedor.textContent = "No se han encontrado resultados.";

} else {

    encontrados.forEach(function(contenido) {

        const tarjeta = document.createElement("article");

        tarjeta.innerHTML = `
            <img src="${contenido.portada}" alt="${contenido.titulo}">

            <h3>${contenido.titulo}</h3>

            <p>Autor: ${contenido.autor}</p>

            <p>Géneros: ${contenido.generos.join(", ")}</p>

            <a href="detalle.html?id=${contenido.id}">
                Ver más
            </a>
        `;

        contenedor.appendChild(tarjeta);

    });

}