// Recoger el ID de la URL
const parametros = new URLSearchParams(window.location.search);

const id = Number(parametros.get("id"));

// Buscar el contenido
const contenido = catalogo.find(function(elemento) {
    return elemento.id === id;
});

// Mostrar información
const informacion = document.getElementById("informacion");

informacion.innerHTML = `
    <img src="${contenido.portada}" alt="${contenido.titulo}">

    <h2>${contenido.titulo}</h2>

    <p>Autor: ${contenido.autor}</p>
`;

// Mostrar formato digital
const digital = document.getElementById("digital");

contenido.disponibilidad.digital.forEach(function(tienda) {

    digital.innerHTML += `
        <p>
            <a href="${tienda.enlace}" target="_blank">
                ${tienda.nombre}
            </a>
        </p>
    `;

});

// Mostrar formato físico
const fisico = document.getElementById("fisico");

contenido.disponibilidad.fisico.forEach(function(tienda) {

    fisico.innerHTML += `
        <p>
            <a href="${tienda.enlace}" target="_blank">
                ${tienda.nombre}
            </a>
        </p>
    `;

});