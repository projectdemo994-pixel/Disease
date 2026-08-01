import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import { componentTagger } from "lovable-tagger";

const srcDir = fileURLToPath(new URL("./src", import.meta.url));

// Vercel ↔ Supabase integration injects SUPABASE_* / NEXT_PUBLIC_* names.
// Vite only exposes VITE_* to the browser unless we map them here.
function resolveSupabaseEnv(env: Record<string, string>) {
  const url =
    env.VITE_SUPABASE_URL ||
    env.NEXT_PUBLIC_SUPABASE_URL ||
    env.SUPABASE_URL ||
    "";
  const key =
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    env.VITE_SUPABASE_ANON_KEY ||
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    env.SUPABASE_PUBLISHABLE_KEY ||
    env.SUPABASE_ANON_KEY ||
    "";
  return { url, key };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // Prefer process.env on Vercel builds (integration vars), then .env files
  const merged = { ...env, ...process.env } as Record<string, string>;
  const { url, key } = resolveSupabaseEnv(merged);

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": srcDir,
      },
      dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
    },
    define: {
      "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(url),
      "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(key),
    },
    build: {
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes("node_modules")) return;
            if (id.includes("three") || id.includes("@react-three")) return "three";
            if (id.includes("framer-motion")) return "motion";
            if (id.includes("recharts")) return "recharts";
            if (id.includes("@supabase")) return "supabase";
            if (id.includes("@tanstack/react-query")) return "tanstack-query";
            if (id.includes("@radix-ui") || id.includes("@floating-ui")) return "radix";
            if (id.includes("lucide-react")) return "icons";
            if (id.includes("react-dom") || id.includes("react-router")) return "react-vendor";
          },
        },
      },
    },
  };
});
