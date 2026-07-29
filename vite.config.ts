import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// 🔒 ATENÇÃO OPENCODE: NUNCA mude este `base`.
// Repo oficial: site-prompty.git
// URL final: https://renan2pacheco-source.github.io/site-prompty/
// Se você mudar isso, os assets quebram no GitHub Pages.
// Quem decide a URL é o dono do projeto, não o agente.
export default defineConfig({
  plugins: [react()],
  base: "/site-prompty/",
});
