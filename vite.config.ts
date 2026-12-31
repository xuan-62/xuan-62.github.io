import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig, loadEnv, type UserConfig } from "vite";
import { artworkOrigin } from "./src/data/artworkPath.ts";
import { buildImages, devImage } from "./scripts/thumbnails.ts";

export default defineConfig(async ({ command, mode, isSsrBuild }): Promise<UserConfig> => {
  const assets = new Map<string, Buffer>();
  const origin = artworkOrigin(loadEnv(mode, process.cwd()).VITE_ARTWORK_ORIGIN);
  return {
    define: {
      __ART_IMAGES__: command === "build" ? await buildImages(origin, !!isSsrBuild, assets) : [],
    },
    plugins: [react(), {
      name: "artwork-images",
      configureServer(server) {
        server.middlewares.use("/__art", (req, res, next) => {
          devImage(origin, req.url ?? "").then(data => {
            if (!data) return next();
            res.setHeader("Content-Type", "image/webp");
            res.end(data);
          }).catch(next);
        });
      },
      buildStart() {
        for (const [fileName, source] of assets) this.emitFile({ type: "asset", fileName, source });
      },
    }],
    appType: "mpa",
    build: isSsrBuild ? { copyPublicDir: false } : {
      rolldownOptions: {
        input: ["index.html", "timeline/index.html", "art/index.html"]
          .map(path => resolve(import.meta.dirname, path)),
      },
    },
  };
});
