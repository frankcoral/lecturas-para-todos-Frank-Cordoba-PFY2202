import { jest } from "@jest/globals";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const cargarBiblioteca = jest.fn(() => ({
  type: "biblioteca/cargarPrueba",
}));

jest.unstable_mockModule("../store/bibliotecaSlice.js", () => ({
  cargarBiblioteca,
}));

const moduloInicio = await import("../pages/Inicio.jsx");
const Inicio = moduloInicio.default?.default ?? moduloInicio.default;

function renderizarInicio(datos = {}) {
  const estado = {
    libros: [],
    usuarios: [],
    prestamos: [],
    estado: "exito",
    error: null,
    ...datos,
  };

  const store = configureStore({
    reducer: {
      biblioteca: (state = estado) => state,
    },
  });

  return render(
    <Provider store={store}>
      <Inicio />
    </Provider>,
  );
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Página de inicio de la biblioteca", () => {
  test("muestra el título y la descripción", () => {
    renderizarInicio();

    expect(
      screen.getByRole("heading", {
        name: "Lecturas para Todos",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText(/consulta nuestro catálogo/i)).toBeInTheDocument();
  });

  test("muestra correctamente los indicadores", () => {
    const libros = Array.from({ length: 12 }, (_, i) => ({
      id: `lib-${i}`,
    }));

    const usuarios = Array.from({ length: 8 }, (_, i) => ({
      id: `usr-${i}`,
    }));

    const prestamos = Array.from({ length: 16 }, (_, i) => ({
      id: `pre-${i}`,
      fechaDevolucionReal: i < 14 ? null : "2026-12-10",
    }));

    renderizarInicio({ libros, usuarios, prestamos });

    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("8")).toBeInTheDocument();
    expect(screen.getByText("14")).toBeInTheDocument();

    expect(screen.getByText("Préstamos activos")).toBeInTheDocument();
  });

  test("muestra un mensaje durante la carga", () => {
    renderizarInicio({ estado: "cargando" });

    expect(screen.getByRole("status")).toHaveTextContent(
      "Cargando información de la biblioteca...",
    );
  });

  test("solicita cargar los datos cuando está inactiva", () => {
    renderizarInicio({ estado: "inactivo" });

    expect(cargarBiblioteca).toHaveBeenCalledTimes(1);
  });

  test("muestra el error y permite solicitar un reintento", async () => {
    const usuario = userEvent.setup();

    renderizarInicio({
      estado: "error",
      error: "No fue posible cargar los datos.",
    });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "No fue posible cargar los datos.",
    );

    await usuario.click(screen.getByRole("button", { name: "Reintentar" }));

    expect(cargarBiblioteca).toHaveBeenCalledTimes(1);
  });
});
