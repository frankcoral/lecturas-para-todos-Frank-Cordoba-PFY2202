import { jest } from "@jest/globals";

const solicitarJson = jest.fn();

jest.unstable_mockModule("../services/apiClient.js", () => ({
  solicitarJson,
}));

const { obtenerBiblioteca } = await import("../services/bibliotecaService.js");

const usuarioValido = {
  id: "usr-001",
  nombre: "María González",
  correo: "maria@example.com",
};

const prestamoValido = {
  id: "pre-001",
  usuarioId: "usr-001",
  libroId: "lib-001",
  fechaPrestamo: "2026-12-01",
  fechaDevolucionPrevista: "2026-12-22",
  fechaDevolucionReal: null,
};

beforeEach(() => {
  jest.resetAllMocks();
});

describe("Servicio GraphQL de la biblioteca", () => {
  test("obtiene correctamente usuarios y préstamos", async () => {
    solicitarJson.mockResolvedValue({
      data: {
        usuarios: [usuarioValido],
        prestamos: [prestamoValido],
      },
    });

    const resultado = await obtenerBiblioteca();

    expect(resultado.usuarios).toEqual([usuarioValido]);
    expect(resultado.prestamos).toEqual([prestamoValido]);

    expect(solicitarJson).toHaveBeenCalledWith(
      "graphql",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }),
    );

    const opciones = solicitarJson.mock.calls[0][1];
    const cuerpo = JSON.parse(opciones.body);

    expect(cuerpo.query).toContain("ConsultarBiblioteca");
    expect(cuerpo.query).toContain("usuarios");
    expect(cuerpo.query).toContain("prestamos");
  });

  test("acepta usuarios y préstamos vacíos", async () => {
    solicitarJson.mockResolvedValue({
      data: {
        usuarios: [],
        prestamos: [],
      },
    });

    await expect(obtenerBiblioteca()).resolves.toEqual({
      usuarios: [],
      prestamos: [],
    });
  });

  test("detecta errores devueltos por GraphQL", async () => {
    solicitarJson.mockResolvedValue({
      errors: [{ message: "Error de consulta" }],
    });

    await expect(obtenerBiblioteca()).rejects.toThrow(
      "No fue posible consultar los datos de la biblioteca.",
    );
  });

  test("rechaza respuestas sin listas válidas", async () => {
    solicitarJson.mockResolvedValue({
      data: {
        usuarios: null,
        prestamos: [],
      },
    });

    await expect(obtenerBiblioteca()).rejects.toThrow(
      "La biblioteca recibió información no válida.",
    );
  });

  test("rechaza usuarios con datos incorrectos", async () => {
    solicitarJson.mockResolvedValue({
      data: {
        usuarios: [{ ...usuarioValido, nombre: null }],
        prestamos: [],
      },
    });

    await expect(obtenerBiblioteca()).rejects.toThrow(
      "Los registros de la biblioteca contienen datos incorrectos.",
    );
  });

  test("rechaza préstamos con datos incorrectos", async () => {
    solicitarJson.mockResolvedValue({
      data: {
        usuarios: [usuarioValido],
        prestamos: [
          {
            ...prestamoValido,
            fechaDevolucionPrevista: 123,
          },
        ],
      },
    });

    await expect(obtenerBiblioteca()).rejects.toThrow(
      "Los registros de la biblioteca contienen datos incorrectos.",
    );
  });

  test("acepta préstamos con devolución realizada", async () => {
    solicitarJson.mockResolvedValue({
      data: {
        usuarios: [usuarioValido],
        prestamos: [
          {
            ...prestamoValido,
            fechaDevolucionReal: "2026-12-18",
          },
        ],
      },
    });

    const resultado = await obtenerBiblioteca();

    expect(resultado.prestamos[0].fechaDevolucionReal).toBe("2026-12-18");
  });

  test("propaga los errores de conexión", async () => {
    solicitarJson.mockRejectedValue(
      new Error("No fue posible establecer conexión con el servicio."),
    );

    await expect(obtenerBiblioteca()).rejects.toThrow(
      "No fue posible establecer conexión con el servicio.",
    );
  });
});
