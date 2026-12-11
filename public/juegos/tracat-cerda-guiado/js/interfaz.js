import { niveles } from "./datos.js";

export function obtenerElementos() {
    const elementos = {
        botonesNivel: document.querySelectorAll("[data-nivel]"),
        etiquetas: document.querySelectorAll("[data-texto], [data-icono]"),
        casillas: []
    };
    const ids = [
        "tablero", "idioma", "aviso", "pasos", "pergaminos", "plaza", "reiniciar", "deshacer",
        "siguiente", "niveles", "objetivo", "explicacion", "instruccion", "ayuda", "pista",
        "como-jugar", "leyenda-plaza", "tarea-pergaminos", "tarea-plaza", "tarea-meta"
    ];
    for (const id of ids) {
        elementos[id] = document.getElementById(id);
    }
    return elementos;
}

function crearIcono(tipo) {
    const icono = document.createElement("span");
    icono.className = `icono ${tipo}`;
    icono.setAttribute("aria-hidden", "true");
    if (tipo === "origen" || tipo === "destino") {
        icono.textContent = "M";
    }
    return icono;
}

export function prepararLeyenda() {
    for (const etiqueta of document.querySelectorAll("[data-icono]")) {
        etiqueta.before(crearIcono(etiqueta.dataset.icono));
    }
}

export function crearTablero({ tablero, casillas }, mapa) {
    tablero.replaceChildren();
    casillas.length = 0;
    tablero.style.setProperty("--columnas", mapa.tamano);

    for (const tipo of mapa.tipos) {
        const casilla = document.createElement("button");
        casilla.type = "button";
        casilla.className = "casilla";
        casilla.dataset.posicion = casillas.length;
        casilla.dataset.tipo = tipo;

        if (tipo !== "calle") {
            const contenido = document.createElement("span");
            contenido.className = "contenido-casilla";
            contenido.setAttribute("aria-hidden", "true");
            contenido.append(crearIcono(tipo));

            if (["origen", "destino", "plaza"].includes(tipo)) {
                const nombre = document.createElement("span");
                nombre.className = "nombre-casilla";
                contenido.append(nombre);
            }
            casilla.append(contenido);
        }
        tablero.append(casilla);
        casillas.push(casilla);
    }
}

function pintarTarea(elemento, tarea, completada, diccionario) {
    elemento.classList.toggle("hecha", completada);
    const estado = document.createElement("span");
    estado.className = "solo-lector";
    estado.textContent = completada ? diccionario.hecho : diccionario.pendientes;
    elemento.replaceChildren(`${tarea} `, estado);
}

function pintarAviso({ aviso }, { aviso: estado, pista }, diccionario, faltan) {
    let texto = "";
    let estilo = "";
    if (estado) {
        texto = estado.mensaje === "quedan" ? diccionario.quedan(faltan) : diccionario[estado.mensaje];
        estilo = estado.estado;
    } else if (pista) {
        if (pista.pasos) {
            texto = diccionario.retroceder(pista.pasos);
        } else {
            texto = diccionario.direcciones[pista.direccion] ?? diccionario.pistaInicio;
        }
        estilo = "pista";
    }
    if (aviso.textContent !== texto) {
        aviso.textContent = texto;
    }
    aviso.dataset.estado = estilo;
}

