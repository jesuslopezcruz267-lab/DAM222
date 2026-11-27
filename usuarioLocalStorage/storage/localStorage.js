const tieneLocalStorage = () =>
  typeof window !== "undefined" && typeof window.localStorage !== "undefined";

/**
 * Guarda un valor en localStorage serializado como JSON.
 */
export const guardarDato = async (clave, valor) => {
  try {
    if (!tieneLocalStorage()) return false;
    const jsonValue = JSON.stringify(valor);
    window.localStorage.setItem(clave, jsonValue);
    return true;
  } catch (error) {
    console.error("Error al guardar en localStorage:", error);
    return false;
  }
};

/**
 * Recupera y deserializa un valor JSON desde localStorage.
 */
export const obtenerDato = async (clave) => {
  try {
    if (!tieneLocalStorage()) return null;
    const jsonValue = window.localStorage.getItem(clave);
    return jsonValue !== null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error("Error al obtener de localStorage:", error);
    return null;
  }
};

/**
 * Elimina una clave específica de localStorage.
 */
export const eliminarDato = async (clave) => {
  try {
    if (!tieneLocalStorage()) return false;
    window.localStorage.removeItem(clave);
    return true;
  } catch (error) {
    console.error("Error al eliminar de localStorage:", error);
    return false;
  }
};
