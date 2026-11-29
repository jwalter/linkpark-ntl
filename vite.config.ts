import { defineConfig, type Plugin } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";

// Serves the Netlify function at /api/garages during `npm run dev`
function garagesApi(): Plugin {
  return {
    name: "garages-api",
    configureServer(server) {
      server.middlewares.use("/api/garages", async (_req, res) => {
        const { default: handler } = await server.ssrLoadModule("/netlify/functions/garages.ts");
        const response: Response = await handler();
        res.statusCode = response.status;
        response.headers.forEach((value, key) => res.setHeader(key, value));
        res.end(await response.text());
      });
    },
  };
}

export default defineConfig({
  plugins: [svelte(), tailwindcss(), garagesApi()],
});
