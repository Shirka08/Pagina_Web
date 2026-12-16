const formulario = document.getElementById("formulario-recomendacion");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = document.getElementById("titulo").value;

    const tipo = document.querySelector(
        'input[name="tipo"]:checked'
    ).value;

    const autor = document.getElementById("autor").value;

    const generos = document.querySelectorAll(
        'input[name="genero"]:checked'
    );

    const seleccionados = [];

    generos.forEach(function(genero) {
        seleccionados.push(genero.value);
    });

    console.log({
        titulo: titulo,
        tipo: tipo,
        autor: autor,
        generos: seleccionados
    });

    document.getElementById("mensaje").textContent =
        "¡Gracias por tu recomendación!";

    formulario.reset();

});