const claveProgreso = "cerda_tracat_guiado";
const claveIdioma = "cerda_tracat_guiado_lang";

// Mantiene el juego abierto aunque el navegador no permita guardar.
function leerDato(clave, esJson = false) {
    try {
        const guardado = localStorage.getItem(clave);
        return esJson ? JSON.parse(guardado) : guardado;
    } catch (error) {
        console.warn("No se pudo leer el progreso guardado.", error);
        return null;
    }
}

export function leerPartida() {
    const progreso = leerDato(claveProgreso, true) ?? {};
    return {
        numero: progreso.numero,
        desbloqueado: progreso.desbloqueado,
        camino: Array.isArray(progreso.camino) ? progreso.camino : []
    };
}

// Mantiene el juego abierto aunque el navegador no permita guardar.
function guardarDato(clave, valor) {
    try {
        localStorage.setItem(clave, valor);
    } catch (error) {
        console.warn("No se pudo guardar el dato.", clave, error);
    }
}

export function guardarProgreso({ numero, desbloqueado, camino }) {
    guardarDato(claveProgreso, JSON.stringify({ numero, desbloqueado, camino }));
}

export function leerIdioma() {
    const codigo = leerDato(claveIdioma);
    return codigo === "es" || codigo === "en" ? codigo : "ca";
}

export function guardarIdioma(codigo) {
    guardarDato(claveIdioma, codigo);
}
