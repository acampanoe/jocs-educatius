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
        verRuta: "Veure la ruta",
        logro: "Nivell superat",
        descubrimientos: [
            {
                titulo: "Per què hi falten les cantonades?",
                idea: "Fixa’t en les illes de l’Eixample. La cantonada retallada s’anomena xamfrà. Deixa més espai a la cruïlla.",
                reto: "Nivell 2 · Busca els dos pergamins i voreja els parcs."
            },
            {
                titulo: "Sempre guanya el camí més curt?",
                idea: "Has fet una volta per recollir els dos pergamins. Quan dissenyem un carrer també importa a quins llocs ens permet arribar.",
                reto: "Nivell 3 · Localitza la plaça amb la font. Hi has de passar i recollir tres pergamins."
            },
            {
                titulo: "Has connectat el barri!",
                idea: "La teva ruta uneix dues boques de metro amb una plaça. Allà es creuen camins i les persones es poden trobar.",
                reto: "Mira la ruta. Si quedessis amb un amic a la font, des de quin metro hi arribaries abans?"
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
        guiaInicio: "Arrossega des d’Inici pels carrers. Voreja els parcs.",
        guiaPlaza: "Passa obligatòriament per la casella marcada Plaça.",
        guiaMeta: "Acaba a Meta.",
        plazaPendiente: "Plaça pendent",
        plazaVisitada: "Plaça connectada",
        calle: "Carrer",
        residencial: "Illa residencial",
        equipamiento: "Equipament",
        pergamino: "Pergamí",
        pergaminos: "Pergamins",
        pergaminoRecogido: "recollit",
        faltanPergaminos:
            "Encara falten pergamins. Fes passar el camí per tots abans d’arribar al metro.",
        parcela: "Aquesta illa està ocupada. Voreja-la pels carrers que la delimiten.",
        notaPergamino: "Pergamí recollit. Aquesta casella ha de continuar connectada al camí.",
        fila: "Fila",
        columna: "columna",
        tramoTrazado: "tram traçat",
        deshacer: "Desfés",
        reiniciar: "Reinicia",
        siguiente: "Nivell següent",
        controles:
            "També pots tocar caselles o fer servir les fletxes.",
        inicio: "Comença a la boca de metro marcada amb Inici.",
        continuar: "Segueix pel carrer. Gira a les cantonades.",
        continuaPlaza:
            "La plaça ja forma part del camí. Recull els pergamins que faltin i arriba al metro.",
        lado: "Fes un pas recte amunt, avall, a l’esquerra o a la dreta.",
        fuera: "Has arribat al límit del plànol. Gira cap a un carrer del tauler.",
        repetida: "Aquest tram ja forma part del camí. Desfés passos per canviar de direcció.",
        protegida:
            "Voreja la zona verda pel carrer.",
        faltaPlaza: "Passa per la plaça abans d’arribar al destí, així també quedarà connectada.",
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
        verRuta: "Ver mi ruta",
        logro: "Nivel completado",
        descubrimientos: [
            {
                titulo: "¿Por qué faltan las esquinas?",
                idea: "Fíjate en las manzanas del Eixample. La esquina recortada se llama chaflán. Deja más espacio en el cruce.",
                reto: "Nivel 2 · Busca los dos pergaminos y rodea los parques."
            },
            {
                titulo: "¿Siempre gana el camino más corto?",
                idea: "Has dado un rodeo para recoger los dos pergaminos. Al diseñar una calle también importa a qué lugares permite llegar.",
                reto: "Nivel 3 · Localiza la plaza con la fuente. Tienes que pasar por ella y recoger tres pergaminos."
            },
            {
                titulo: "¡Has conectado el barrio!",
                idea: "Tu ruta une dos bocas de metro con una plaza. Allí se cruzan caminos y las personas pueden encontrarse.",
                reto: "Mira tu ruta. Si quedaras con un amigo en la fuente, ¿desde qué metro llegarías antes?"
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
        guiaInicio: "Arrastra desde Inicio por las calles. Rodea los parques.",
        guiaPlaza: "Pasa obligatoriamente por la casilla marcada Plaza.",
        guiaMeta: "Termina en Meta.",
        plazaPendiente: "Plaza pendiente",
        plazaVisitada: "Plaza conectada",
        calle: "Calle",
        residencial: "Manzana residencial",
        equipamiento: "Equipamiento",
        pergamino: "Pergamino",
        pergaminos: "Pergaminos",
        pergaminoRecogido: "recogido",
        faltanPergaminos:
            "Aún faltan pergaminos. Haz que el camino pase por todos antes de llegar al metro.",
        parcela: "Esta manzana está ocupada. Rodéala por las calles que la delimitan.",
        notaPergamino: "Pergamino recogido. Esta casilla debe seguir conectada al camino.",
        fila: "Fila",
        columna: "columna",
        tramoTrazado: "tramo trazado",
        deshacer: "Deshacer",
        reiniciar: "Reiniciar",
        siguiente: "Siguiente nivel",
        controles:
            "También puedes tocar casillas o usar las flechas.",
        inicio: "Empieza en la boca de metro marcada con Inicio.",
        continuar: "Sigue por la calle. Gira en las esquinas.",
        continuaPlaza:
            "La plaza ya forma parte del camino. Recoge los pergaminos que falten y llega al metro.",
        lado: "Da un paso recto arriba, abajo, a la izquierda o a la derecha.",
        fuera: "Has llegado al borde del plano. Gira hacia una calle del tablero.",
        repetida: "Este tramo ya forma parte del camino. Deshaz pasos para cambiar de dirección.",
        protegida:
            "Rodea la zona verde por la calle.",
        faltaPlaza:
            "Pasa por la plaza antes de llegar al destino para que también quede conectada.",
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
        verRuta: "View my route",
        logro: "Level complete",
        descubrimientos: [
            {
                titulo: "Where did the corners go?",
                idea: "Look at the blocks in the Eixample. A cut-off corner is called a chamfer. It makes more room at the crossing.",
                reto: "Level 2 · Find both scrolls and go around the parks."
            },
            {
                titulo: "Is the shortest route always best?",
                idea: "You took a detour to collect both scrolls. When planning a street, we also need to think about the places people can reach.",
                reto: "Level 3 · Find the square with the fountain. You must go through it and collect three scrolls."
            },
            {
                titulo: "You connected the neighbourhood!",
                idea: "Your route links two metro entrances to a square. Paths cross there and people can meet.",
                reto: "Look at your route. If you met a friend at the fountain, which metro entrance would be closer?"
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
        guiaInicio: "Drag along the streets from Start. Go around the parks.",
        guiaPlaza: "You must pass through the tile marked Square.",
        guiaMeta: "End at Finish.",
        plazaPendiente: "Square still to visit",
        plazaVisitada: "Square connected",
        calle: "Street",
        residencial: "Residential block",
        equipamiento: "Public facility",
        pergamino: "Scroll",
        pergaminos: "Scrolls",
        pergaminoRecogido: "collected",
        faltanPergaminos:
            "Some scrolls are still missing. Take your route past all of them before reaching the metro.",
        parcela: "This block is occupied. Follow the streets around it.",
        notaPergamino: "Scroll collected. Keep this cell connected to your route.",
        fila: "Row",
        columna: "column",
        tramoTrazado: "route segment",
        deshacer: "Undo",
        reiniciar: "Restart",
        siguiente: "Next level",
        controles:
            "You can also tap cells or use the arrow keys.",
        inicio: "Begin at the metro entrance marked Start.",
        continuar: "Follow the street. Turn at the corners.",
        continuaPlaza:
            "The square is now on your route. Collect any remaining scrolls and reach the metro.",
        lado: "Take one step up, down, left or right.",
        fuera: "You have reached the edge of the plan. Turn back towards a street on the board.",
        repetida: "This segment is already on the route. Undo steps to change direction.",
        protegida: "Follow the street around the green space.",
        faltaPlaza:
            "Pass through the square before you reach the destination so it stays connected too.",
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
