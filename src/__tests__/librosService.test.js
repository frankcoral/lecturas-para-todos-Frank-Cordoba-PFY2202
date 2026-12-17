import { jest } from "@jest/globals";

const solicitarJson = jest.fn();

jest.unstable_mockModule("../services/apiClient.js", () => ({
  solicitarJson,
}));

const { obtenerLibros } = await import("../services/librosService.js");

const libroValido = {
  id: "lib-001",
  titulo: "El jardín de los secretos",
  autor: "Clara Mendoza",
  isbn: "9789560010001",
  genero: "Novela",
  copiasTotales: 5,
};

beforeEach(() => {
  jest.resetAllMocks();
});

describe("Servicio REST de libros", () => {
  test("obtiene correctamente los libros", async () => {
    solicitarJson.mockResolvedValue({
      libros: [libroValido],
    });

    const resultado = await obtenerLibros();

    expect(resultado).toEqual([libroValido]);
    expect(solicitarJson).toHaveBeenCalledWith("api/libros");
    expect(solicitarJson).toHaveBeenCalledTimes(1);
  });

  test("acepta un catálogo vacío", async () => {
    solicitarJson.mockResolvedValue({
      libros: [],
    });

    await expect(obtenerLibros()).resolves.toEqual([]);
  });

  test("rechaza respuestas sin una lista de libros", async () => {
    solicitarJson.mockResolvedValue({
      libros: null,
    });

    await expect(obtenerLibros()).rejects.toThrow(
      "El catálogo recibió información no válida.",
    );
  });

  test("rechaza libros con datos incorrectos", async () => {
    solicitarJson.mockResolvedValue({
      libros: [
        {
          ...libroValido,
          copiasTotales: -2,
        },
      ],
    });

    await expect(obtenerLibros()).rejects.toThrow(
      "Algunos libros contienen información incorrecta.",
    );
  });

  test("propaga los errores del servicio HTTP", async () => {
    solicitarJson.mockRejectedValue(
      new Error("El servicio no está disponible temporalmente."),
    );

    await expect(obtenerLibros()).rejects.toThrow(
      "El servicio no está disponible temporalmente.",
    );
  });
});
