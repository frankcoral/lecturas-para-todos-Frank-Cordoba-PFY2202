import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import istanbul from "vite-plugin-istanbul";

const medirCobertura = process.env.COVERAGE === "true";

export default defineConfig(({ command }) => ({
  base:
    command === "build" ? "/lecturas-para-todos-Frank-Cordoba-PFY2202/" : "/",
  plugins: [
    react(),
    tailwindcss(),
    ...(medirCobertura
      ? [
          istanbul({
            include: "src/**/*",
            exclude: [
              "node_modules",
              "src/mocks/**",
              "src/__tests__/**",
              "src/setupTests.js",
            ],
            extension: [".js", ".jsx"],
            requireEnv: false,
          }),
        ]
      : []),
  ],
}));
