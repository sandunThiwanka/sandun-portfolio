import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { portfolioSeo } from "./seo.js";
import adminHandler from "./api/admin.js";

function localAdminApi() {
  const install = (server) => {
    server.middlewares.use((req, res, next) => {
      if (req.url?.split("?")[0] !== "/api/admin") return next();
      adminHandler(req, res).catch(() => {
        if (!res.headersSent) res.statusCode = 500;
        res.end();
      });
    });
  };
  return { name: "local-admin-api", configureServer: install, configurePreviewServer: install };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  for (const key of ["ADMIN_PASSWORD", "ADMIN_SESSION_SECRET"]) {
    if (!process.env[key] && env[key]) process.env[key] = env[key];
  }
  return { plugins: [portfolioSeo(), react(), localAdminApi()] };
});
