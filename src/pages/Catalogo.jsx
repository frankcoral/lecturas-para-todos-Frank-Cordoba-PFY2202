import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { cargarBiblioteca } from "../store/bibliotecaSlice.js";
import { seleccionarGenero } from "../store/filtrosSlice.js";
import { construirCatalogo } from "../utils/catalogo.js";

const estilosGenero = {
  Novela: {
    fondo: "from-[#804D49] via-[#B8755C] to-[#D9AD84]",
    detalle: "bg-[#F3D1AA]",
  },
  "Ciencia ficción": {
    fondo: "from-[#174452] via-[#236E79] to-[#75A6A3]",
    detalle: "bg-[#C1DFD5]",
  },
  Misterio: {
    fondo: "from-[#282C49] via-[#514F78] to-[#9786AA]",
    detalle: "bg-[#D8CBDB]",
  },
};

function Catalogo() {
  const dispatch = useDispatch();

  const { libros, usuarios, prestamos, estado, error } = useSelector(
    (state) => state.biblioteca,
  );

  const generoSeleccionado = useSelector(
    (state) => state.filtros.generoSeleccionado,
  );

  useEffect(() => {
    if (estado === "inactivo") {
      dispatch(cargarBiblioteca());
    }
  }, [dispatch, estado]);

  const catalogo = useMemo(
    () => construirCatalogo(libros, usuarios, prestamos),
    [libros, usuarios, prestamos],
  );

  const generos = useMemo(
    () =>
      [...new Set(libros.map((libro) => libro.genero))].sort((a, b) =>
        a.localeCompare(b, "es"),
      ),
    [libros],
  );

  const librosVisibles = useMemo(() => {
    const cantidadesPorGenero = new Map();

    return catalogo.filter((libro) => {
      if (
        generoSeleccionado !== "Todos" &&
        libro.genero !== generoSeleccionado
      ) {
        return false;
      }

      const cantidad = cantidadesPorGenero.get(libro.genero) ?? 0;

      if (cantidad >= 10) {
        return false;
      }

      cantidadesPorGenero.set(libro.genero, cantidad + 1);
      return true;
    });
  }, [catalogo, generoSeleccionado]);

  return (
    <main className="min-h-screen bg-[#F7F5EF] text-[#173640]">
      <section className="relative overflow-hidden bg-[#12313B]">
        <div className="pointer-events-none absolute -right-20 -top-48 h-96 w-96 rounded-full bg-[#D8AA6C]/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 py-14 sm:py-20">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D8AA6C]">
                Nuestra colección
              </p>

              <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Catálogo de libros
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-[#C8D6D7]">
                Explora los libros de la biblioteca y consulta sus ejemplares
                disponibles y préstamos vigentes.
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
                  <path d="M3 5.5c4-.8 6.5-.2 9 2 2.5-2.2 5-2.8 9-2v13c-4-.8-6.5-.2-9 2-2.5-2.2-5-2.8-9-2v-13Z" />
                  <path d="M12 7.5v13" />
                </svg>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-[#B8CBC9]">
                  Biblioteca digital
                </p>
                <p className="mt-1 font-serif text-xl font-bold text-[#E6C38F]">
                  Historias para descubrir
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        {estado === "exito" && (
          <div className="rounded-2xl border border-[#E4E3DA] bg-white p-6 shadow-[0_12px_40px_rgba(19,49,59,0.05)] sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="w-full sm:max-w-xs">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B48753]">
                  Encuentra tu próxima lectura
                </p>

                <label
                  htmlFor="filtro-genero"
                  className="block text-sm font-semibold text-[#173640]"
                >
                  Filtrar por género literario
                </label>

                <select
                  id="filtro-genero"
                  value={generoSeleccionado}
                  onChange={(evento) =>
                    dispatch(seleccionarGenero(evento.target.value))
                  }
                  className="mt-3 w-full rounded-xl border border-[#D9DDD7] bg-[#F8F8F4] px-4 py-3.5 text-sm font-medium text-[#173640] outline-none transition focus:border-[#B48753] focus:ring-2 focus:ring-[#D8AA6C]/30"
                >
                  <option value="Todos">Todos los géneros</option>
                  {generos.map((genero) => (
                    <option key={genero} value={genero}>
                      {genero}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-[#EFF4F0] px-5 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#528779]" />

                <p
                  role="status"
                  className="text-sm font-semibold text-[#28564F]"
                >
                  {librosVisibles.length} libros mostrados
                </p>
              </div>
            </div>

            <div className="mt-7 border-t border-[#E8E9E3] pt-6">
              <p className="text-sm leading-6 text-[#687D80]">
                Consulta la disponibilidad de cada título y conoce los usuarios
                que mantienen préstamos vigentes.
              </p>
            </div>
          </div>
        )}

        {(estado === "inactivo" || estado === "cargando") && (
          <p
            role="status"
            className="rounded-2xl border border-[#E4E3DA] bg-white p-8 text-[#61777B] shadow-sm"
          >
            Cargando catálogo...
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
          <>
            {librosVisibles.length === 0 && (
              <div className="mt-8 rounded-2xl border border-[#E4E3DA] bg-white p-10 text-center">
                <p className="font-serif text-xl font-bold text-[#173640]">
                  No hay libros para mostrar
                </p>
                <p className="mt-2 text-sm text-[#687D80]">
                  Prueba seleccionando otro género literario.
                </p>
              </div>
            )}

            <div className="mt-9 grid items-stretch gap-7 md:grid-cols-2 xl:grid-cols-3">
              {librosVisibles.map((libro) => {
                const estilo =
                  estilosGenero[libro.genero] ?? estilosGenero.Novela;

                return (
                  <article
                    key={libro.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3E5DD] bg-white shadow-[0_12px_35px_rgba(19,49,59,0.06)] transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div
                      className={`relative h-48 overflow-hidden bg-gradient-to-br ${estilo.fondo}`}
                      aria-hidden="true"
                    >
                      <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full border border-white/25" />
                      <div className="absolute -right-3 -top-4 h-36 w-36 rounded-full border border-white/20" />
                      <div className="absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-black/20 to-transparent" />

                      <div className="absolute left-6 top-6">
                        <span className="rounded-full border border-white/40 bg-black/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                          {libro.genero}
                        </span>
                      </div>

                      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">
                            Colección
                          </p>
                          <p className="mt-1 font-serif text-2xl font-bold text-white">
                            Lecturas
                          </p>
                        </div>

                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-xl ${estilo.detalle} shadow-lg`}
                        >
                          <svg
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#173640"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 7c-2.5-2-5-2.5-9-2v13c4-.5 6.5 0 9 2 2.5-2 5-2.5 9-2V5c-4-.5-6.5 0-9 2Z" />
                            <path d="M12 7v13" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B48753]">
                          {libro.genero}
                        </span>

                        <h2 className="mt-3 font-serif text-2xl font-bold leading-snug text-[#173640]">
                          {libro.titulo}
                        </h2>

                        <p className="mt-3 text-sm font-medium text-[#657B7E]">
                          {libro.autor}
                        </p>

                        <p className="mt-2 text-xs text-[#8A9695]">
                          ISBN: {libro.isbn}
                        </p>
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl bg-[#F4F6F1] p-4">
                        <div className="border-r border-[#DCE2D9] pr-3">
                          <p className="text-xs font-semibold text-[#637874]">
                            Disponibles
                          </p>
                          <p className="mt-2 font-serif text-3xl font-bold text-[#256E5A]">
                            {libro.copiasDisponibles}
                          </p>
                        </div>

                        <div className="pl-1">
                          <p className="text-xs font-semibold text-[#637874]">
                            Prestadas
                          </p>
                          <p className="mt-2 font-serif text-3xl font-bold text-[#173640]">
                            {libro.copiasPrestadas}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-[#E6E8E1] pt-5">
                        <h3 className="text-sm font-bold text-[#173640]">
                          Usuarios con préstamos vigentes
                        </h3>

                        {libro.usuariosConPrestamo.length === 0 ? (
                          <p className="mt-4 rounded-xl bg-[#F5F6F2] p-4 text-sm text-[#70817E]">
                            No existen préstamos vigentes.
                          </p>
                        ) : (
                          <ul className="mt-4 space-y-3">
                            {libro.usuariosConPrestamo.map((usuario) => (
                              <li
                                key={usuario.id}
                                className="rounded-xl border border-[#E8E9E2] bg-[#FAFAF7] p-4 text-sm"
                              >
                                <div className="flex items-start gap-3">
                                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E1EAE4] text-sm font-bold text-[#37695D]">
                                    {usuario.nombre.charAt(0)}
                                  </div>

                                  <div className="min-w-0">
                                    <p className="font-bold text-[#173640]">
                                      {usuario.nombre}
                                    </p>

                                    <p className="mt-2 text-xs leading-5 text-[#62777B]">
                                      Préstamo: {usuario.fechaPrestamo}
                                    </p>

                                    <p className="text-xs leading-5 text-[#62777B]">
                                      Devolución prevista:{" "}
                                      {usuario.fechaDevolucionPrevista}
                                    </p>
                                  </div>
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default Catalogo;
