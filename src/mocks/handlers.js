import { http, HttpResponse } from "msw/http";
import { graphql } from "msw/graphql";
import { libros } from "./data/libros.js";
import { usuarios } from "./data/usuarios.js";
import { prestamos } from "./data/prestamos.js";

const apiGraphql = graphql.link("*/graphql");

export const handlers = [
  http.get("*/api/libros", () => {
    return HttpResponse.json({ libros });
  }),

  apiGraphql.query("ConsultarBiblioteca", () => {
    return HttpResponse.json({
      data: {
        usuarios,
        prestamos,
      },
    });
  }),
];
