import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// The hero font URL is content-hashed, so the preload cannot be written by
// hand. This runs after Vite has named the assets and adds the hint to the
// emitted HTML: the font starts with the document instead of after the CSS.
function preloadHeroFont(): Plugin {
  return {
    name: "preload-hero-font",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const html = bundle["index.html"];
      const font = Object.values(bundle).find(
        (item) =>
          item.type === "asset" &&
          item.fileName.includes("caveat-600-quotes") &&
          item.fileName.endsWith(".woff2"),
      );
      if (!font || html?.type !== "asset") return;
      html.source = String(html.source).replace(
        "</head>",
        `    <link rel="preload" as="font" type="font/woff2" crossorigin href="/${font.fileName}" />\n  </head>`,
      );
    },
  };
}

function devSsrPrerender(): Plugin {
  return {
    name: "dev-ssr-prerender",
    apply: "serve",
    transformIndexHtml: {
      order: "pre",
      async handler(html, ctx) {
        if (!ctx.server) return html;
        const { render } = (await ctx.server.ssrLoadModule("/src/entry-server.tsx")) as {
          render: () => string;
        };
        return html.replace("<!--ssr-outlet-->", render());
      },
    },
    handleHotUpdate({ file, server }) {
      if (file.endsWith(".tsx") || file.endsWith("content.ts")) {
        server.ws.send({ type: "full-reload" });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadHeroFont(), devSsrPrerender()],
});
