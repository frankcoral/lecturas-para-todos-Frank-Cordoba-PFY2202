describe("Catálogo de libros - Lecturas para Todos", () => {
  beforeEach(() => {
    cy.visit("/#/catalogo");
    cy.contains("12 libros mostrados").should("be.visible");
  });

  it("muestra los 12 libros del catálogo", () => {
    cy.contains("h1", "Catálogo de libros").should("be.visible");

    cy.get("article").should("have.length", 12);

    cy.contains("El jardín de los secretos").should("be.visible");
    cy.contains("Cartas desde el sur").should("be.visible");
  });

  it("filtra los libros por género literario", () => {
    cy.get("#filtro-genero").select("Misterio");

    cy.contains("4 libros mostrados").should("be.visible");
    cy.get("article").should("have.length", 4);

    cy.contains("El misterio del faro").should("be.visible");
    cy.contains("El jardín de los secretos").should("not.exist");

    cy.get("#filtro-genero").select("Todos");

    cy.contains("12 libros mostrados").should("be.visible");
    cy.get("article").should("have.length", 12);
  });

  it("muestra ejemplares disponibles, prestados y usuarios", () => {
    cy.contains("article", "Cartas desde el sur").within(() => {
      cy.contains("Disponibles").parent().should("contain.text", "0");

      cy.contains("Prestadas").parent().should("contain.text", "3");

      cy.contains("Javier Morales").should("be.visible");
      cy.contains("Préstamo: 2026-12-07").should("be.visible");
    });
  });

  it("conserva el filtro al navegar entre páginas", () => {
    cy.get("#filtro-genero").select("Ciencia ficción");

    cy.contains("4 libros mostrados").should("be.visible");

    cy.get('nav[aria-label="Navegación principal"]')
      .contains("Usuarios y préstamos")
      .click();

    cy.location("hash").should("eq", "#/usuarios");

    cy.get('nav[aria-label="Navegación principal"]')
      .contains("Catálogo de libros")
      .click();

    cy.get("#filtro-genero").should("have.value", "Ciencia ficción");

    cy.get("article").should("have.length", 4);
  });

  it("permite consultar el catálogo en pantalla móvil", () => {
    cy.viewport(390, 844);

    cy.contains("h1", "Catálogo de libros").should("be.visible");

    cy.get("#filtro-genero").select("Misterio");

    cy.contains("4 libros mostrados").should("be.visible");
    cy.get("article").should("have.length", 4);
  });
});
