describe("Navegación principal - Lecturas para Todos", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("muestra la página de inicio y sus indicadores", () => {
    cy.get("h1")
      .should("be.visible")
      .and("contain.text", "Lecturas")
      .and("contain.text", "para Todos");

    cy.contains("Libros registrados").should("be.visible");
    cy.contains("Usuarios registrados").should("be.visible");
    cy.contains("Préstamos activos").should("be.visible");
  });

  it("permite navegar al catálogo de libros", () => {
    cy.get('nav[aria-label="Navegación principal"]')
      .contains("Catálogo de libros")
      .click();

    cy.location("hash").should("eq", "#/catalogo");

    cy.contains("h1", "Catálogo de libros").should("be.visible");
  });

  it("permite navegar a usuarios y préstamos", () => {
    cy.get('nav[aria-label="Navegación principal"]')
      .contains("Usuarios y préstamos")
      .click();

    cy.location("hash").should("eq", "#/usuarios");

    cy.contains("h1", "Usuarios y préstamos").should("be.visible");
  });

  it("muestra la página 404 y permite regresar al inicio", () => {
    cy.visit("/#/pagina-inexistente");

    cy.contains("h1", "404").should("be.visible");
    cy.contains("Página no encontrada").should("be.visible");

    cy.contains("Volver al inicio").click();

    cy.location("hash").should("eq", "#/");

    cy.get("h1")
      .should("be.visible")
      .and("contain.text", "Lecturas")
      .and("contain.text", "para Todos");
  });
});
