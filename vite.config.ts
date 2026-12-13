import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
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

// Client-only chunk split: react/react-dom/scheduler get their own
// hashed file, so editing site content does not bust the framework
// code in returning visitors' caches. First load is unchanged (the
// entry modulepreloads the vendor chunk). The SSR build stays
// single-file for scripts/prerender.mjs.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] }), preloadHeroFont()],
  build:
    isSsrBuild === true
      ? {}
      : {
          rolldownOptions: {
            output: {
              codeSplitting: {
                groups: [
                  {
                    name: "react-vendor",
                    test: /node_modules[\\/](react(-dom)?|scheduler)[\\/]/,
                    priority: 20,
                  },
                ],
              },
            },
          },
        },
}));
