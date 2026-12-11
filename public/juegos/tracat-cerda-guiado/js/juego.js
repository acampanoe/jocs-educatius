import { flechas, niveles, prepararMapa, rutas, textos } from "./datos.js";
import { guardarIdioma, guardarProgreso, leerIdioma, leerPartida } from "./almacenamiento.js";
import { crearTablero, obtenerElementos, pintarTablero, pintarTextos, prepararLeyenda } from "./interfaz.js";

const elementos = obtenerElementos();
const { tablero, casillas, idioma, deshacer, reiniciar, siguiente, botonesNivel } = elementos;
const guardado = leerPartida();
const partida = {
    numero: 0,
    desbloqueado: niveles[guardado.desbloqueado] && Number.isInteger(guardado.desbloqueado)
        ? guardado.desbloqueado : 0,
    camino: [],
    aviso: null,
    pista: null
};

idioma.value = leerIdioma();
let diccionario = textos[idioma.value];
let mapa;

function ultimaCasilla() {
    return partida.camino[partida.camino.length - 1] ?? mapa.origen;
}

function distancia(posicion, otra) {
    const filas = Math.abs(Math.floor(posicion / mapa.tamano) - Math.floor(otra / mapa.tamano));
    const columnas = Math.abs((posicion % mapa.tamano) - (otra % mapa.tamano));
    return filas + columnas;
}

function contarPergaminos() {
    return partida.camino.filter(posicion => mapa.tipos[posicion] === "pergamino").length;
}

function errorDePaso(posicion) {
    const { camino } = partida;
    if (!Number.isInteger(posicion) || posicion < 0 || posicion >= mapa.tipos.length) {
        return "fuera";
    }
    if (!camino.length) {
        return posicion === mapa.origen ? null : "inicio";
    }
    if (distancia(posicion, ultimaCasilla()) !== 1) {
        return "lado";
    }
    const tipo = mapa.tipos[posicion];
    if (tipo === "verde") {
        return "protegida";
    }
    if (tipo === "residencial" || tipo === "equipamiento") {
        return "parcela";
    }
    if (camino.includes(posicion)) {
        return "repetida";
    }
    if (posicion === mapa.destino) {
        if (contarPergaminos() < mapa.totalPergaminos) {
            return "quedan";
        }
        if (mapa.plaza >= 0 && !camino.includes(mapa.plaza)) {
            return "faltaPlaza";
        }
    }
    if (mapa.limite && camino.length + distancia(posicion, mapa.destino) > mapa.limite) {
        return "rodeo";
    }
    return null;
}

function actualizarTablero() {
    pintarTablero({ elementos, mapa, partida, diccionario, recogidos: contarPergaminos() });
}

function guardarCambio() {
    actualizarTablero();
    guardarProgreso(partida);
}

function cargarNivel(numero, caminoGuardado = []) {
    partida.numero = numero;
    partida.camino = [];
    partida.aviso = null;
    partida.pista = null;
    mapa = prepararMapa(niveles[numero]);

    // Si cambia un mapa, solo se recupera el tramo que sigue siendo válido.
    for (const posicion of caminoGuardado) {
        if (errorDePaso(posicion)) {
            break;
        }
        partida.camino.push(posicion);
        if (posicion === mapa.destino) {
            desbloquearSiguiente();
            break;
        }
    }

    crearTablero(elementos, mapa);
    pintarTextos(elementos, partida, diccionario);
    guardarCambio();
}

function desbloquearSiguiente() {
    const siguienteNivel = Math.min(partida.numero + 1, niveles.length - 1);
    partida.desbloqueado = Math.max(partida.desbloqueado, siguienteNivel);
}

function enfocarActual() {
    casillas[ultimaCasilla()].focus({ preventScroll: true });
}

function abrirNivel(numero) {
    cargarNivel(numero);
    casillas[mapa.origen].focus();
}

