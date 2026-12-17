describe("Usuarios y préstamos - Lecturas para Todos", () => {
  beforeEach(() => {
    cy.visit("/#/usuarios");

    cy.contains("h1", "Usuarios y préstamos").should("be.visible");

    cy.get("article").should("have.length", 8);
  });

  it("muestra los ocho usuarios registrados", () => {
    cy.contains("article", "María González").within(() => {
      cy.contains("maria.gonzalez@example.com").should("be.visible");
    });

    cy.contains("article", "Pedro Ramírez").should("be.visible");

    cy.contains("article", "Daniela Herrera").should("be.visible");
  });

  it("muestra el historial de préstamos de María González", () => {
    cy.contains("article", "María González").within(() => {
      cy.contains("Historial de préstamos (2)").should("be.visible");

      cy.contains("El jardín de los secretos").should("be.visible");

      cy.contains("Horizonte infinito").should("be.visible");

      cy.get("li").should("have.length", 2);
    });
  });

  it("distingue préstamos activos y devueltos", () => {
    cy.contains("article", "Daniela Herrera").within(() => {
      cy.contains("Historial de préstamos (2)").should("be.visible");

      cy.contains("Activo").should("be.visible");
      cy.contains("Devuelto").should("be.visible");

      cy.contains("Devolución realizada: 2026-11-18").should("be.visible");
    });
  });

  it("muestra autor, ISBN y fechas del préstamo", () => {
    cy.contains("article", "María González").within(() => {
      cy.contains("Autor: Clara Mendoza").should("be.visible");

      cy.contains("ISBN: 9789560010001").should("be.visible");

      cy.contains("Fecha de préstamo: 2026-12-01").should("be.visible");

      cy.contains("Devolución prevista: 2026-12-22").should("be.visible");
    });
  });

  it("permite consultar usuarios y préstamos en móvil", () => {
    cy.viewport(390, 844);

    cy.contains("h1", "Usuarios y préstamos").should("be.visible");

    cy.get("article").should("have.length", 8);

    cy.contains("article", "María González")
      .scrollIntoView()
      .should("be.visible");

    cy.contains("Historial de préstamos (2)").first().should("be.visible");
  });
});
