import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../App.jsx";

jest.mock("../pages/Inicio.jsx", () => ({
  __esModule: true,
  default: () => "Vista de inicio",
}));

jest.mock("../pages/Catalogo.jsx", () => ({
  __esModule: true,
  default: () => "Vista del catálogo",
}));

jest.mock("../pages/Usuarios.jsx", () => ({
  __esModule: true,
  default: () => "Vista de usuarios",
}));

function renderizarRuta(ruta) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <App />
    </MemoryRouter>,
  );
}

describe("Navegación de Lecturas para Todos", () => {
  test("muestra la página de inicio", () => {
    renderizarRuta("/");

    expect(screen.getByText("Vista de inicio")).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "Inicio" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("permite navegar al catálogo de libros", async () => {
    const usuario = userEvent.setup();

    renderizarRuta("/");

    await usuario.click(
      screen.getByRole("link", { name: "Catálogo de libros" }),
    );

    expect(screen.getByText("Vista del catálogo")).toBeInTheDocument();
  });

  test("permite navegar a usuarios y préstamos", async () => {
    const usuario = userEvent.setup();

    renderizarRuta("/");

    await usuario.click(
      screen.getByRole("link", { name: "Usuarios y préstamos" }),
    );

    expect(screen.getByText("Vista de usuarios")).toBeInTheDocument();
  });

  test("muestra la página 404 en una ruta inexistente", () => {
    renderizarRuta("/pagina-inexistente");

    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();

    expect(screen.getByText("Página no encontrada")).toBeInTheDocument();
  });

  test("permite regresar al inicio desde la página 404", async () => {
    const usuario = userEvent.setup();

    renderizarRuta("/pagina-inexistente");

    await usuario.click(screen.getByRole("link", { name: "Volver al inicio" }));

    expect(screen.getByText("Vista de inicio")).toBeInTheDocument();
  });
});
