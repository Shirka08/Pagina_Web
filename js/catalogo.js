// Catálogo de Biblioteca Shade.
// Cada volumen de libro tiene una entrada independiente.
// Cada manga tiene una única entrada por serie.
// Las disponibilidades quedan pendientes de confirmar con el inventario real.

const catalogo = [];

// Enlaces de búsqueda en tiendas. Abren resultados para el título concreto;
// no garantizan que el producto esté en stock.
function crearDisponibilidad(titulo) {
    const consulta = encodeURIComponent('"' + titulo + '"');
    return {
        digital: [
            {
                nombre: "Casa del Libro (eBook)",
                enlace: "https://www.google.com/search?q=" + encodeURIComponent('site:casadellibro.com/ebook "' + titulo + '"')
            },
            {
                nombre: "Fnac / Kobo (digital)",
                enlace: "https://www.google.com/search?q=" + encodeURIComponent('site:fnac.es "' + titulo + '" ebook OR eBook')
            }
        ],
        fisico: [
            {
                nombre: "Casa del Libro",
                enlace: "https://www.google.com/search?q=" + encodeURIComponent('site:casadellibro.com "' + titulo + '"')
            },
            {
                nombre: "Fnac",
                enlace: "https://www.google.com/search?q=" + encodeURIComponent('site:fnac.es "' + titulo + '"')
            },
            {
                nombre: "Agapea",
                enlace: "https://www.google.com/search?q=" + encodeURIComponent('site:agapea.com "' + titulo + '"')
            }
        ]
    };
}

function anadirVolumenes(titulos, coleccion, autor, generos, sinopsis) {
    titulos.forEach(function(titulo, indice) {
        catalogo.push({
            id: catalogo.length + 1,
            titulo: titulo,
            tipo: "libro",
            autor: autor,
            generos: generos,
            coleccion: coleccion,
            numeroColeccion: indice + 1,
            sinopsis: sinopsis,
            portada: "",
            disponibilidad: crearDisponibilidad(titulo)
        });
    });
}

function anadirManga(nombre, tomosColeccion, autor, generos, sinopsis) {
    catalogo.push({
        id: catalogo.length + 1,
        titulo: nombre,
        tipo: "manga",
        autor: autor,
        generos: generos,
        coleccion: nombre,
        tomosColeccion: tomosColeccion,
        sinopsis: sinopsis,
        portada: "",
        disponibilidad: crearDisponibilidad(nombre)
    });
}

// NOVELA
anadirVolumenes(
    ["Antihéroes"],
    "Antihéroes",
    "Iria G. Parente y Selene M. Pascual",
    ["fantasia", "romance", "aventura", "drama"],
    "Una novela de fantasía juvenil sobre dos jóvenes con poderes extraordinarios que tendrán que enfrentarse a sus propios límites."
);

// PERCY JACKSON Y LOS DIOSES DEL OLIMPO
anadirVolumenes(
    [
        "El ladrón del rayo",
        "El mar de los monstruos",
        "La maldición del titán",
        "La batalla del laberinto",
        "El último héroe del Olimpo",
        "El cáliz de los dioses",
        "La furia de la triple diosa"
    ],
    "Percy Jackson y los dioses del Olimpo",
    "Rick Riordan",
    ["fantasia", "aventura", "mitologia", "accion"],
    "Percy Jackson descubre que los mitos griegos siguen vivos y se ve envuelto en misiones que pondrán a prueba su valor y el de sus amigos."
);

// LOS HÉROES DEL OLIMPO
anadirVolumenes(
    [
        "El héroe perdido",
        "El hijo de Neptuno",
        "La marca de Atenea",
        "La casa de Hades",
        "La sangre del Olimpo"
    ],
    "Los héroes del Olimpo",
    "Rick Riordan",
    ["fantasia", "aventura", "mitologia", "accion"],
    "Una nueva generación de semidioses debe unir las mitologías griega y romana para detener una amenaza que pone en peligro el mundo."
);

// LAS CRÓNICAS DE KANE
anadirVolumenes(
    [
        "La pirámide roja",
        "El trono de fuego",
        "La sombra de la serpiente"
    ],
    "Las crónicas de Kane",
    "Rick Riordan",
    ["fantasia", "aventura", "mitologia", "accion"],
    "Carter y Sadie Kane descubren su vínculo con la magia del antiguo Egipto y se enfrentan a los dioses y fuerzas que amenazan el mundo."
);

// MAGNUS CHASE Y LOS DIOSES DE ASGARD
anadirVolumenes(
    [
        "La espada del verano",
        "El martillo de Thor",
        "El barco de los muertos"
    ],
    "Magnus Chase y los dioses de Asgard",
    "Rick Riordan",
    ["fantasia", "aventura", "mitologia", "accion"],
    "Magnus Chase descubre su conexión con los dioses nórdicos y se ve arrastrado a aventuras relacionadas con los Nueve Mundos."
);

// LAS AVENTURAS DE NICO DI ANGELO
anadirVolumenes(
    [
        "El sol y la estrella",
        "The Court of the Dead"
    ],
    "Las aventuras de Nico di Angelo",
    "Rick Riordan y Mark Oshiro",
    ["fantasia", "aventura", "mitologia", "drama"],
    "Nico di Angelo y sus aliados se enfrentan a nuevos peligros relacionados con el inframundo y el mundo de los monstruos."
);

// MANGAS: una sola entrada por serie.
// El número indica los tomos de la colección, no ejemplares disponibles en la biblioteca.
anadirManga(
    "One Piece",
    114,
    "Eiichiro Oda",
    ["aventura", "accion", "fantasia", "comedia"],
    "Monkey D. Luffy y su tripulación recorren los mares en busca del legendario tesoro One Piece."
);

anadirManga(
    "Black Clover",
    37,
    "Yūki Tabata",
    ["fantasia", "aventura", "accion", "sobrenatural"],
    "Asta, un joven sin magia, sueña con convertirse en el Rey Mago y lucha por abrirse camino en un mundo donde la magia lo es todo."
);

anadirManga(
    "Blue Lock",
    33,
    "Muneyuki Kaneshiro y Yūsuke Nomura",
    ["deportes", "drama", "accion"],
    "Un grupo de jóvenes delanteros compite en un exigente proyecto destinado a encontrar al delantero definitivo de Japón."
);

anadirManga(
    "Tokyo Revengers",
    31,
    "Ken Wakui",
    ["accion", "drama", "thriller", "crimen"],
    "Takemichi viaja entre el presente y el pasado e intenta cambiar el destino de las personas que le importan."
);

anadirManga(
    "GTO: Great Teacher Onizuka",
    12,
    "Tōru Fujisawa",
    ["comedia", "drama", "escolar"],
    "Eikichi Onizuka, antiguo pandillero, intenta convertirse en el mejor profesor de Japón con métodos poco convencionales."
);
