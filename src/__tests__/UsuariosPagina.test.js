import { jest } from "@jest/globals";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { libros as librosBase } from "../mocks/data/libros.js";
import { usuarios as usuariosBase } from "../mocks/data/usuarios.js";
import { prestamos as prestamosBase } from "../mocks/data/prestamos.js";

const cargarBiblioteca = jest.fn(() => ({
  type: "biblioteca/cargarPrueba",
}));

jest.unstable_mockModule("../store/bibliotecaSlice.js", () => ({
  cargarBiblioteca,
}));

const moduloUsuarios = await import("../pages/Usuarios.jsx");
const Usuarios = moduloUsuarios.default?.default ?? moduloUsuarios.default;

function renderizarUsuarios(datos = {}) {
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
    },
  });

  return render(
    <Provider store={store}>
      <Usuarios />
    </Provider>,
  );
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Página de usuarios y préstamos", () => {
  test("muestra los ocho usuarios registrados", () => {
    renderizarUsuarios();

    expect(
      screen.getByRole("heading", {
        name: "Usuarios y préstamos",
      }),
    ).toBeInTheDocument();

    expect(screen.getAllByRole("article")).toHaveLength(8);

    expect(
      screen.getByRole("heading", {
        name: "María González",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("maria.gonzalez@example.com")).toBeInTheDocument();
  });

  test("muestra el historial de préstamos de cada usuario", () => {
    renderizarUsuarios();

    const tarjeta = screen
      .getByRole("heading", { name: "María González" })
      .closest("article");

    expect(
      within(tarjeta).getByRole("heading", {
        name: "Historial de préstamos (2)",
      }),
    ).toBeInTheDocument();

    expect(
      within(tarjeta).getByText("El jardín de los secretos"),
    ).toBeInTheDocument();

    expect(within(tarjeta).getByText("Horizonte infinito")).toBeInTheDocument();
  });

  test("distingue préstamos activos de devueltos", () => {
    renderizarUsuarios();

    expect(screen.getAllByText("Activo")).toHaveLength(14);
    expect(screen.getAllByText("Devuelto")).toHaveLength(2);
  });

  test("muestra las fechas y los datos del libro prestado", () => {
    renderizarUsuarios();

    const tarjeta = screen
      .getByRole("heading", { name: "María González" })
      .closest("article");

    expect(
      within(tarjeta).getByText("Autor: Clara Mendoza"),
    ).toBeInTheDocument();

    expect(
      within(tarjeta).getByText("ISBN: 9789560010001"),
    ).toBeInTheDocument();

    expect(
      within(tarjeta).getByText("Fecha de préstamo: 2026-12-01"),
    ).toBeInTheDocument();

    expect(
      within(tarjeta).getByText("Devolución prevista: 2026-12-22"),
    ).toBeInTheDocument();
  });

  test("muestra las fechas de devolución realizadas", () => {
    renderizarUsuarios();

    const tarjeta = screen
      .getByRole("heading", { name: "Daniela Herrera" })
      .closest("article");

    expect(
      within(tarjeta).getByText("Devolución realizada: 2026-11-18"),
    ).toBeInTheDocument();

    expect(within(tarjeta).getByText("Devuelto")).toBeInTheDocument();
  });

  test("identifica usuarios sin préstamos", () => {
    renderizarUsuarios({
      usuarios: [
        {
          id: "usr-sin",
          nombre: "Usuario sin préstamos",
          correo: "sinprestamos@example.com",
        },
      ],
      prestamos: [],
    });

    expect(
      screen.getByText("Este usuario no registra préstamos."),
    ).toBeInTheDocument();
  });

  test("informa cuando un libro ya no está disponible", () => {
    renderizarUsuarios({
      usuarios: [usuariosBase[0]],
      libros: [],
      prestamos: [
        {
          ...prestamosBase[0],
          libroId: "lib-inexistente",
        },
      ],
    });

    expect(screen.getByText("Libro no disponible")).toBeInTheDocument();

    expect(screen.queryByText(/Autor:/)).not.toBeInTheDocument();
  });

  test("permite mostrar una lista de usuarios vacía", () => {
    renderizarUsuarios({
      usuarios: [],
      prestamos: [],
    });

    expect(screen.queryAllByRole("article")).toHaveLength(0);

    expect(
      screen.getByRole("heading", {
        name: "Usuarios y préstamos",
      }),
    ).toBeInTheDocument();
  });

  test("solicita los datos cuando el estado está inactivo", () => {
    renderizarUsuarios({ estado: "inactivo" });

    expect(screen.getByRole("status")).toHaveTextContent(
      "Cargando usuarios y préstamos...",
    );

    expect(cargarBiblioteca).toHaveBeenCalledTimes(1);
  });

  test("muestra el estado de carga sin duplicar solicitudes", () => {
    renderizarUsuarios({ estado: "cargando" });

    expect(screen.getByRole("status")).toHaveTextContent(
      "Cargando usuarios y préstamos...",
    );

    expect(cargarBiblioteca).not.toHaveBeenCalled();
  });

  test("muestra errores y permite reintentar", async () => {
    const usuario = userEvent.setup();

    renderizarUsuarios({
      estado: "error",
      error: "Servicio de biblioteca no disponible.",
    });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Servicio de biblioteca no disponible.",
    );

    await usuario.click(screen.getByRole("button", { name: "Reintentar" }));

    expect(cargarBiblioteca).toHaveBeenCalledTimes(1);
  });
});
