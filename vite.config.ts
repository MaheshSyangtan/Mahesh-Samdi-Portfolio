import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// Glisse embeds its whole stylesheet as a JS string so it can inject a
// <style> tag at runtime. This app imports glisse/styles.css as a linked
// sheet instead (see src/main.tsx), and index.html carries the empty
// <style id="glisse-styles"> marker that makes Glisse's injector a no-op.
// The embedded copy is dead weight: ~71 KB raw / ~13 KB gzip on every
// first load. Blank it out so only the linked sheet ships. Fails the
// build loudly if a future Glisse changes the shape, instead of
// silently shipping unstyled glass.
function stripGlisseEmbeddedCss(): Plugin {
  return {
    name: "strip-glisse-embedded-css",
    transform(code, id) {
      if (!id.replaceAll("\\", "/").includes("/glisse/dist/index.js")) return null;
      const marker = "var styles_default = ";
      const at = code.indexOf(marker);
      const start = at === -1 ? -1 : code.indexOf('"', at + marker.length);
      if (start === -1) {
        throw new Error(
          "strip-glisse-embedded-css: styles_default string not found in glisse dist. " +
            "Update the plugin for this Glisse version before shipping.",
        );
      }
      let i = start + 1;
      while (i < code.length) {
        if (code[i] === "\\") {
          i += 2;
          continue;
        }
        if (code[i] === '"') break;
        i++;
      }
      if (i >= code.length) {
        throw new Error("strip-glisse-embedded-css: unterminated styles_default string");
      }
      return { code: code.slice(0, start) + '""' + code.slice(i + 1), map: null };
    },
  };
}

// Client-only chunk split: react/react-dom/scheduler and glisse get
// their own hashed files, so editing site content does not bust the
// ~320 KB of framework+library code in returning visitors' caches.
// First load is unchanged (the entry modulepreloads both chunks).
// The SSR build stays single-file for scripts/prerender.mjs.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [stripGlisseEmbeddedCss(), react(), babel({ presets: [reactCompilerPreset()] })],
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
                  { name: "glisse-vendor", test: /node_modules[\\/]glisse[\\/]/, priority: 10 },
                ],
              },
            },
          },
        },
}));
