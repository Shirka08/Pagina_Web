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


// ======================================================
// AGATHA CHRISTIE
// Novelas y recopilaciones de relatos. Cada libro es
// una entrada independiente; las series se identifican
// únicamente cuando existe una colección real.
// ======================================================

function anadirObras(titulos, coleccion, autor, generos, sinopsis) {
    titulos.forEach(function(titulo, indice) {
        // Evita duplicar una obra que aparezca en más de una serie.
        if (catalogo.some(function(libro) { return libro.titulo.toLowerCase() === titulo.toLowerCase(); })) {
            return;
        }

        const libro = {
            id: catalogo.length + 1,
            titulo: titulo,
            tipo: "libro",
            autor: autor,
            generos: generos,
            coleccion: coleccion || "",
            sinopsis: sinopsis,
            portada: "",
            disponibilidad: crearDisponibilidad(titulo)
        };

        if (coleccion) {
            libro.numeroColeccion = indice + 1;
        }

        catalogo.push(libro);
    });
}

const generosChristie = ["misterio", "crimen", "thriller"];
const sinopsisChristie = "Una investigación llena de pistas, sospechosos y secretos que deberá resolverse antes de que salga a la luz la verdad.";

// Hércules Poirot
anadirObras([
    "El misterioso caso de Styles", "Asesinato en el campo de golf",
    "El asesinato de Roger Ackroyd", "Los cuatro grandes",
    "El misterio del tren azul", "Peligro inminente",
    "La muerte de Lord Edgware", "Asesinato en el Orient Express",
    "Tragedia en tres actos", "Muerte en las nubes",
    "El misterio de la guía de ferrocarriles", "Cartas sobre la mesa",
    "Asesinato en Mesopotamia", "Muerte en el Nilo",
    "El testigo mudo", "Asesinato en Bardsley Mews",
    "Cita con la muerte", "Navidades trágicas",
    "La muerte visita al dentista", "Un triste ciprés",
    "Maldad bajo el sol", "Cinco cerditos",
    "Sangre en la piscina", "Los trabajos de Hércules",
    "Pleamares de la vida", "Ocho casos de Poirot",
    "La señora McGinty ha muerto", "Después del funeral",
    "El templete de Nasse-House", "Un gato en el palomar",
    "El pudding de Navidad", "Los relojes",
    "La tercera muchacha", "Las manzanas",
    "Los elefantes pueden recordar", "Primeros casos de Poirot",
    "Telón"
], "Hércules Poirot", "Agatha Christie", generosChristie, sinopsisChristie);

// Miss Marple
anadirObras([
    "Muerte en la vicaría", "Miss Marple y trece problemas",
    "Un cadáver en la biblioteca", "El caso de los anónimos",
    "Se anuncia un asesinato", "El truco de los espejos",
    "Un puñado de centeno", "El tren de las 4:50",
    "El espejo se rajó de lado a lado", "Misterio en el Caribe",
    "En el hotel Bertram", "Némesis", "Un crimen dormido"
], "Miss Marple", "Agatha Christie", generosChristie, sinopsisChristie);

// Tommy y Tuppence
anadirObras([
    "El misterioso señor Brown", "Matrimonio de sabuesos",
    "El misterio de Sans Souci", "El cuadro"
], "Tommy y Tuppence", "Agatha Christie", generosChristie, sinopsisChristie);

// Coronel Race
anadirObras([
    "El hombre del traje color castaño", "Cianuro espumoso"
], "Coronel Race", "Agatha Christie", generosChristie, sinopsisChristie);

// Superintendente Battle
anadirObras([
    "El secreto de Chimneys", "El misterio de las siete esferas",
    "Matar es fácil", "Hacia cero"
], "Superintendente Battle", "Agatha Christie", generosChristie, sinopsisChristie);

// Novelas independientes de Agatha Christie
anadirObras([
    "El misterio de Sittaford", "La trayectoria del bumerán",
    "Diez negritos", "La venganza de Nofret", "La casa torcida",
    "Intriga en Bagdad", "Destino desconocido", "Inocencia trágica",
    "Noche eterna", "Pasajero a Frankfurt"
], "", "Agatha Christie", generosChristie, sinopsisChristie);

// Recopilaciones de relatos
anadirObras([
    "El enigmático señor Quin", "Parker Pyne investiga",
    "El misterio de Listerdale", "Problemas en Pollensa",
    "Testigo de cargo", "Poirot investiga"
], "Relatos de Agatha Christie", "Agatha Christie", generosChristie, "Recopilación de relatos de misterio y detectives escritos por Agatha Christie.");

// ======================================================
// ARTHUR CONAN DOYLE
// ======================================================

const generosDoyle = ["misterio", "crimen", "aventura"];
const sinopsisDoyle = "Una historia de investigación, aventura y observación en la que los detalles aparentemente insignificantes pueden resultar decisivos.";

// Sherlock Holmes: cuatro novelas
anadirObras([
    "Estudio en escarlata", "El signo de los cuatro",
    "El sabueso de los Baskerville", "El valle del terror"
], "Sherlock Holmes", "Arthur Conan Doyle", generosDoyle, sinopsisDoyle);

