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

export const flechas = {
    ArrowUp: { fila: -1, columna: 0 },
    ArrowDown: { fila: 1, columna: 0 },
    ArrowLeft: { fila: 0, columna: -1 },
    ArrowRight: { fila: 0, columna: 1 }
};

export const niveles = [
    {
        limite: 6,
        mapa: ["..EV.", "R..FV", "..GV.", ".R.E.", "S...."]
    },
    {
        mapa: ["R.EVF.", "EV.VV.", "..G.V.", "V.V.V.", "..V...", "S.V.G."]
    },
    {
        mapa: ["..R.EVF", ".VV.VG.", "..G.V.V", ".V.P...", ".E..GV.", ".VV.V..", "S..R.E."]
    }
];

export function prepararMapa({ mapa: filas, limite }) {
    const marcas = filas.join("").split("");
    const tipos = marcas.map(marca => tiposCasilla[marca]);

    return {
        tamano: filas.length,
        tipos,
        limite,
        origen: tipos.indexOf("origen"),
        destino: tipos.indexOf("destino"),
        plaza: tipos.indexOf("plaza"),
        totalPergaminos: tipos.filter(tipo => tipo === "pergamino").length
    };
}

export const textos = {
    ca: {
        titulo: "Traça el camí de Cerdà",
        saltar: "Ves al tauler",
        idioma: "Idioma",
        niveles: "Nivells",
        nivel: "Nivell",
        activo: "Actiu",
        disponible: "Disponible",
        bloqueado: "Bloquejat",
        mision: "La teva missió",
        mapa: "Tauler",
        pasos: "Passos",
        pergaminos: "Pergamins",
        plazaPendiente: "Plaça pendent",
        plazaVisitada: "Plaça visitada",
        pendientes: "Pendent",
        hecho: "Fet",
        comoJugar: "Com es juga",
        verPista: "Mostra una pista",
        controles: "Amb el teclat, prem Retorn a INICI i mou-te amb les fletxes.",
        porQue: "El plànol de Cerdà",
        origen: "INICI",
        destino: "META",
        verde: "Parc",
        plaza: "Plaça",
        calle: "Carrer",
        residencial: "Edifici",
        equipamiento: "Equipament",
        pergamino: "Pergamí",
        pergaminoRecogido: "recollit",
        fila: "Fila",
        columna: "columna",
        tramoTrazado: "tram traçat",
        posicionActual: "posició actual",
        siguienteCasilla: "casella suggerida",
        deshacer: "Desfés",
        reiniciar: "Reinicia",
        confirmar: "Vols esborrar el camí i tornar a començar aquest nivell?",
        siguiente: "Nivell següent",
        volver: "Torna al nivell 1",
        inicio: "Toca INICI per començar.",
        continuar: "Toca una casella del costat.",
        irMeta: "Segueix el camí fins a META.",
        irPlaza: "Segueix el camí fins a la plaça.",
        lado: "Toca una casella del costat.",
        fuera: "Has arribat a la vora. Busca un carrer dins del tauler.",
        parcela: "Voreja aquest edifici pel carrer.",
        protegida: "Voreja aquest parc pel carrer.",
        repetida: "Aquesta casella ja forma part del camí. Pots desfer un pas.",
        faltaPlaza: "Passa per la plaça abans d’arribar a META.",
        rodeo: "Per arribar en 6 passos, busca un camí més directe.",
        deshecho: "Has desfet un pas.",
        pergaminoNuevo: "Pergamí recollit.",
        plazaNueva: "Plaça visitada.",
        victoria: "Nivell completat",
        final: "Has completat la demo.",
        pistaInicio: "Comença a la casella INICI.",
        direcciones: ["Puja una casella.", "Baixa una casella.", "Ves una casella a l’esquerra.", "Ves una casella a la dreta."],
        quedan: cantidad => cantidad === 1 ? "Et falta 1 pergamí." : `Et falten ${cantidad} pergamins.`,
        recoger: cantidad => cantidad === 1 ? "Recull 1 pergamí" : `Recull ${cantidad} pergamins`,
        retroceder: pasos => pasos === 1 ? "Desfés 1 pas." : `Desfés ${pasos} passos.`,
        tareaPlaza: "Passa per la plaça",
        tareaMeta: "Arriba a META",
        tareaMetaConLimite: "Arriba a META en 6 passos",
        objetivos: [
            "Recull el pergamí i arriba a META en 6 passos.",
            "Recull els dos pergamins. Després, arriba a META.",
            "Recull els tres pergamins i passa per la plaça. Després, arriba a META."
        ],
        motivos: [
            "A la quadrícula de Cerdà, tres passos horitzontals i tres de verticals són el camí més curt entre les dues boques de metro.",
            "Els carrers de la quadrícula permeten arribar a diferents llocs i conservar les illes i els parcs.",
            "Una plaça pot enllaçar els camins de les persones que van a peu."
        ]
    },
    es: {
        titulo: "Traza el camino de Cerdà",
        saltar: "Ir al tablero",
        idioma: "Idioma",
        niveles: "Niveles",
        nivel: "Nivel",
        activo: "Activo",
        disponible: "Disponible",
        bloqueado: "Bloqueado",
        mision: "Tu misión",
        mapa: "Tablero",
        pasos: "Pasos",
        pergaminos: "Pergaminos",
        plazaPendiente: "Plaza pendiente",
        plazaVisitada: "Plaza visitada",
        pendientes: "Pendiente",
        hecho: "Hecho",
        comoJugar: "Cómo jugar",
        verPista: "Ver pista",
        controles: "Con el teclado, pulsa Intro en INICIO y muévete con las flechas.",
        porQue: "El plano de Cerdà",
        origen: "INICIO",
        destino: "META",
        verde: "Parque",
        plaza: "Plaza",
        calle: "Calle",
        residencial: "Edificio",
        equipamiento: "Equipamiento",
        pergamino: "Pergamino",
        pergaminoRecogido: "recogido",
        fila: "Fila",
        columna: "columna",
        tramoTrazado: "tramo trazado",
        posicionActual: "posición actual",
        siguienteCasilla: "casilla sugerida",
        deshacer: "Deshacer",
        reiniciar: "Reiniciar",
        confirmar: "¿Quieres borrar el camino y volver a empezar este nivel?",
        siguiente: "Siguiente nivel",
        volver: "Volver al nivel 1",
        inicio: "Toca INICIO para empezar.",
        continuar: "Toca una casilla de al lado.",
        irMeta: "Sigue el camino hasta META.",
        irPlaza: "Sigue el camino hasta la plaza.",
        lado: "Toca una casilla de al lado.",
        fuera: "Has llegado al borde. Busca una calle dentro del tablero.",
        parcela: "Rodea este edificio por la calle.",
        protegida: "Rodea este parque por la calle.",
        repetida: "Esta casilla ya forma parte del camino. Puedes deshacer un paso.",
        faltaPlaza: "Pasa por la plaza antes de llegar a META.",
        rodeo: "Para llegar en 6 pasos, busca un camino más directo.",
        deshecho: "Has deshecho un paso.",
        pergaminoNuevo: "Pergamino recogido.",
        plazaNueva: "Plaza visitada.",
        victoria: "Nivel completado",
        final: "Has completado la demo.",
        pistaInicio: "Empieza en la casilla INICIO.",
        direcciones: ["Sube una casilla.", "Baja una casilla.", "Ve una casilla a la izquierda.", "Ve una casilla a la derecha."],
        quedan: cantidad => cantidad === 1 ? "Te falta 1 pergamino." : `Te faltan ${cantidad} pergaminos.`,
        recoger: cantidad => cantidad === 1 ? "Recoge 1 pergamino" : `Recoge ${cantidad} pergaminos`,
        retroceder: pasos => pasos === 1 ? "Deshaz 1 paso." : `Deshaz ${pasos} pasos.`,
        tareaPlaza: "Pasa por la plaza",
        tareaMeta: "Llega a META",
        tareaMetaConLimite: "Llega a META en 6 pasos",
        objetivos: [
            "Recoge el pergamino y llega a META en 6 pasos.",
            "Recoge los dos pergaminos. Después, llega a META.",
            "Recoge los tres pergaminos y pasa por la plaza. Después, llega a META."
        ],
        motivos: [
            "En la cuadrícula de Cerdà, tres pasos horizontales y tres verticales son el camino más corto entre las dos bocas de metro.",
            "Las calles de la cuadrícula permiten llegar a distintos lugares y conservar las manzanas y los parques.",
            "Una plaza puede unir los caminos de las personas que van a pie."
        ]
    },
    en: {
        titulo: "Trace Cerdà’s route",
        saltar: "Skip to the board",
        idioma: "Language",
        niveles: "Levels",
        nivel: "Level",
        activo: "Active",
        disponible: "Available",
        bloqueado: "Locked",
        mision: "Your mission",
        mapa: "Board",
        pasos: "Steps",
        pergaminos: "Scrolls",
        plazaPendiente: "Square to visit",
        plazaVisitada: "Square visited",
        pendientes: "To do",
        hecho: "Done",
        comoJugar: "How to play",
        verPista: "Show hint",
        controles: "On a keyboard, press Enter at START and use the arrow keys to move.",
        porQue: "Cerdà’s plan",
        origen: "START",
        destino: "FINISH",
        verde: "Park",
        plaza: "Square",
        calle: "Street",
        residencial: "Building",
        equipamiento: "Public building",
        pergamino: "Scroll",
        pergaminoRecogido: "collected",
        fila: "Row",
        columna: "column",
        tramoTrazado: "route segment",
        posicionActual: "current position",
        siguienteCasilla: "suggested cell",
        deshacer: "Undo",
        reiniciar: "Restart",
        confirmar: "Clear your route and restart this level?",
        siguiente: "Next level",
        volver: "Back to level 1",
        inicio: "Tap START to begin.",
        continuar: "Tap a cell next to yours.",
        irMeta: "Follow the route to FINISH.",
        irPlaza: "Follow the route to the square.",
        lado: "Tap a cell next to yours.",
        fuera: "That’s the edge. Look for a street on the board.",
        parcela: "Take the street around this building.",
        protegida: "Take the street around this park.",
        repetida: "This cell is already on your route. You can undo a step.",
        faltaPlaza: "Go through the square before you reach FINISH.",
        rodeo: "Look for a more direct route to finish in 6 steps.",
        deshecho: "You undid one step.",
        pergaminoNuevo: "Scroll collected.",
        plazaNueva: "Square visited.",
        victoria: "Level complete",
        final: "You finished the demo.",
        pistaInicio: "Begin at the START cell.",
        direcciones: ["Move up one cell.", "Move down one cell.", "Move one cell left.", "Move one cell right."],
        quedan: cantidad => cantidad === 1 ? "You still need 1 scroll." : `You still need ${cantidad} scrolls.`,
        recoger: cantidad => cantidad === 1 ? "Collect 1 scroll" : `Collect ${cantidad} scrolls`,
        retroceder: pasos => pasos === 1 ? "Undo 1 step." : `Undo ${pasos} steps.`,
        tareaPlaza: "Go through the square",
        tareaMeta: "Reach FINISH",
        tareaMetaConLimite: "Reach FINISH in 6 steps",
        objetivos: [
            "Collect the scroll and reach FINISH in 6 steps.",
            "Collect both scrolls. Then reach FINISH.",
            "Collect the three scrolls and go through the square. Then reach FINISH."
        ],
        motivos: [
            "On Cerdà’s grid, three horizontal steps and three vertical steps make the shortest route between the metro entrances.",
            "The streets of the grid connect different places while keeping the city blocks and parks intact.",
            "A square can connect routes for people travelling on foot."
        ]
    }
};

