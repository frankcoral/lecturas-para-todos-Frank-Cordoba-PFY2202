import { configureStore } from "@reduxjs/toolkit";
import { jest } from "@jest/globals";

const obtenerLibros = jest.fn();
const obtenerBiblioteca = jest.fn();

jest.unstable_mockModule("../services/librosService.js", () => ({
  obtenerLibros,
}));

jest.unstable_mockModule("../services/bibliotecaService.js", () => ({
  obtenerBiblioteca,
}));

const { default: bibliotecaReducer, cargarBiblioteca } =
  await import("../store/bibliotecaSlice.js");

function crearStore() {
  return configureStore({
    reducer: {
      biblioteca: bibliotecaReducer,
    },
  });
}

beforeEach(() => {
  jest.resetAllMocks();
});

describe("Gestión de la biblioteca con Redux", () => {
  test("inicia sin datos y en estado inactivo", () => {
    const store = crearStore();
    const estado = store.getState().biblioteca;

    expect(estado.libros).toEqual([]);
    expect(estado.usuarios).toEqual([]);
    expect(estado.prestamos).toEqual([]);
    expect(estado.estado).toBe("inactivo");
    expect(estado.error).toBeNull();
  });

  test("carga correctamente los datos REST y GraphQL", async () => {
    const store = crearStore();

    const libros = [{ id: "lib-001", titulo: "Libro de prueba" }];
    const usuarios = [{ id: "usr-001", nombre: "María" }];
    const prestamos = [{ id: "pre-001" }];

    obtenerLibros.mockResolvedValue(libros);
    obtenerBiblioteca.mockResolvedValue({
      usuarios,
      prestamos,
    });

    const solicitud = store.dispatch(cargarBiblioteca());

    expect(store.getState().biblioteca.estado).toBe("cargando");

    await solicitud;

    const estado = store.getState().biblioteca;

    expect(estado.estado).toBe("exito");
    expect(estado.libros).toEqual(libros);
    expect(estado.usuarios).toEqual(usuarios);
    expect(estado.prestamos).toEqual(prestamos);
    expect(estado.error).toBeNull();

    expect(obtenerLibros).toHaveBeenCalledTimes(1);
    expect(obtenerBiblioteca).toHaveBeenCalledTimes(1);
  });

  test("muestra errores y permite reintentar", async () => {
    const store = crearStore();

    obtenerLibros
      .mockRejectedValueOnce(new Error("Servicio no disponible"))
      .mockResolvedValueOnce([]);

    obtenerBiblioteca.mockResolvedValue({
      usuarios: [],
      prestamos: [],
    });

    await store.dispatch(cargarBiblioteca());

    expect(store.getState().biblioteca.estado).toBe("error");
    expect(store.getState().biblioteca.error).toBe("Servicio no disponible");

    await store.dispatch(cargarBiblioteca());

    expect(store.getState().biblioteca.estado).toBe("exito");
    expect(store.getState().biblioteca.error).toBeNull();
    expect(obtenerLibros).toHaveBeenCalledTimes(2);
  });

  test("controla errores inesperados sin interrumpir Redux", async () => {
    const store = crearStore();

    obtenerLibros.mockRejectedValue("Error inesperado");
    obtenerBiblioteca.mockResolvedValue({
      usuarios: [],
      prestamos: [],
    });

    await store.dispatch(cargarBiblioteca());

    expect(store.getState().biblioteca.estado).toBe("error");
    expect(store.getState().biblioteca.error).toBe(
      "No fue posible cargar la información de la biblioteca.",
    );
  });
});
