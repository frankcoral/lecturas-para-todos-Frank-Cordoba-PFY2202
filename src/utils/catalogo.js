export function construirCatalogo(libros, usuarios, prestamos) {
  const usuariosPorId = new Map(
    usuarios.map((usuario) => [usuario.id, usuario]),
  );

  const prestamosActivos = prestamos.filter(
    (prestamo) => prestamo.fechaDevolucionReal === null,
  );

  return libros.map((libro) => {
    const prestamosDelLibro = prestamosActivos.filter(
      (prestamo) => prestamo.libroId === libro.id,
    );

    const usuariosConPrestamo = prestamosDelLibro.map((prestamo) => ({
      id: prestamo.usuarioId,
      nombre:
        usuariosPorId.get(prestamo.usuarioId)?.nombre ??
        "Usuario no disponible",
      fechaPrestamo: prestamo.fechaPrestamo,
      fechaDevolucionPrevista: prestamo.fechaDevolucionPrevista,
    }));

    return {
      ...libro,
      copiasPrestadas: prestamosDelLibro.length,
      copiasDisponibles: libro.copiasTotales - prestamosDelLibro.length,
      usuariosConPrestamo,
    };
  });
}
