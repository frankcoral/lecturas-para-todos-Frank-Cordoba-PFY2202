import { Link, NavLink, Route, Routes } from "react-router-dom";
import Inicio from "./pages/Inicio.jsx";
import Catalogo from "./pages/Catalogo.jsx";
import Usuarios from "./pages/Usuarios.jsx";

function App() {
  const estiloEnlace = ({ isActive }) =>
    `rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
      isActive
        ? "bg-[#D8AA6C] text-[#17313A] shadow-sm"
        : "text-[#D3E0DF] hover:bg-white/10 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-[#F7F5EF]">
      <header className="relative z-40 border-b border-white/10 bg-[#12313B]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6 py-5">
          <Link
            to="/"
            aria-label="Ir al inicio"
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D8AA6C]/40 bg-[#D8AA6C]/15">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#E5C498"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 7.5c-2.5-2-5-2.5-9-2v13c4-.5 6.5 0 9 2 2.5-2 5-2.5 9-2v-13c-4-.5-6.5 0-9 2Z" />
                <path d="M12 7.5v13" />
                <path d="M6 9c1.5 0 2.5.3 3.5.8" />
                <path d="M18 9c-1.5 0-2.5.3-3.5.8" />
              </svg>
            </div>

            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold leading-tight text-white">
                Lecturas{" "}
                <span className="italic text-[#E3BD86]">para Todos</span>
              </span>

              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A5BDBD]">
                Biblioteca digital
              </span>
            </div>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="flex w-full flex-wrap items-center gap-2 border-t border-white/10 pt-4 sm:w-auto sm:border-0 sm:pt-0"
          >
            <NavLink to="/" end className={estiloEnlace}>
              Inicio
            </NavLink>

            <NavLink to="/catalogo" className={estiloEnlace}>
              Catálogo de libros
            </NavLink>

            <NavLink to="/usuarios" className={estiloEnlace}>
              Usuarios y préstamos
            </NavLink>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/usuarios" element={<Usuarios />} />

        <Route
          path="*"
          element={
            <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#F7F5EF] px-6 py-20 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E6DDCD] bg-white text-4xl text-[#BA905A] shadow-sm">
                ?
              </div>

              <h1 className="mt-7 font-serif text-7xl font-bold text-[#173640]">
                404
              </h1>

              <h2 className="mt-5 font-serif text-3xl font-bold text-[#173640]">
                Página no encontrada
              </h2>

              <p className="mt-4 max-w-md text-base leading-7 text-[#65767C]">
                Parece que esta página no forma parte de nuestra colección.
                Puedes regresar al inicio y seguir explorando la biblioteca.
              </p>

              <Link
                to="/"
                className="mt-8 rounded-xl bg-[#173D45] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#285861]"
              >
                Volver al inicio
              </Link>
            </main>
          }
        />
      </Routes>

      <footer className="border-t border-white/10 bg-[#102B34]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-lg font-bold text-[#F1E5D0]">
              Lecturas para Todos
            </p>

            <p className="mt-1 text-xs text-[#A9C0BE]">
              Un espacio para descubrir nuevas historias.
            </p>
          </div>

          <p className="text-xs text-[#A9C0BE]">
            Biblioteca digital · Consulta de libros y préstamos
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
