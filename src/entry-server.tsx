import { renderToStaticMarkup } from "react-dom/server";
import App from "./App.tsx";
import { site } from "./content.ts";

export const metadata = {
  title: site.title,
  description: site.description,
  siteUrl: site.siteUrl,
  ogImage: site.ogImage,
  language: site.language,
};

export function render(): string {
  return renderToStaticMarkup(<App />);
}
