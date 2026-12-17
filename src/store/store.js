import { configureStore } from "@reduxjs/toolkit";
import filtrosReducer from "./filtrosSlice.js";
import bibliotecaReducer from "./bibliotecaSlice.js";

export const store = configureStore({
  reducer: {
    filtros: filtrosReducer,
    biblioteca: bibliotecaReducer,
  },
});