// Sherlock Holmes: recopilaciones de relatos
anadirObras([
    "Las aventuras de Sherlock Holmes", "Las memorias de Sherlock Holmes",
    "El regreso de Sherlock Holmes", "Su última reverencia",
    "El archivo de Sherlock Holmes"
], "Relatos de Sherlock Holmes", "Arthur Conan Doyle", generosDoyle, "Recopilación de casos breves protagonizados por Sherlock Holmes y el doctor Watson.");

// Profesor Challenger
anadirObras([
    "El mundo perdido", "La zona ponzoñosa", "La tierra de la niebla"
], "Profesor Challenger", "Arthur Conan Doyle", ["aventura", "ciencia-ficcion", "misterio"], "El profesor Challenger se enfrenta a descubrimientos científicos extraordinarios y peligros inesperados.");

// Brigadier Gerard
anadirObras([
    "Las hazañas del brigadier Gerard", "Las aventuras de Gerard"
], "Brigadier Gerard", "Arthur Conan Doyle", ["aventura", "historico"], "Aventuras históricas protagonizadas por un oficial del ejército napoleónico.");

// Otras novelas de Arthur Conan Doyle
anadirObras([
    "El misterio de Cloomber", "Micah Clarke", "La compañía blanca",
    "Los hechos de Raffles Haw", "La gran sombra", "Los refugiados",
    "El parásito", "Las cartas de Stark Munro", "Rodney Stone",
    "Uncle Bernac", "La tragedia de Korosko", "Un dúo con coro ocasional",
    "Sir Nigel"
], "", "Arthur Conan Doyle", ["aventura", "historico", "drama"], "Novela de Arthur Conan Doyle fuera de las series de Sherlock Holmes y el profesor Challenger.");

// Recopilaciones de relatos de otros personajes y temas
anadirObras([
    "El capitán del Polo y otros cuentos", "El experimento de Keinplatz y otros relatos",
    "Mi amigo el asesino y otros misterios y aventuras", "La lámpara roja",
    "La bandera verde y otros relatos", "Relatos alrededor del fuego",
    "La última galera y otros relatos de tiempos pasados",
    "¡Peligro! y otros relatos", "Cuentos de terror y misterio",
    "El trato del capitán Sharkey y otros relatos de piratas",
    "El hombre de Archangel y otros relatos de aventuras"
], "Relatos de Arthur Conan Doyle", "Arthur Conan Doyle", ["misterio", "aventura", "terror"], "Recopilación de relatos de misterio, aventura y otros géneros escritos por Arthur Conan Doyle.");

// ======================================================
// ARSÈNE LUPIN, creado por Maurice Leblanc
// ======================================================

const generosLupin = ["misterio", "crimen", "aventura", "thriller"];
const sinopsisLupin = "Arsène Lupin, el célebre ladrón de guante blanco, protagoniza una aventura de ingenio, disfraces, enigmas y persecuciones.";

// Novelas y recopilaciones de relatos de Arsène Lupin
anadirObras([
    "Arsène Lupin, caballero ladrón",
    "Arsène Lupin contra Herlock Sholmes",
    "La aguja hueca",
    "813",
    "La doble vida de Arsène Lupin",
    "Los tres crímenes de Arsène Lupin",
    "El tapón de cristal",
    "Las confidencias de Arsène Lupin",
    "La esquirla de obús",
    "El triángulo de oro",
    "La isla de los treinta ataúdes",
    "Los dientes del tigre",
    "Los ocho golpes del reloj",
    "La condesa de Cagliostro",
    "El diente de Hércules Petitgris",
    "La señorita de los ojos verdes",
    "El hombre de piel de cabra",
    "La agencia Barnett y compañía",
    "La morada misteriosa",
    "La Barre-y-va",
    "El cabujón de esmeralda",
    "La mujer de las dos sonrisas",
    "Víctor, de la Brigada de Costumbres",
    "Cagliostro se venga",
    "Los mil millones de Arsène Lupin"
], "Arsène Lupin", "Maurice Leblanc", generosLupin, sinopsisLupin);


// ======================================================
// JANE AUSTEN
// Novelas, novela corta y obras inacabadas.
// ======================================================

const generosAusten = ["romance", "drama"];
const sinopsisAusten = "Una novela de Jane Austen sobre las relaciones, las convenciones sociales, la familia y las decisiones personales en la Inglaterra de su época.";

// Las seis novelas completas publicadas en vida o póstumamente
anadirObras([
    "Sentido y sensibilidad",
    "Orgullo y prejuicio",
    "Mansfield Park",
    "Emma",
    "La abadía de Northanger",
    "Persuasión"
], "", "Jane Austen", generosAusten, sinopsisAusten);

// Novela corta y obras inacabadas
anadirObras([
    "Lady Susan",
    "Los Watson",
    "Sanditon"
], "", "Jane Austen", generosAusten, "Obra breve o inacabada de Jane Austen. Los Watson y Sanditon quedaron sin terminar.");

// Escritos juveniles y relatos
anadirObras([
    "Amor y amistad y otros escritos"
], "Escritos juveniles de Jane Austen", "Jane Austen", ["comedia", "drama"], "Recopilación de relatos y escritos juveniles de Jane Austen, con sátira y humor.");
