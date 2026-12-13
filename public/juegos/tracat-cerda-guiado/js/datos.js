// S y F son los bloques de metro, G es el pergamino, P es la plaza, V, R y E son parcelas
const tiposCasilla = {
    S: "origen",
    F: "destino",
    G: "pergamino",
    ".": "calle",
    V: "verde",
    R: "residencial",
    E: "equipamiento",
    P: "plaza"
};

const imagenMetro = "img/escena/metro.webp";

export const imagenes = {
    origen: imagenMetro,
    destino: imagenMetro,
    calle: "img/escena/paseo.webp",
    verde: "img/escena/parque.webp",
    residencial: "img/escena/residencial.webp",
    equipamiento: "img/escena/equipamiento.webp",
    plaza: "img/escena/plaza.webp"
};

export const tiposTransitables = ["origen", "destino", "calle", "pergamino", "plaza"];

export const flechas = {
    ArrowUp: { fila: -1, columna: 0 },
    ArrowDown: { fila: 1, columna: 0 },
    ArrowLeft: { fila: 0, columna: -1 },
    ArrowRight: { fila: 0, columna: 1 }
};

export const niveles = [
    {
        limite: 6,
        escena: "img/escena/nivel-1.webp",
        ejes: { x: [105, 376, 645, 878, 1157], y: [100, 377, 606, 879, 1129] },
        mapa: ["..EV.", "RR.FV", ".RGV.", ".R.E.", "S...."]
    },
    {
        escena: "img/escena/nivel-2.webp",
        ejes: { x: [92, 316, 519, 730, 940, 1144], y: [102, 312, 502, 731, 921, 1157] },
        pasosCerrados: [[28, 34]],
        mapa: ["R.EVF.", "EV.VV.", "..G.V.", "V.V.V.", "..V.G.", "S.VR.."]
    },
    {
        escena: "img/escena/nivel-3.webp",
        ejes: { x: [80, 269, 444, 630, 804, 983, 1173], y: [88, 268, 451, 625, 807, 988, 1175] },
        // La hilera de viviendas al sur de la fuente separa dos paseos paralelos.
        pasosCerrados: [[24, 31], [25, 32]],
        mapa: ["..R.EVF", ".VV.VG.", "..G.V.V", ".V.PG..", ".E...V.", ".VV.V..", "S..R.E."]
    }
];

export function prepararMapa({ mapa: filas, limite, escena, ejes, pasosCerrados = [] }) {
    const marcas = filas.join("").split("");
    const tipos = marcas.map(marca => tiposCasilla[marca]);

    return {
        tamano: filas.length,
        tipos,
        ejes,
        pasosCerrados,
        pasoCerrado(desde, hasta) {
            return pasosCerrados.some(([a, b]) =>
                (desde === a && hasta === b) || (desde === b && hasta === a)
            );
        },
        limite,
        escena,
        origen: tipos.indexOf("origen"),
        destino: tipos.indexOf("destino"),
        plaza: tipos.indexOf("plaza"),
        totalPergaminos: tipos.filter(tipo => tipo === "pergamino").length
    };
}

