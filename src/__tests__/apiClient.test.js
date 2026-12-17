import { jest } from "@jest/globals";

const moduloApi = await import("../services/apiClient.js");

const apiClient = moduloApi.default?.solicitarJson
  ? moduloApi.default
  : moduloApi;

const { obtenerRutaApi, solicitarJson } = apiClient;

const fetchOriginal = globalThis.fetch;

beforeEach(() => {
  globalThis.fetch = jest.fn();
});

afterEach(() => {
  globalThis.fetch = fetchOriginal;
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe("Cliente HTTP de la biblioteca", () => {
  test("construye rutas compatibles con GitHub Pages", () => {
    expect(obtenerRutaApi("/api/libros", "/lecturas-para-todos/")).toBe(
      "/lecturas-para-todos/api/libros",
    );

    expect(obtenerRutaApi("graphql", "/")).toBe("/graphql");
  });

  test("obtiene y devuelve una respuesta JSON válida", async () => {
    const datos = { libros: [] };

    globalThis.fetch.mockResolvedValue({
      status: 200,
      ok: true,
      json: jest.fn().mockResolvedValue(datos),
    });

    const resultado = await solicitarJson("api/libros", {}, "/biblioteca/");

    expect(resultado).toEqual(datos);

    expect(globalThis.fetch).toHaveBeenCalledWith(
      "/biblioteca/api/libros",
      expect.objectContaining({
        signal: expect.any(AbortSignal),
      }),
    );
  });

  test("permite enviar consultas GraphQL por POST", async () => {
    globalThis.fetch.mockResolvedValue({
      status: 200,
      ok: true,
      json: jest.fn().mockResolvedValue({
        data: { usuarios: [], prestamos: [] },
      }),
    });

    const opciones = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: "query ConsultarBiblioteca { usuarios { id } }",
      }),
    };

    await solicitarJson("graphql", opciones, "/biblioteca/");

    expect(globalThis.fetch).toHaveBeenCalledWith(
      "/biblioteca/graphql",
      expect.objectContaining(opciones),
    );
  });

  test("informa cuando el servicio devuelve HTTP 404", async () => {
    globalThis.fetch.mockResolvedValue({
      status: 404,
      ok: false,
    });

    await expect(solicitarJson("api/libros", {}, "/")).rejects.toThrow(
      "No se encontró la información solicitada.",
    );
  });

  test("informa cuando el servidor devuelve HTTP 503", async () => {
    globalThis.fetch.mockResolvedValue({
      status: 503,
      ok: false,
    });

    await expect(solicitarJson("api/libros", {}, "/")).rejects.toThrow(
      "El servicio no está disponible temporalmente.",
    );
  });

  test("maneja otros errores HTTP", async () => {
    globalThis.fetch.mockResolvedValue({
      status: 403,
      ok: false,
    });

    await expect(solicitarJson("api/libros", {}, "/")).rejects.toThrow(
      "No fue posible completar la consulta.",
    );
  });

  test("detecta respuestas JSON incorrectas", async () => {
    globalThis.fetch.mockResolvedValue({
      status: 200,
      ok: true,
      json: jest.fn().mockRejectedValue(new SyntaxError("JSON incorrecto")),
    });

    await expect(solicitarJson("api/libros", {}, "/")).rejects.toThrow(
      "El servicio devolvió información no válida.",
    );
  });

  test("maneja errores de conexión", async () => {
    globalThis.fetch.mockRejectedValue(new TypeError("Failed to fetch"));

    await expect(solicitarJson("api/libros", {}, "/")).rejects.toThrow(
      "No fue posible establecer conexión con el servicio.",
    );
  });

  test("cancela una solicitud después de 8 segundos", async () => {
    jest.useFakeTimers();

    globalThis.fetch.mockImplementation((_ruta, opciones) => {
      return new Promise((_resolve, reject) => {
        opciones.signal.addEventListener("abort", () => {
          const error = new Error("Solicitud cancelada");
          error.name = "AbortError";
          reject(error);
        });
      });
    });

    const solicitud = solicitarJson("api/libros", {}, "/");

    jest.advanceTimersByTime(8000);

    await expect(solicitud).rejects.toThrow(
      "La consulta superó el tiempo de espera.",
    );
  });

  test("conserva los errores inesperados", async () => {
    globalThis.fetch.mockRejectedValue(new Error("Error inesperado"));

    await expect(solicitarJson("api/libros", {}, "/")).rejects.toThrow(
      "Error inesperado",
    );
  });
});
