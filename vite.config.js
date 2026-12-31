import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { portfolioSeo } from "./seo.js";

export default defineConfig({
  plugins: [portfolioSeo(), react()],
});
