import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";

import { OLD_PHONE_TARGETS, oldPhoneCss } from "./old-phones";

export default defineConfig(({ command }) => ({
  base: "/corporate-training-lp/",
  css: { transformer: "lightningcss" },
  build: { target: OLD_PHONE_TARGETS, cssTarget: OLD_PHONE_TARGETS },
  resolve: {
    alias: { "@": `${process.cwd()}/src` },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // Use src/server.ts (SSR error wrapper) as the server entry.
      server: { entry: "server" },
      router: { basepath: "/" },
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
    }),
    ...(command === "build"
      ? [
          nitro({
            baseURL: "/corporate-training-lp/",
            // Built files in /assets have a content hash in their name, so browsers can keep
            // them for a year; a new build gets new names. (Vercel served them with max-age=0.)
            routeRules: {
              "/corporate-training-lp/assets/**": {
                headers: { "cache-control": "public, max-age=31536000, immutable" },
              },
            },
          }),
        ]
      : []),
    viteReact(),
    oldPhoneCss(),
  ],
}));