function intentarPaso(posicion) {
    if (ultimaCasilla() === mapa.destino) {
        return;
    }
    if (partida.camino.length && posicion === ultimaCasilla()) {
        return;
    }

    const error = errorDePaso(posicion);
    if (error) {
        partida.pista = null;
        partida.aviso = { mensaje: error, estado: "error" };
        actualizarTablero();
        return;
    }

    partida.pista = null;
    partida.aviso = null;
    partida.camino.push(posicion);
    if (posicion === mapa.destino) {
        desbloquearSiguiente();
    } else if (posicion === mapa.plaza) {
        partida.aviso = { mensaje: "plazaNueva", estado: "correcto" };
    } else if (mapa.tipos[posicion] === "pergamino") {
        partida.aviso = { mensaje: "pergaminoNuevo", estado: "correcto" };
    }
    guardarCambio();
}

// Una pista siempre parte del camino actual. Un prefijo más corto indica cuántos pasos deshacer.
function calcularPista() {
    const { camino, numero } = partida;
    if (!camino.length) {
        return { posicion: mapa.origen };
    }

    let prefijoMasLargo = 0;
    for (const ruta of rutas[numero]) {
        let longitud = 0;
        while (longitud < camino.length && camino[longitud] === ruta[longitud]) {
            longitud++;
        }
        if (longitud === camino.length) {
            const posicion = ruta[longitud];
            const direcciones = [-mapa.tamano, mapa.tamano, -1, 1];
            return { posicion, direccion: direcciones.indexOf(posicion - ultimaCasilla()) };
        }
        prefijoMasLargo = Math.max(prefijoMasLargo, longitud);
    }
    return { pasos: camino.length - prefijoMasLargo };
}

document.getElementById("saltar").addEventListener("click", evento => {
    evento.preventDefault();
    casillas[ultimaCasilla()].focus();
});

tablero.addEventListener("click", evento => {
    const casilla = evento.target.closest(".casilla");
    if (casilla?.parentElement === tablero) {
        intentarPaso(Number(casilla.dataset.posicion));
        enfocarActual();
    }
});

tablero.addEventListener("keydown", evento => {
    const direccion = flechas[evento.key];
    if (!direccion || evento.altKey || evento.ctrlKey || evento.metaKey) {
        return;
    }
    evento.preventDefault();
    if (evento.repeat || !partida.camino.length) {
        return;
    }

    const ultima = ultimaCasilla();
    const tamano = mapa.tamano;
    const fila = Math.floor(ultima / tamano) + direccion.fila;
    const columna = (ultima % tamano) + direccion.columna;
    const dentro = fila >= 0 && fila < tamano && columna >= 0 && columna < tamano;
    intentarPaso(dentro ? fila * tamano + columna : -1);
    enfocarActual();
});

idioma.addEventListener("change", () => {
    diccionario = textos[idioma.value];
    guardarIdioma(idioma.value);
    pintarTextos(elementos, partida, diccionario);
    actualizarTablero();
});

elementos.ayuda.addEventListener("click", () => {
    elementos["como-jugar"].hidden = !elementos["como-jugar"].hidden;
    elementos.ayuda.setAttribute("aria-expanded", String(!elementos["como-jugar"].hidden));
});

elementos.pista.addEventListener("click", () => {
    partida.pista = calcularPista();
    partida.aviso = null;
    actualizarTablero();
});

deshacer.addEventListener("click", () => {
    partida.camino.pop();
    partida.pista = null;
    partida.aviso = { mensaje: "deshecho", estado: "informacion" };
    guardarCambio();
    if (deshacer.disabled) {
        enfocarActual();
    }
});

reiniciar.addEventListener("click", () => {
    if (window.confirm(diccionario.confirmar)) {
        abrirNivel(partida.numero);
    }
});

for (const boton of botonesNivel) {
    boton.addEventListener("click", () => {
        const numero = Number(boton.dataset.nivel);
        if (numero !== partida.numero) {
            abrirNivel(numero);
        }
    });
}

siguiente.addEventListener("click", () => {
    abrirNivel((partida.numero + 1) % niveles.length);
});

prepararLeyenda();
const nivelGuardadoValido = Number.isInteger(guardado.numero) && niveles[guardado.numero]
    && guardado.numero <= partida.desbloqueado;
cargarNivel(nivelGuardadoValido ? guardado.numero : 0, nivelGuardadoValido ? guardado.camino : []);
