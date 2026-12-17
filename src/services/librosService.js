import { solicitarJson } from "./apiClient.js";

export async function obtenerLibros() {
  const datos = await solicitarJson("api/libros");

  if (!datos || !Array.isArray(datos.libros)) {
    throw new Error("El catálogo recibió información no válida.");
  }

  const librosValidos = datos.libros.every(
    (libro) =>
      typeof libro.id === "string" &&
      typeof libro.titulo === "string" &&
      typeof libro.autor === "string" &&
      typeof libro.isbn === "string" &&
      typeof libro.genero === "string" &&
      Number.isInteger(libro.copiasTotales) &&
      libro.copiasTotales >= 0,
  );

  if (!librosValidos) {
    throw new Error("Algunos libros contienen información incorrecta.");
  }

  return datos.libros;
}
