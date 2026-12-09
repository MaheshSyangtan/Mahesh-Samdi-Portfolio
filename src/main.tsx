import "glisse/styles.css";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./global.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element");

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}

// Clear the loading overlay from index.html; its CSS animation is the
// failsafe that hides it if this module never runs.
const loader = document.getElementById("loader");
if (loader) {
  loader.classList.add("loader-done");
  window.setTimeout(() => loader.remove(), 400);
}
