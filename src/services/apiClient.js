const TIEMPO_LIMITE_MS = 8000;

export function obtenerRutaApi(ruta, baseUrl = import.meta.env.BASE_URL) {
  const rutaLimpia = ruta.replace(/^\/+/, "");
  return `${baseUrl}${rutaLimpia}`;
}

export async function solicitarJson(
  ruta,
  opciones = {},
  baseUrl = import.meta.env.BASE_URL,
) {
  const controlador = new AbortController();

  const temporizador = setTimeout(() => {
    controlador.abort();
  }, TIEMPO_LIMITE_MS);

  try {
    const respuesta = await fetch(obtenerRutaApi(ruta, baseUrl), {
      ...opciones,
      signal: controlador.signal,
    });

    if (respuesta.status === 404) {
      throw new Error("No se encontró la información solicitada.");
    }

    if (respuesta.status >= 500) {
      throw new Error("El servicio no está disponible temporalmente.");
    }

    if (!respuesta.ok) {
      throw new Error("No fue posible completar la consulta.");
    }

    try {
      return await respuesta.json();
    } catch (error) {
      throw new Error("El servicio devolvió información no válida.", {
        cause: error,
      });
    }
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("La consulta superó el tiempo de espera.", {
        cause: error,
      });
    }

    if (error instanceof TypeError) {
      throw new Error("No fue posible establecer conexión con el servicio.", {
        cause: error,
      });
    }

    throw error;
  } finally {
    clearTimeout(temporizador);
  }
}
