import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { cargarBiblioteca } from "../store/bibliotecaSlice.js";

function Inicio() {
  const dispatch = useDispatch();

  const { libros, usuarios, prestamos, estado, error } = useSelector(
    (state) => state.biblioteca,
  );

  useEffect(() => {
    if (estado === "inactivo") {
      dispatch(cargarBiblioteca());
    }
  }, [dispatch, estado]);

  const prestamosActivos = prestamos.filter(
    (prestamo) => prestamo.fechaDevolucionReal === null,
  );

  const indicadores = [
    {
      etiqueta: "Libros registrados",
      valor: libros.length,
      numero: "01",
      detalle: "Títulos en nuestra colección",
    },
    {
      etiqueta: "Usuarios registrados",
      valor: usuarios.length,
      numero: "02",
      detalle: "Lectores de la biblioteca",
    },
    {
      etiqueta: "Préstamos activos",
      valor: prestamosActivos.length,
      numero: "03",
      detalle: "Ejemplares en circulación",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F7F5EF] text-[#193440]">
      <section className="relative overflow-hidden bg-[#12313B]">
        <div className="pointer-events-none absolute -left-32 -top-44 h-96 w-96 rounded-full bg-[#D8AA6C]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#70A8A4]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8AA6C]/40 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C498]">
              <span className="h-2 w-2 rounded-full bg-[#D8AA6C]" />
              Biblioteca digital
            </div>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.3em] text-[#D8AA6C]">
              Un universo de historias
            </p>

            <h1 className="mt-5 max-w-xl font-serif text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl">
              Lecturas
              <span className="block font-normal italic text-[#E3BD86]">
                para Todos
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#CCD9DB] sm:text-lg">
              Consulta nuestro catálogo de libros, préstamos y disponibilidad.
              Descubre nuevas historias y conoce los ejemplares de nuestra
              colección.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#/catalogo"
                className="inline-flex items-center gap-3 rounded-xl bg-[#D8AA6C] px-6 py-3.5 text-sm font-bold text-[#17313A] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-[#E7BF88]"
              >
                Explorar catálogo
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="#/usuarios"
                className="inline-flex items-center rounded-xl border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
              >
                Consultar préstamos
              </a>
            </div>

            <div className="mt-12 flex items-center gap-4 border-t border-white/15 pt-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8AA6C]/40 text-xl text-[#D8AA6C]">
                ✦
              </div>
              <p className="max-w-xs text-sm leading-6 text-[#BDCED0]">
                Cada libro es una nueva oportunidad para descubrir, imaginar y
                aprender.
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="relative mx-auto w-full max-w-md py-8 lg:py-12"
          >
            <div className="absolute inset-6 rounded-full border border-[#D8AA6C]/15" />
            <div className="absolute inset-14 rounded-full border border-[#D8AA6C]/15" />

            <div className="relative mx-auto flex h-[370px] w-full max-w-[380px] items-end justify-center">
              <div className="absolute bottom-4 h-7 w-[90%] rounded-full bg-black/30 blur-xl" />

              <div className="relative z-10 flex h-[275px] w-[96px] -rotate-12 flex-col justify-between rounded-l-lg rounded-r-sm border-l-[7px] border-[#A45D42] bg-[#D38B65] px-2 py-7 shadow-2xl">
                <span className="whitespace-nowrap text-center font-serif text-[11px] font-bold tracking-normal text-[#4E2C28]">
                  LECTURAS
                </span>
                <div className="mx-auto h-20 w-px bg-[#5C322E]/50" />
                <span className="text-center font-serif text-xs text-[#4E2C28]">
                  Vol. I
                </span>
              </div>

              <div className="relative z-20 -ml-1 flex h-[330px] w-[102px] flex-col items-center justify-between rounded-l-md rounded-r-sm border-l-[8px] border-[#1A5B61] bg-[#27767A] px-3 py-9 shadow-2xl">
                <span className="text-center font-serif text-xs tracking-[0.3em] text-[#EAE5CE]">
                  HISTORIAS
                </span>
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#DEBC88]/70">
                  <span className="font-serif text-5xl text-[#DEBC88]">L</span>
                </div>
                <span className="text-center text-[10px] tracking-[0.2em] text-[#EAE5CE]">
                  EDICIÓN ESPECIAL
                </span>
              </div>

              <div className="relative z-10 -ml-1 flex h-[290px] w-[85px] rotate-9 flex-col items-center justify-between rounded-l-md rounded-r-sm border-l-[7px] border-[#B68B47] bg-[#E5C18A] px-2 py-8 shadow-2xl">
                <span className="font-serif text-xs tracking-[0.2em] text-[#5A442E]">
                  IMAGINA
                </span>
                <div className="h-16 w-px bg-[#765633]/60" />
                <span className="font-serif text-xs text-[#5A442E]">
                  Vol. II
                </span>
              </div>

              <div className="absolute -right-2 top-2 z-30 rounded-2xl border border-[#E6D6BC] bg-[#FAF3E5] px-5 py-4 shadow-xl sm:right-0">
                <span className="block font-serif text-2xl text-[#173640]">
                  100%
                </span>
                <span className="mt-1 block text-xs text-[#667778]">
                  Pasión por leer
                </span>
              </div>

              <div className="absolute -bottom-1 left-0 z-30 rounded-xl border border-white/10 bg-[#204D53] px-5 py-3 text-xs font-medium tracking-wide text-[#F4DBB4] shadow-xl">
                Descubre tu próxima historia
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B2834F]">
              Nuestra biblioteca
            </p>

            <h2 className="mt-3 font-serif text-3xl font-bold text-[#173640] sm:text-4xl">
              La biblioteca en números
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#65767C] sm:text-base">
              Información de la colección y sus préstamos actuales.
            </p>
          </div>

          <span className="rounded-full border border-[#D8DDD6] bg-white px-4 py-2 text-xs font-semibold text-[#54746F]">
            Consulta de información
          </span>
        </div>

        {(estado === "inactivo" || estado === "cargando") && (
          <p
            role="status"
            className="mt-9 rounded-2xl border border-[#E1E5DF] bg-white px-6 py-7 text-[#596F76] shadow-sm"
          >
            Cargando información de la biblioteca...
          </p>
        )}

        {estado === "error" && (
          <div
            role="alert"
            className="mt-9 rounded-2xl border border-red-200 bg-red-50 p-7 shadow-sm"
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
          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {indicadores.map((indicador) => (
              <article
                key={indicador.numero}
                className="group relative overflow-hidden rounded-2xl border border-[#E4E7E0] bg-white p-7 shadow-[0_12px_35px_rgba(21,49,57,0.05)] transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#F4F1E8]" />

                <div className="relative">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold text-[#586E75]">
                        {indicador.etiqueta}
                      </h3>
                      <span className="font-serif text-xl text-[#D1B58C]">
                        {indicador.numero}
                      </span>
                    </div>

                    <p className="mt-5 font-serif text-5xl font-bold text-[#173D45]">
                      {indicador.valor}
                    </p>
                  </div>

                  <div className="mt-6 h-px w-full bg-[#E6E9E3]" />

                  <p className="mt-4 text-sm text-[#84918F]">
                    {indicador.detalle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-[#E7E6DF] bg-[#F0F0E9]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B2834F]">
            Explora nuestra plataforma
          </p>

          <h2 className="mt-3 font-serif text-3xl font-bold text-[#173640]">
            Tu biblioteca, siempre a mano
          </h2>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              {
                numero: "01",
                titulo: "Explora los libros",
                descripcion:
                  "Consulta títulos, autores, ISBN y filtra nuestra colección por género literario.",
              },
              {
                numero: "02",
                titulo: "Revisa la disponibilidad",
                descripcion:
                  "Conoce cuántos ejemplares están disponibles y cuáles se encuentran prestados.",
              },
              {
                numero: "03",
                titulo: "Consulta los préstamos",
                descripcion:
                  "Visualiza usuarios, historiales y fechas previstas o realizadas de devolución.",
              },
            ].map((opcion) => (
              <article
                key={opcion.numero}
                className="rounded-2xl border border-[#E2E5DB] bg-white p-7"
              >
                <span className="font-serif text-3xl font-bold text-[#C69C67]">
                  {opcion.numero}
                </span>
                <h3 className="mt-5 text-lg font-bold text-[#173640]">
                  {opcion.titulo}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#65767C]">
                  {opcion.descripcion}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Inicio;
