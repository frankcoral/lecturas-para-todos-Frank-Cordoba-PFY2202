/** @jest-environment node */

import { server } from "../mocks/server.js";

beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});

describe("Integración del backend mock con MSW", () => {
  test("REST devuelve el catálogo de 12 libros", async () => {
    const respuesta = await fetch("http://localhost:5173/api/libros");

    expect(respuesta.status).toBe(200);

    const datos = await respuesta.json();

    expect(datos.libros).toHaveLength(12);
    expect(datos.libros[0]).toMatchObject({
      id: "lib-001",
      titulo: "El jardín de los secretos",
    });
  });

  test("GraphQL devuelve usuarios y préstamos", async () => {
    const respuesta = await fetch("http://localhost:5173/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
            query ConsultarBiblioteca {
              usuarios {
                id
                nombre
              }
              prestamos {
                id
                usuarioId
                libroId
              }
            }
          `,
      }),
    });

    expect(respuesta.status).toBe(200);

    const resultado = await respuesta.json();

    expect(resultado.errors).toBeUndefined();
    expect(resultado.data.usuarios).toHaveLength(8);
    expect(resultado.data.prestamos).toHaveLength(16);
  });
});
