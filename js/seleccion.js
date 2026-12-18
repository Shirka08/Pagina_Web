const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Recoger el tipo seleccionado
    const tipo = document.querySelector(
        'input[name="tipo"]:checked'
    ).value;

    // Recoger los géneros seleccionados
    const generos = document.querySelectorAll(
        'input[name="genero[]"]:checked'
    );

    // Crear la dirección de resultados
    const parametros = new URLSearchParams();

    parametros.append("tipo", tipo);

    generos.forEach(function(genero) {
        parametros.append("genero", genero.value);
    });

    // Ir a la página de resultados
    window.location.href = "resultados.html?" + parametros.toString();

});