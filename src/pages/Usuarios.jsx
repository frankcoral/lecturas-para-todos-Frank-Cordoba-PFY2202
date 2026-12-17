import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { cargarBiblioteca } from "../store/bibliotecaSlice.js";

function Usuarios() {
  const dispatch = useDispatch();

  const { libros, usuarios, prestamos, estado, error } = useSelector(
    (state) => state.biblioteca,
  );

  useEffect(() => {
    if (estado === "inactivo") {
      dispatch(cargarBiblioteca());
    }
  }, [dispatch, estado]);

  const librosPorId = useMemo(
    () => new Map(libros.map((libro) => [libro.id, libro])),
    [libros],
  );

  const prestamosPorUsuario = useMemo(() => {
    const agrupados = new Map();

    for (const prestamo of prestamos) {
      const registros = agrupados.get(prestamo.usuarioId) ?? [];
      registros.push(prestamo);
      agrupados.set(prestamo.usuarioId, registros);
    }

    return agrupados;
  }, [prestamos]);

  const totalActivos = prestamos.filter(
    (prestamo) => prestamo.fechaDevolucionReal === null,
  ).length;

  const totalDevueltos = prestamos.length - totalActivos;

  return (
    <main className="min-h-screen bg-[#F7F5EF] text-[#173640]">
      <section className="relative overflow-hidden bg-[#12313B]">
        <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-[#D8AA6C]/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 py-14 sm:py-20">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D8AA6C]">
                Nuestra comunidad lectora
              </p>

              <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Usuarios y préstamos
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-[#C8D6D7]">
                Consulta los usuarios registrados y el historial de libros
                solicitados en préstamo.
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#D8AA6C]/25 bg-white/5 px-6 py-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D8AA6C]/15 text-[#E6C38F]">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3 20v-2a6 6 0 0 1 12 0v2" />
                  <path d="M17 5a3 3 0 0 1 0 6" />
                  <path d="M18 15a5 5 0 0 1 3 5" />
                </svg>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-[#B8CBC9]">
                  Biblioteca digital
                </p>

                <p className="mt-1 font-serif text-xl font-bold text-[#E6C38F]">
                  Una comunidad de lectores
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        {estado === "exito" && (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  etiqueta: "Usuarios registrados",
                  valor: usuarios.length,
                  detalle: "Lectores de la biblioteca",
                },
                {
                  etiqueta: "Préstamos vigentes",
                  valor: totalActivos,
                  detalle: "Libros actualmente prestados",
                },
                {
                  etiqueta: "Devoluciones realizadas",
                  valor: totalDevueltos,
                  detalle: "Libros devueltos",
                },
              ].map((indicador) => (
                <div
                  key={indicador.etiqueta}
                  className="rounded-2xl border border-[#E4E3DA] bg-white p-6 shadow-[0_12px_35px_rgba(19,49,59,0.05)]"
                >
                  <p className="text-sm font-semibold text-[#657B7E]">
                    {indicador.etiqueta}
                  </p>

                  <p className="mt-3 font-serif text-4xl font-bold text-[#173640]">
                    {indicador.valor}
                  </p>

                  <p className="mt-3 border-t border-[#E8E9E3] pt-3 text-xs text-[#84918F]">
                    {indicador.detalle}
                  </p>
                </div>
              ))}
            </div>

            <div className="mb-8 mt-14">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B48753]">
                Registro bibliotecario
              </p>

              <h2 className="mt-3 font-serif text-3xl font-bold text-[#173640]">
                Nuestra comunidad
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#687D80]">
                Consulta los préstamos registrados y el estado de devolución de
                cada libro.
              </p>
            </div>
          </>
        )}

        {(estado === "inactivo" || estado === "cargando") && (
          <p
            role="status"
            className="rounded-2xl border border-[#E4E3DA] bg-white p-8 text-[#61777B]"
          >
            Cargando usuarios y préstamos...
          </p>
        )}

        {estado === "error" && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-8"
          >
            <p className="font-medium text-red-800">{error}</p>

            <button
              type="button"
              onClick={() => dispatch(cargarBiblioteca())}
              className="mt-5 rounded-xl bg-red-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
            >
              Reintentar
            </button>
          </div>
        )}

        {estado === "exito" && (
          <div className="grid items-start gap-7 lg:grid-cols-2">
            {usuarios.map((usuario, indice) => {
              const historial = prestamosPorUsuario.get(usuario.id) ?? [];

              const iniciales = usuario.nombre
                .split(" ")
                .slice(0, 2)
                .map((parte) => parte.charAt(0))
                .join("")
                .toUpperCase();

              return (
                <article
                  key={usuario.id}
                  className="overflow-hidden rounded-2xl border border-[#E3E5DD] bg-white shadow-[0_12px_35px_rgba(19,49,59,0.06)]"
                >
                  <div
                    className={`border-b border-[#E8E9E3] p-6 sm:p-7 ${
                      indice % 2 === 0 ? "bg-[#EDF3EF]" : "bg-[#F5F0E7]"
                    }`}
                  >
                    <div className="flex flex-wrap items-start gap-4">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#173D45] font-serif text-xl font-bold text-[#E6C38F] shadow-sm">
                        {iniciales}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#B48753]">
                          Lector registrado
                        </p>

                        <h2 className="font-serif text-2xl font-bold text-[#173640]">
                          {usuario.nombre}
                        </h2>

                        <p className="mt-2 break-all text-sm text-[#657B7E]">
                          {usuario.correo}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E9E3] pb-5">
                      <h3 className="font-serif text-lg font-bold text-[#173640]">
                        Historial de préstamos ({historial.length})
                      </h3>

                      <span className="rounded-full bg-[#F1F4EE] px-3 py-1.5 text-xs font-semibold text-[#477267]">
                        Registro de lectura
                      </span>
                    </div>

                    {historial.length === 0 ? (
                      <p className="mt-5 rounded-xl bg-[#F5F6F2] p-5 text-sm text-[#70817E]">
                        Este usuario no registra préstamos.
                      </p>
                    ) : (
                      <ul className="mt-5 space-y-4">
                        {historial.map((prestamo) => {
                          const libro = librosPorId.get(prestamo.libroId);

                          const devuelto =
                            prestamo.fechaDevolucionReal !== null;

                          return (
                            <li
                              key={prestamo.id}
                              className="rounded-xl border border-[#E7E9E2] bg-[#FAFAF7] p-5"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-3">
                                <div className="min-w-0 flex-1">
                                  <h4 className="font-serif text-lg font-bold leading-snug text-[#173640]">
                                    {libro?.titulo ?? "Libro no disponible"}
                                  </h4>
                                </div>

                                <span
                                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                                    devuelto
                                      ? "bg-[#E5EBE6] text-[#416A59]"
                                      : "bg-[#E4E8F4] text-[#45577C]"
                                  }`}
                                >
                                  {devuelto ? "Devuelto" : "Activo"}
                                </span>
                              </div>

                              {libro && (
                                <div className="mt-3 space-y-1">
                                  <p className="text-sm text-[#657B7E]">
                                    Autor: {libro.autor}
                                  </p>

                                  <p className="text-xs text-[#82918F]">
                                    ISBN: {libro.isbn}
                                  </p>
                                </div>
                              )}

                              <div className="mt-5 space-y-2 border-t border-[#E4E7E0] pt-4">
                                <p className="text-sm text-[#657B7E]">
                                  Fecha de préstamo: {prestamo.fechaPrestamo}
                                </p>

                                <p className="text-sm text-[#657B7E]">
                                  Devolución prevista:{" "}
                                  {prestamo.fechaDevolucionPrevista}
                                </p>

                                {devuelto && (
                                  <p className="text-sm font-semibold text-[#416A59]">
                                    Devolución realizada:{" "}
                                    {prestamo.fechaDevolucionReal}
                                  </p>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default Usuarios;