// Rutas completas por nivel, de la más corta a la más larga. Son índices de casillas.
export const rutas = [
    [
        [20, 15, 10, 11, 12, 7, 8],
        [20, 21, 22, 17, 12, 7, 8]
    ],
    [
        [30, 24, 25, 19, 13, 14, 15, 21, 27, 33, 34, 28, 29, 23, 17, 11, 5, 4],
        [30, 24, 25, 19, 13, 14, 15, 21, 27, 33, 34, 35, 29, 23, 17, 11, 5, 4],
        [30, 24, 25, 19, 13, 14, 15, 21, 27, 28, 34, 35, 29, 23, 17, 11, 5, 4],
        [30, 31, 25, 19, 13, 14, 15, 21, 27, 33, 34, 28, 29, 23, 17, 11, 5, 4],
        [30, 31, 25, 19, 13, 14, 15, 21, 27, 33, 34, 35, 29, 23, 17, 11, 5, 4],
        [30, 31, 25, 19, 13, 14, 15, 21, 27, 28, 34, 35, 29, 23, 17, 11, 5, 4]
    ],
    [
        [42, 35, 28, 21, 14, 15, 16, 23, 24, 31, 32, 25, 26, 19, 12, 13, 6],
        [42, 35, 28, 21, 14, 15, 16, 17, 24, 31, 32, 25, 26, 19, 12, 13, 6],
        [42, 35, 28, 21, 14, 15, 16, 17, 24, 23, 30, 31, 32, 25, 26, 19, 12, 13, 6]
    ]
];