export const textos = {
    ca: {
        sonido: "So",
        ocultar: "Amaga la pista",
        irPlaza: "Passa per la plaça.",
        irMeta: "Ves a la meta.",
        verRuta: "Veure la ruta",
        logro: "Nivell superat",
        descubrimientos: [
            {
                titulo: "El xamfrà",
                idea: "Una cantonada retallada deixa més espai a la cruïlla.",
                explorar: "Veure els xamfrans",
                reto: "Nivell 2 · Recull dos pergamins sense travessar els parcs."
            },
            {
                titulo: "Ombra a la ciutat",
                idea: "Els arbres fan ombra i ajuden a refrescar els carrers.",
                explorar: "Localitzar els arbres",
                reto: "Nivell 3 · Passa per la plaça i recull tres pergamins."
            },
            {
                titulo: "Barri connectat!",
                idea: "Una plaça connecta diversos carrers. Per això és un bon punt de trobada.",
                explorar: "Veure els carrers que s’uneixen",
                reto: "Repte opcional · Quin metro és més a prop de la font?"
            },
        ],
        titulo: "Traça el camí de Cerdà",
        marca: "Cerdà ha perdut el plànol",
        saltar: "Ves al contingut",
        idioma: "Idioma",
        niveles: "Nivells",
        bloqueado: "Completa el Memory de Barcelona per obrir aquest joc.",
        irMemory: "Juga al Memory",
        lineaTiempo: "Torna al nivell 1",
        pasos: "Passos",
        porQue: "Per què?",
        leyenda: "Llegenda",
        origen: "Metro d’inici",
        destino: "Metro de meta",
        rotuloOrigen: "Inici",
        rotuloDestino: "Meta",
        verde: "Zona verda",
        plaza: "Plaça",
        guiaInicio: "Arrossega pels carrers.",
        guiaPlaza: "Passa per la plaça.",
        guiaMeta: "Acaba a Meta.",
        plazaPendiente: "Plaça pendent",
        plazaVisitada: "Plaça connectada",
        calle: "Carrer",
        residencial: "Illa residencial",
        equipamiento: "Equipament",
        pergamino: "Pergamí",
        pergaminos: "Pergamins",
        pergaminoRecogido: "recollit",
        faltanPergaminos: "Busca els pergamins que falten.",
        parcela: "Voreja l’edifici.",
        notaPergamino: "Pergamí recollit!",
        fila: "Fila",
        columna: "columna",
        tramoTrazado: "tram traçat",
        deshacer: "Desfés",
        reiniciar: "Reinicia",
        siguiente: "Nivell següent",
        controles:
            "També pots tocar caselles o fer servir les fletxes.",
        inicio: "Toca Inici.",
        continuar: "Busca el pergamí següent.",
        continuaPlaza: "Plaça connectada!",
        lado: "Fes un pas recte amunt, avall, a l’esquerra o a la dreta.",
        fuera: "Has arribat al límit del plànol. Gira cap a un carrer del tauler.",
        repetida: "Aquest tram ja forma part del camí. Desfés passos per canviar de direcció.",
        protegida:
            "Voreja la zona verda pel carrer.",
        faltaPlaza: "Passa per la plaça abans de la meta.",
        rodeo: "Amb aquesta volta no hi arribaràs en sis passos. Desfés un tram i busca una ruta més directa.",
        deshecho: "Has tret l’últim tram. Pots provar una altra direcció.",
        misiones: [
            {
                titulo: "Segueix la quadrícula",
                objetivo: "Recull el pergamí.",
                meta: "Arriba a Meta en 6 passos.",
                motivo: "En aquesta quadrícula, tres passos horitzontals i tres de verticals donen la distància mínima. Tria en quin ordre els fas per passar pel pergamí.",
                victoria:
                    "Has recollit el pergamí i connectat les dues boques de metro en sis passos."
            },
            {
                titulo: "Conserva el verd",
                objetivo:
                    "Recull els 2 pergamins. Voreja els parcs i els edificis.",
                motivo: "El camí més curt pot deixar un punt sense servei. Voreja les illes i el verd per incloure els dos punts del plànol.",
                victoria:
                    "Has recuperat els dos pergamins i connectat el metro sense travessar cap illa ni zona verda."
            },
            {
                titulo: "Connecta la plaça",
                objetivo:
                    "Recull els 3 pergamins.",
                motivo: "Una plaça pot enllaçar itineraris de vianants. Pensa en l’ordre dels punts per incloure-la sense haver de tornar per un carrer que ja has traçat.",
                victoria:
                    "Plànol complet. Has recuperat els tres pergamins i connectat la plaça amb les dues boques de metro."
            }
        ]
    },
    es: {
        sonido: "Sonido",
        ocultar: "Ocultar pista",
        irPlaza: "Pasa por la plaza.",
        irMeta: "Ve a Meta.",
        verRuta: "Ver mi ruta",
        logro: "Nivel completado",
        descubrimientos: [
            {
                titulo: "El chaflán",
                idea: "Una esquina recortada deja más espacio en el cruce.",
                explorar: "Ver los chaflanes",
                reto: "Nivel 2 · Recoge dos pergaminos sin cruzar los parques."
            },
            {
                titulo: "Sombra en la ciudad",
                idea: "Los árboles dan sombra y ayudan a refrescar las calles.",
                explorar: "Localizar los árboles",
                reto: "Nivel 3 · Pasa por la plaza y recoge tres pergaminos."
            },
            {
                titulo: "¡Barrio conectado!",
                idea: "Una plaza conecta varias calles. Por eso es un buen punto de encuentro.",
                explorar: "Ver las calles que se unen",
                reto: "Reto opcional · ¿Qué metro queda más cerca de la fuente?"
            },
        ],
        titulo: "Traza el camino de Cerdà",
        marca: "Cerdà ha perdido el plano",
        saltar: "Ir al contenido",
        idioma: "Idioma",
        niveles: "Niveles",
        bloqueado: "Completa el Memory de Barcelona para abrir este juego.",
        irMemory: "Jugar al Memory",
        lineaTiempo: "Volver al nivel 1",
        pasos: "Pasos",
        porQue: "¿Por qué?",
        leyenda: "Leyenda",
        origen: "Metro de inicio",
        destino: "Metro de meta",
        rotuloOrigen: "Inicio",
        rotuloDestino: "Meta",
        verde: "Zona verde",
        plaza: "Plaza",
        guiaInicio: "Arrastra por las calles.",
        guiaPlaza: "Pasa por la plaza.",
        guiaMeta: "Termina en Meta.",
        plazaPendiente: "Plaza pendiente",
        plazaVisitada: "Plaza conectada",
        calle: "Calle",
        residencial: "Manzana residencial",
        equipamiento: "Equipamiento",
        pergamino: "Pergamino",
        pergaminos: "Pergaminos",
        pergaminoRecogido: "recogido",
        faltanPergaminos: "Busca los pergaminos que faltan.",
        parcela: "Rodea el edificio.",
        notaPergamino: "¡Pergamino recogido!",
        fila: "Fila",
        columna: "columna",
        tramoTrazado: "tramo trazado",
        deshacer: "Deshacer",
        reiniciar: "Reiniciar",
        siguiente: "Siguiente nivel",
        controles:
            "También puedes tocar casillas o usar las flechas.",
        inicio: "Toca Inicio.",
        continuar: "Busca el siguiente pergamino.",
        continuaPlaza: "¡Plaza conectada!",
        lado: "Da un paso recto arriba, abajo, a la izquierda o a la derecha.",
        fuera: "Has llegado al borde del plano. Gira hacia una calle del tablero.",
        repetida: "Este tramo ya forma parte del camino. Deshaz pasos para cambiar de dirección.",
        protegida:
            "Rodea la zona verde por la calle.",
        faltaPlaza: "Pasa por la plaza antes de Meta.",
        rodeo: "Con este rodeo no llegarás en seis pasos. Deshaz un tramo y busca una ruta más directa.",
        deshecho: "Has quitado el último tramo. Puedes probar otra dirección.",
        misiones: [
            {
                titulo: "Sigue la cuadrícula",
                objetivo:
                    "Recoge el pergamino.",
                meta: "Llega a Meta en 6 pasos.",
                motivo: "En esta cuadrícula, tres pasos horizontales y tres verticales dan la distancia mínima. Elige en qué orden los das para pasar por el pergamino.",
                victoria:
                    "Has recogido el pergamino y conectado las dos bocas de metro en seis pasos."
            },
            {
                titulo: "Conserva el verde",
                objetivo:
                    "Recoge los 2 pergaminos. Rodea los parques y edificios.",
                motivo: "El camino más corto puede dejar un punto sin servicio. Rodea las manzanas y las zonas verdes para incluir los dos puntos del plano.",
                victoria:
                    "Has recuperado los dos pergaminos y conectado el metro sin atravesar manzanas ni zonas verdes."
            },
            {
                titulo: "Conecta la plaza",
                objetivo:
                    "Recoge los 3 pergaminos.",
                motivo: "Una plaza puede enlazar itinerarios peatonales. Piensa en el orden de los puntos para incluirla sin volver por una calle que ya has trazado.",
                victoria:
                    "Plano completo. Has recuperado los tres pergaminos y conectado la plaza con las dos bocas de metro."
            }
        ]
    },
    en: {
        sonido: "Sound",
        ocultar: "Hide hint",
        irPlaza: "Go through the square.",
        irMeta: "Go to the finish.",
        verRuta: "View my route",
        logro: "Level complete",
        descubrimientos: [
            {
                titulo: "The chamfer",
                idea: "A cut-off corner makes more room at a crossing.",
                explorar: "Show the chamfers",
                reto: "Level 2 · Collect two scrolls without crossing the parks."
            },
            {
                titulo: "Shade in the city",
                idea: "Trees give us shade and help cool our streets.",
                explorar: "Spot the trees",
                reto: "Level 3 · Visit the square and collect three scrolls."
            },
            {
                titulo: "Neighbourhood connected!",
                idea: "A square links several streets. That makes it a good meeting point.",
                explorar: "Show the connecting streets",
                reto: "Optional challenge · Which metro entrance is closer to the fountain?"
            },
        ],
        titulo: "Trace Cerdà’s route",
        marca: "Cerdà has lost his plan",
        saltar: "Skip to the content",
        idioma: "Language",
        niveles: "Levels",
        bloqueado: "Complete Barcelona Memory to unlock this game.",
        irMemory: "Play Memory",
        lineaTiempo: "Back to level 1",
        pasos: "Steps",
        porQue: "Why?",
        leyenda: "Legend",
        origen: "Start metro",
        destino: "Finish metro",
        rotuloOrigen: "Start",
        rotuloDestino: "Finish",
        verde: "Green space",
        plaza: "Square",
        guiaInicio: "Drag along the streets.",
        guiaPlaza: "Go through the square.",
        guiaMeta: "End at Finish.",
        plazaPendiente: "Square still to visit",
        plazaVisitada: "Square connected",
        calle: "Street",
        residencial: "Residential block",
        equipamiento: "Public facility",
        pergamino: "Scroll",
        pergaminos: "Scrolls",
        pergaminoRecogido: "collected",
        faltanPergaminos: "Find the missing scrolls.",
        parcela: "Go around the building.",
        notaPergamino: "Scroll collected!",
        fila: "Row",
        columna: "column",
        tramoTrazado: "route segment",
        deshacer: "Undo",
        reiniciar: "Restart",
        siguiente: "Next level",
        controles:
            "You can also tap cells or use the arrow keys.",
        inicio: "Tap Start.",
        continuar: "Find the next scroll.",
        continuaPlaza: "Square connected!",
        lado: "Take one step up, down, left or right.",
        fuera: "You have reached the edge of the plan. Turn back towards a street on the board.",
        repetida: "This segment is already on the route. Undo steps to change direction.",
        protegida: "Follow the street around the green space.",
        faltaPlaza: "Visit the square before the finish.",
        rodeo: "This detour will take more than six steps. Undo and look for a more direct route.",
        deshecho: "You removed the last segment. Try a different direction.",
        misiones: [
            {
                titulo: "Follow the grid",
                objetivo:
                    "Collect the scroll.",
                meta: "Reach Finish in 6 steps.",
                motivo: "On this grid, three horizontal and three vertical steps give the shortest distance. Choose their order so you pass the scroll.",
                victoria:
                    "You collected the scroll and connected the two metro entrances in six steps."
            },
            {
                titulo: "Keep the green spaces",
                objetivo:
                    "Collect both scrolls. Go around parks and buildings.",
                motivo: "The shortest route might leave a place unserved. Go around the blocks and green spaces to include both points on the plan.",
                victoria:
                    "You collected both scrolls and connected the metro entrances while keeping blocks and green spaces intact."
            },
            {
                titulo: "Connect the square",
                objetivo:
                    "Collect all 3 scrolls.",
                motivo: "A square can link walking routes. Plan the order of your stops so you can include it without retracing a street.",
                victoria:
                    "Plan complete. You recovered all three scrolls and connected the square to both metro entrances."
            }
        ]
    }
};
