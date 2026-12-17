import { createSlice } from "@reduxjs/toolkit";

const estadoInicial = {
  generoSeleccionado: "Todos",
};

const filtrosSlice = createSlice({
  name: "filtros",
  initialState: estadoInicial,
  reducers: {
    seleccionarGenero: (state, action) => {
      state.generoSeleccionado = action.payload;
    },
  },
});

export const { seleccionarGenero } = filtrosSlice.actions;

export default filtrosSlice.reducer;
