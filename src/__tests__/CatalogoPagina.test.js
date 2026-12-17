import { jest } from "@jest/globals";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import filtrosReducer, { seleccionarGenero } from "../store/filtrosSlice.js";
import { libros as librosBase } from "../mocks/data/libros.js";
import { usuarios as usuariosBase } from "../mocks/data/usuarios.js";
import { prestamos as prestamosBase } from "../mocks/data/prestamos.js";

const cargarBiblioteca = jest.fn(() => ({
  type: "biblioteca/cargarPrueba",
}));

jest.unstable_mockModule("../store/bibliotecaSlice.js", () => ({
  cargarBiblioteca,
}));

const moduloCatalogo = await import("../pages/Catalogo.jsx");
const Catalogo = moduloCatalogo.default?.default ?? moduloCatalogo.default;

function renderizarCatalogo(datos = {}, generoInicial = "Todos") {
  const estado = {
    libros: librosBase,
    usuarios: usuariosBase,
    prestamos: prestamosBase,
    estado: "exito",
    error: null,
    ...datos,
  };

  const store = configureStore({
    reducer: {
      biblioteca: (state = estado) => state,
      filtros: filtrosReducer,
    },
  });

  store.dispatch(seleccionarGenero(generoInicial));

  render(
    <Provider store={store}>
      <Catalogo />
    </Provider>,
  );

  return store;
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Página del catálogo de libros", () => {
  test("muestra los 12 libros registrados", () => {
    renderizarCatalogo();

    expect(
      screen.getByRole("heading", {
        name: "Catálogo de libros",
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole("status")).toHaveTextContent("12 libros mostrados");

    expect(screen.getAllByRole("article")).toHaveLength(12);

    expect(
      screen.getByRole("heading", {
        name: "El jardín de los secretos",
      }),
    ).toBeInTheDocument();
  });

  test("filtra por género y actualiza Redux", async () => {
    const usuario = userEvent.setup();
    const store = renderizarCatalogo();

    const filtro = screen.getByRole("combobox", {
      name: "Filtrar por género literario",
    });

    await usuario.selectOptions(filtro, "Misterio");

    expect(store.getState().filtros.generoSeleccionado).toBe("Misterio");

    expect(screen.getByRole("status")).toHaveTextContent("4 libros mostrados");

    expect(screen.getAllByRole("article")).toHaveLength(4);

    expect(
      screen.getByRole("heading", {
        name: "El misterio del faro",
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("heading", {
        name: "El jardín de los secretos",
      }),
    ).not.toBeInTheDocument();

    await usuario.selectOptions(filtro, "Todos");

    expect(screen.getAllByRole("article")).toHaveLength(12);
  });

  test("respeta el género previamente seleccionado en Redux", () => {
    renderizarCatalogo({}, "Ciencia ficción");

    expect(screen.getByRole("combobox")).toHaveValue("Ciencia ficción");

    expect(screen.getByRole("status")).toHaveTextContent("4 libros mostrados");
  });

  test("muestra autor, ISBN y disponibilidad real", () => {
    renderizarCatalogo();

    const tarjeta = screen
      .getByRole("heading", { name: "Cartas desde el sur" })
      .closest("article");

    expect(within(tarjeta).getByText("Isabel Fuentes")).toBeInTheDocument();

    expect(
      within(tarjeta).getByText("ISBN: 9789560010003"),
    ).toBeInTheDocument();

    expect(within(tarjeta).getByText("0")).toBeInTheDocument();
    expect(within(tarjeta).getByText("3")).toBeInTheDocument();

    expect(within(tarjeta).getByText("Javier Morales")).toBeInTheDocument();

    expect(
      within(tarjeta).getByText("Préstamo: 2026-12-07"),
    ).toBeInTheDocument();
  });

  test("identifica libros sin préstamos vigentes", () => {
    renderizarCatalogo();

    const tarjeta = screen
      .getByRole("heading", { name: "La ciudad del mañana" })
      .closest("article");

    expect(
      within(tarjeta).getByText("No existen préstamos vigentes."),
    ).toBeInTheDocument();
  });

  test("limita a 10 libros por género incluso en Todos", () => {
    const novelas = Array.from({ length: 12 }, (_, i) => ({
      ...librosBase[0],
      id: `novela-${i + 1}`,
      titulo: `Novela número ${i + 1}`,
    }));

    const misterios = librosBase
      .filter((libro) => libro.genero === "Misterio")
      .slice(0, 2);

    renderizarCatalogo({
      libros: [...novelas, ...misterios],
      prestamos: [],
    });

    expect(screen.getByRole("status")).toHaveTextContent("12 libros mostrados");

    expect(screen.getAllByRole("article")).toHaveLength(12);

    expect(
      screen.getByRole("heading", {
        name: "Novela número 10",
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("heading", {
        name: "Novela número 11",
      }),
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "El misterio del faro",
      }),
    ).toBeInTheDocument();
  });

  test("muestra un catálogo vacío sin errores", () => {
    renderizarCatalogo({
      libros: [],
      usuarios: [],
      prestamos: [],
    });

    expect(screen.getByRole("status")).toHaveTextContent("0 libros mostrados");

    expect(screen.queryAllByRole("article")).toHaveLength(0);
  });

  test("solicita cargar los datos inicialmente", () => {
    renderizarCatalogo({ estado: "inactivo" });

    expect(screen.getByRole("status")).toHaveTextContent(
      "Cargando catálogo...",
    );

    expect(cargarBiblioteca).toHaveBeenCalledTimes(1);
  });

  test("muestra la carga sin duplicar solicitudes", () => {
    renderizarCatalogo({ estado: "cargando" });

    expect(screen.getByRole("status")).toHaveTextContent(
      "Cargando catálogo...",
    );

    expect(cargarBiblioteca).not.toHaveBeenCalled();
  });

  test("muestra errores y permite reintentar", async () => {
    const usuario = userEvent.setup();

    renderizarCatalogo({
      estado: "error",
      error: "Servicio no disponible.",
    });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Servicio no disponible.",
    );

    await usuario.click(screen.getByRole("button", { name: "Reintentar" }));

    expect(cargarBiblioteca).toHaveBeenCalledTimes(1);
  });
});
