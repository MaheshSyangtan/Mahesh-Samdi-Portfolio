import { renderToStaticMarkup } from "react-dom/server";
import App from "./App.tsx";
import { contact, education, projects, site, skillGroups } from "./content.ts";

export const metadata = {
  title: site.title,
  name: site.name,
  description: site.description,
  siteUrl: site.siteUrl,
  ogImage: site.ogImage,
  language: site.language,
  // Open Graph locale for the site's language (content.ts `language`).
  locale: site.language === "en" ? "en_US" : site.language,
};

const siteUrl = site.siteUrl.replace(/\/$/, "");
const personId = `${siteUrl}/#person`;

// Schema.org graph for search/answer engines. Every fact below mirrors
// visible page content sourced from src/content.ts — keep it that way.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: `${siteUrl}/`,
      name: site.title,
      description: site.description,
      inLanguage: site.language,
      mainEntity: { "@id": personId },
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      description: site.description,
      url: `${siteUrl}/`,
      image: site.portrait.startsWith("http") ? site.portrait : `${siteUrl}${site.portrait}`,
      email: `mailto:${contact.email}`,
      // Subjects named in site.description; skills from skillGroups.
      knowsAbout: [
        "Penetration testing",
        "Application security",
        "Cloud security",
        "GRC",
        ...skillGroups.flatMap((group) => group.items),
      ],
      // Current institution (education[0], period "Nov 2025 – Present").
      affiliation: { "@type": "Organization", name: education[0]?.organisation },
      // Completed education (education[1], 2022 – 2024).
      alumniOf: education[1]
        ? { "@type": "Organization", name: education[1].organisation }
        : undefined,
      // From education[0].location in content.ts ("Kathmandu, Nepal").
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
      sameAs: contact.links.map((link) => link.href),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: site.name,
      description: site.description,
      inLanguage: site.language,
      publisher: { "@id": personId },
    },
    {
      "@type": "ItemList",
      name: "Projects",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.name,
        description: project.result,
        ...(project.links[0] ? { url: project.links[0].href } : {}),
      })),
    },
  ],
};

export function render(): string {
  return renderToStaticMarkup(<App />);
}
