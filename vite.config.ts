import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, mergeConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

/**
 * Standard TanStack Start + Vite setup (replaces @lovable.dev/vite-tanstack-config,
 * which can fail with ERR_REQUIRE_ESM when loading lovable-tagger).
 */
export default defineConfig(({ command, mode }) => {
  const envDefine: Record<string, string> = {};
  if (mode !== "test") {
    const loaded = loadEnv(mode, process.cwd(), "VITE_");
    for (const [key, value] of Object.entries(loaded)) {
      envDefine[`import.meta.env.${key}`] = JSON.stringify(value);
    }
  }

  let config = {
    define: envDefine,
    resolve: {
      alias: {
        "@": `${process.cwd()}/src`,
      },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [
      tailwindcss(),
      tsconfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        importProtection: {
          behavior: "error",
          client: {
            files: ["**/server/**"],
            specifiers: ["server-only"],
          },
        },
      }),
      react(),
      ...(command === "build"
        ? [
            cloudflare({
              viteEnvironment: { name: "ssr" },
            }),
          ]
        : []),
    ],
  };

  config = mergeConfig(config, {
    server: {
      watch: {
        awaitWriteFinish: {
          stabilityThreshold: 1000,
          pollInterval: 100,
        },
      },
    },
  });

  return config;
});