export function pintarTablero({ elementos, mapa, partida, diccionario, recogidos }) {
    const { camino, numero, desbloqueado, pista } = partida;
    const { casillas } = elementos;
    const { tamano, limite } = mapa;
    const posicionActiva = camino[camino.length - 1] ?? mapa.origen;
    const superado = posicionActiva === mapa.destino;
    const plazaVisitada = camino.includes(mapa.plaza);
    const direcciones = { [-tamano]: "norte", [tamano]: "sur", [-1]: "oeste", 1: "este" };
    const flechasPista = ["↑", "↓", "←", "→"];

    for (let posicion = 0; posicion < casillas.length; posicion++) {
        const casilla = casillas[posicion];
        const indice = camino.indexOf(posicion);
        const trazada = indice !== -1;
        const sugerida = pista?.posicion === posicion;
        casilla.classList.remove("norte", "sur", "este", "oeste");
        casilla.classList.toggle("trazada", trazada);
        casilla.classList.toggle("actual", trazada && posicion === posicionActiva);
        casilla.classList.toggle("por-empezar", !camino.length && posicion === mapa.origen);
        casilla.classList.toggle("sugerida", sugerida);
        casilla.dataset.flecha = sugerida ? (flechasPista[pista.direccion] ?? "") : "";
        casilla.tabIndex = posicion === posicionActiva ? 0 : -1;

        const fila = Math.floor(posicion / tamano) + 1;
        const columna = (posicion % tamano) + 1;
        const tipo = casilla.dataset.tipo;
        const detalles = [diccionario[tipo]];
        if (trazada) {
            for (const vecina of [camino[indice - 1], camino[indice + 1]]) {
                if (vecina !== undefined) {
                    casilla.classList.add(direcciones[vecina - posicion]);
                }
            }
            detalles.push(tipo === "pergamino" ? diccionario.pergaminoRecogido : diccionario.tramoTrazado);
        }
        if (trazada && posicion === posicionActiva) {
            detalles.push(diccionario.posicionActual);
        }
        if (sugerida) {
            detalles.push(diccionario.siguienteCasilla);
        }
        casilla.setAttribute("aria-label", `${diccionario.fila} ${fila}, ${diccionario.columna} ${columna}. ${detalles.join(". ")}`);
    }

    const faltan = mapa.totalPergaminos - recogidos;
    let instruccion;
    if (!camino.length) {
        instruccion = diccionario.inicio;
    } else if (superado) {
        instruccion = numero === niveles.length - 1
            ? `${diccionario.victoria}. ${diccionario.final}`
            : diccionario.victoria;
    } else if (faltan) {
        instruccion = diccionario.continuar;
    } else {
        instruccion = mapa.plaza >= 0 && !plazaVisitada
            ? diccionario.irPlaza : diccionario.irMeta;
    }
    if (elementos.instruccion.textContent !== instruccion) {
        elementos.instruccion.textContent = instruccion;
    }
    elementos.instruccion.dataset.completado = String(superado);
    elementos.pasos.hidden = !limite;
    elementos.pasos.textContent = limite ? `${diccionario.pasos} ${Math.max(0, camino.length - 1)}/${limite}` : "";
    elementos.pergaminos.textContent = `${diccionario.pergaminos} ${recogidos}/${mapa.totalPergaminos}`;
    elementos.plaza.hidden = mapa.plaza < 0;
    elementos.plaza.textContent = plazaVisitada ? diccionario.plazaVisitada : diccionario.plazaPendiente;
    pintarTarea(elementos["tarea-pergaminos"], diccionario.recoger(mapa.totalPergaminos), !faltan, diccionario);
    pintarTarea(elementos["tarea-plaza"], diccionario.tareaPlaza, plazaVisitada, diccionario);
    pintarTarea(elementos["tarea-meta"], limite ? diccionario.tareaMetaConLimite : diccionario.tareaMeta, superado, diccionario);

    elementos["tarea-plaza"].hidden = mapa.plaza < 0;
    elementos["leyenda-plaza"].hidden = mapa.plaza < 0;
    elementos.deshacer.disabled = camino.length < 2 || superado;
    elementos.reiniciar.disabled = !camino.length;
    elementos.pista.hidden = superado;
    elementos.siguiente.hidden = !superado;
    elementos.siguiente.textContent = numero === niveles.length - 1 ? diccionario.volver : diccionario.siguiente;
    pintarAviso(elementos, partida, diccionario, faltan);

    for (const boton of elementos.botonesNivel) {
        const id = Number(boton.dataset.nivel);
        const estado = id === numero ? "activo" : id > desbloqueado ? "bloqueado" : "disponible";
        boton.disabled = estado === "bloqueado";
        boton.setAttribute("aria-current", estado === "activo" ? "step" : "false");
        const nombre = `${diccionario.nivel} ${id + 1}`;
        boton.textContent = nombre;
        boton.setAttribute("aria-label", `${nombre}. ${diccionario[estado]}`);
    }
}

export function pintarTextos(elementos, partida, diccionario) {
    document.documentElement.lang = elementos.idioma.value;
    for (const etiqueta of elementos.etiquetas) {
        etiqueta.textContent = diccionario[etiqueta.dataset.texto ?? etiqueta.dataset.icono];
    }
    for (const nombre of elementos.tablero.querySelectorAll(".nombre-casilla")) {
        nombre.textContent = diccionario[nombre.closest(".casilla").dataset.tipo];
    }

    elementos.niveles.setAttribute("aria-label", diccionario.niveles);
    elementos.objetivo.textContent = diccionario.objetivos[partida.numero];
    elementos.explicacion.textContent = diccionario.motivos[partida.numero];
}
