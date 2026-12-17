import { solicitarJson } from "./apiClient.js";

const CONSULTA_BIBLIOTECA = `
  query ConsultarBiblioteca {
    usuarios {
      id
      nombre
      correo
    }
    prestamos {
      id
      usuarioId
      libroId
      fechaPrestamo
      fechaDevolucionPrevista
      fechaDevolucionReal
    }
  }
`;

export async function obtenerBiblioteca() {
  const resultado = await solicitarJson("graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: CONSULTA_BIBLIOTECA,
    }),
  });

  if (Array.isArray(resultado?.errors) && resultado.errors.length > 0) {
    throw new Error("No fue posible consultar los datos de la biblioteca.");
  }

  const usuarios = resultado?.data?.usuarios;
  const prestamos = resultado?.data?.prestamos;

  if (!Array.isArray(usuarios) || !Array.isArray(prestamos)) {
    throw new Error("La biblioteca recibió información no válida.");
  }

  const usuariosValidos = usuarios.every(
    (usuario) =>
      typeof usuario.id === "string" &&
      typeof usuario.nombre === "string" &&
      typeof usuario.correo === "string",
  );

  const prestamosValidos = prestamos.every(
    (prestamo) =>
      typeof prestamo.id === "string" &&
      typeof prestamo.usuarioId === "string" &&
      typeof prestamo.libroId === "string" &&
      typeof prestamo.fechaPrestamo === "string" &&
      typeof prestamo.fechaDevolucionPrevista === "string" &&
      (prestamo.fechaDevolucionReal === null ||
        typeof prestamo.fechaDevolucionReal === "string"),
  );

  if (!usuariosValidos || !prestamosValidos) {
    throw new Error(
      "Los registros de la biblioteca contienen datos incorrectos.",
    );
  }

  return { usuarios, prestamos };
}
