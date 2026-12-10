import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Client-only chunk split: react/react-dom/scheduler get their own
// hashed file, so editing site content does not bust the framework
// code in returning visitors' caches. First load is unchanged (the
// entry modulepreloads the vendor chunk). The SSR build stays
// single-file for scripts/prerender.mjs.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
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
