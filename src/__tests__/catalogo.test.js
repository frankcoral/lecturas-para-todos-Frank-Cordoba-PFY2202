import { construirCatalogo } from "../utils/catalogo.js";

describe("Construcción del catálogo de libros", () => {
  const libros = [
    {
      id: "lib-001",
      titulo: "Libro de prueba",
      autor: "Autor de prueba",
      isbn: "9789560010001",
      genero: "Novela",
      copiasTotales: 3,
    },
  ];

  const usuarios = [
    { id: "usr-001", nombre: "María González" },
    { id: "usr-002", nombre: "Pedro Ramírez" },
  ];

  const prestamos = [
    {
      id: "pre-001",
      usuarioId: "usr-001",
      libroId: "lib-001",
      fechaPrestamo: "2026-12-01",
      fechaDevolucionPrevista: "2026-12-22",
      fechaDevolucionReal: null,
    },
    {
      id: "pre-002",
      usuarioId: "usr-002",
      libroId: "lib-001",
      fechaPrestamo: "2026-12-03",
      fechaDevolucionPrevista: "2026-12-24",
      fechaDevolucionReal: null,
    },
    {
      id: "pre-003",
      usuarioId: "usr-001",
      libroId: "lib-001",
      fechaPrestamo: "2026-11-01",
      fechaDevolucionPrevista: "2026-11-22",
      fechaDevolucionReal: "2026-11-18",
    },
  ];

  test("calcula correctamente las copias prestadas y disponibles", () => {
    const resultado = construirCatalogo(libros, usuarios, prestamos);

    expect(resultado[0].copiasPrestadas).toBe(2);
    expect(resultado[0].copiasDisponibles).toBe(1);
  });

  test("no cuenta los préstamos devueltos como activos", () => {
    const resultado = construirCatalogo(libros, usuarios, prestamos);

    expect(resultado[0].usuariosConPrestamo).toHaveLength(2);
    expect(resultado[0].usuariosConPrestamo.map((u) => u.nombre)).toEqual([
      "María González",
      "Pedro Ramírez",
    ]);
  });

  test("muestra todas las copias disponibles cuando no existen préstamos", () => {
    const resultado = construirCatalogo(libros, usuarios, []);

    expect(resultado[0].copiasPrestadas).toBe(0);
    expect(resultado[0].copiasDisponibles).toBe(3);
    expect(resultado[0].usuariosConPrestamo).toEqual([]);
  });

  test("identifica usuarios no encontrados sin interrumpir la aplicación", () => {
    const prestamoSinUsuario = [
      {
        ...prestamos[0],
        usuarioId: "usr-inexistente",
      },
    ];

    const resultado = construirCatalogo(libros, usuarios, prestamoSinUsuario);

    expect(resultado[0].usuariosConPrestamo[0].nombre).toBe(
      "Usuario no disponible",
    );
  });

  test("no modifica los datos originales", () => {
    const librosOriginales = JSON.parse(JSON.stringify(libros));
    const prestamosOriginales = JSON.parse(JSON.stringify(prestamos));

    construirCatalogo(libros, usuarios, prestamos);

    expect(libros).toEqual(librosOriginales);
    expect(prestamos).toEqual(prestamosOriginales);
  });
});
