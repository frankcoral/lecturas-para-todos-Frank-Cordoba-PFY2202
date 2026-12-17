function visitarConErrorInicial(ruta, crearError) {
  cy.visit("/", {
    onBeforeLoad(ventana) {
      const fetchOriginal = ventana.fetch.bind(ventana);
      let fallarUnaVez = true;

      ventana.fetch = (recurso, opciones) => {
        const url = typeof recurso === "string" ? recurso : recurso.url;

        if (fallarUnaVez && url.includes(ruta)) {
          fallarUnaVez = false;
          return crearError(ventana);
        }

        return fetchOriginal(recurso, opciones);
      };
    },
  });
}

describe("Errores y recuperación - Lecturas para Todos", () => {
  it("se recupera de un error HTTP 503 en REST", () => {
    visitarConErrorInicial("/api/libros", (ventana) =>
      Promise.resolve(
        new ventana.Response(
          JSON.stringify({ error: "Servicio no disponible" }),
          {
            status: 503,
            headers: {
              "Content-Type": "application/json",
            },
          },
        ),
      ),
    );

    cy.get('[role="alert"]').should(
      "contain.text",
      "El servicio no está disponible temporalmente.",
    );

    cy.contains("button", "Reintentar").click();

    cy.get('[role="alert"]').should("not.exist");

    cy.contains("article", "Libros registrados").should("contain.text", "12");

    cy.contains("article", "Usuarios registrados").should("contain.text", "8");
  });

  it("se recupera de un error de consulta GraphQL", () => {
    visitarConErrorInicial("/graphql", (ventana) =>
      Promise.resolve(
        new ventana.Response(
          JSON.stringify({
            errors: [{ message: "Error de consulta" }],
          }),
          {
            status: 200,
            headers: {
              "Content-Type": "application/json",
            },
          },
        ),
      ),
    );

    cy.get('[role="alert"]').should(
      "contain.text",
      "No fue posible consultar los datos de la biblioteca.",
    );

    cy.contains("button", "Reintentar").click();

    cy.get('[role="alert"]').should("not.exist");

    cy.contains("article", "Préstamos activos").should("contain.text", "14");
  });
});
