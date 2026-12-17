import { configureStore } from "@reduxjs/toolkit";
import filtrosReducer, { seleccionarGenero } from "../store/filtrosSlice.js";

describe("Gestión de filtros con Redux", () => {
  function crearStore() {
    return configureStore({
      reducer: {
        filtros: filtrosReducer,
      },
    });
  }

  test("inicia con todos los géneros seleccionados", () => {
    const store = crearStore();

    expect(store.getState().filtros.generoSeleccionado).toBe("Todos");
  });

  test("permite seleccionar el género Misterio", () => {
    const store = crearStore();

    store.dispatch(seleccionarGenero("Misterio"));

    expect(store.getState().filtros.generoSeleccionado).toBe("Misterio");
  });

  test("permite cambiar entre distintos géneros", () => {
    const store = crearStore();

    store.dispatch(seleccionarGenero("Novela"));
    store.dispatch(seleccionarGenero("Ciencia ficción"));

    expect(store.getState().filtros.generoSeleccionado).toBe("Ciencia ficción");
  });

  test("permite restablecer el filtro a todos los géneros", () => {
    const store = crearStore();

    store.dispatch(seleccionarGenero("Misterio"));
    store.dispatch(seleccionarGenero("Todos"));

    expect(store.getState().filtros.generoSeleccionado).toBe("Todos");
  });

  test("mantiene la selección hasta recibir otra acción", () => {
    const store = crearStore();

    store.dispatch(seleccionarGenero("Novela"));

    expect(store.getState().filtros.generoSeleccionado).toBe("Novela");
    expect(store.getState().filtros.generoSeleccionado).toBe("Novela");
  });
});
