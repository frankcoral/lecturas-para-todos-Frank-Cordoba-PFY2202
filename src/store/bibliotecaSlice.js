import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { obtenerLibros } from "../services/librosService.js";
import { obtenerBiblioteca } from "../services/bibliotecaService.js";

export const cargarBiblioteca = createAsyncThunk(
  "biblioteca/cargar",
  async (_, { rejectWithValue }) => {
    try {
      const [libros, informacion] = await Promise.all([
        obtenerLibros(),
        obtenerBiblioteca(),
      ]);

      return {
        libros,
        usuarios: informacion.usuarios,
        prestamos: informacion.prestamos,
      };
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "No fue posible cargar la información de la biblioteca.",
      );
    }
  },
  {
    condition: (_, { getState }) => {
      return getState().biblioteca?.estado !== "cargando";
    },
  },
);

const estadoInicial = {
  libros: [],
  usuarios: [],
  prestamos: [],
  estado: "inactivo",
  error: null,
};

const bibliotecaSlice = createSlice({
  name: "biblioteca",
  initialState: estadoInicial,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(cargarBiblioteca.pending, (state) => {
        state.estado = "cargando";
        state.error = null;
      })
      .addCase(cargarBiblioteca.fulfilled, (state, action) => {
        state.estado = "exito";
        state.libros = action.payload.libros;
        state.usuarios = action.payload.usuarios;
        state.prestamos = action.payload.prestamos;
        state.error = null;
      })
      .addCase(cargarBiblioteca.rejected, (state, action) => {
        state.estado = "error";
        state.error =
          action.payload ||
          "No fue posible cargar la información de la biblioteca.";
      });
  },
});

export default bibliotecaSlice.reducer;
