// Recoger los parámetros de la URL
const parametros = new URLSearchParams(window.location.search);

const tipo = parametros.get("tipo");
const generos = parametros.getAll("genero");

// Filtrar el catálogo
const encontrados = catalogo.filter(function(contenido) {
    const mismoTipo = contenido.tipo === tipo;

    // Si se eligen varios géneros, basta con que coincida uno.
    const mismoGenero = generos.length === 0 ||
        contenido.generos.some(function(genero) {
            return generos.includes(genero);
        });

    return mismoTipo && mismoGenero;
});

// Mostrar el título
const nombresTipo = {
    libro: "Libros",
    comic: "Cómics",
    manga: "Mangas",
    teatro: "Obras de teatro"
};

document.getElementById("titulo-resultados").textContent =
    "Resultados: " + (nombresTipo[tipo] || tipo);

// Mostrar los contenidos
const contenedor = document.getElementById("resultados");

if (encontrados.length === 0) {
    contenedor.textContent = "No se han encontrado resultados.";
} else {
    encontrados.forEach(function(contenido) {
        const tarjeta = document.createElement("article");

        const imagen = contenido.portada
            ? `<img src="${contenido.portada}" alt="Portada de ${contenido.titulo}">`
            : "";

        const informacionColeccion = contenido.tipo === "manga"
            ? `<p>Colección: ${contenido.coleccion}</p>`
            : `<p>Colección: ${contenido.coleccion} nº ${contenido.numeroColeccion}</p>`;

        tarjeta.innerHTML = `
            ${imagen}
            <h3>${contenido.titulo}</h3>
            <p>Autor: ${contenido.autor}</p>
            <p>Géneros: ${contenido.generos.join(", ")}</p>
            ${informacionColeccion}
            <a href="detalle.html?id=${contenido.id}&origen=${encodeURIComponent(window.location.search)}">Ver más</a>
        `;

        contenedor.appendChild(tarjeta);
    });
}
