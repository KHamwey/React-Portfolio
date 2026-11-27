import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Keep Amplify Console REACT_APP_* vars working without a rename.
export default defineConfig({
  plugins: [react()],
  envPrefix: ["VITE_", "REACT_APP_"],
  build: {
    outDir: "build",
    sourcemap: false,
  },
  server: {
    port: 3000,
    open: false,
  },
});
