import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "icons/icon-192.png",
        "icons/icon-512.png",
        "icons/icon-maskable-512.png",
      ],
      manifest: {
        name: "Fazeu",
        short_name: "Fazeu",
        description:
          "Rotina, autonomia e regulação emocional com reforço positivo.",
        theme_color: "#FAF9F6",
        background_color: "#FAF9F6",
        display: "standalone",
        start_url: "/",
        lang: "pt-BR",
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "/icons/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        // Dados do Supabase nunca são cacheados — sempre busca da rede,
        // pra evitar mostrar pontos/tarefas desatualizados pra criança.
        runtimeCaching: [
          {
            urlPattern: ({ url }: { url: URL }) =>
              url.hostname.endsWith("supabase.co"),
            handler: "NetworkOnly",
          },
          {
            urlPattern: ({ request }: { request: Request }) =>
              ["style", "script", "font", "image"].includes(
                request.destination
              ),
            handler: "CacheFirst",
            options: {
              cacheName: "static-assets",
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
    }),
  ],
});
