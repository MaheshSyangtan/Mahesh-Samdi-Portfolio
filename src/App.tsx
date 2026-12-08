import { SegmentedControl, Toolbar, ToolbarTitle } from "glisse";
import { useSyncExternalStore } from "react";
import styles from "./App.module.css";
import {
  bio,
  certifications,
  contact,
  education,
  focusAreas,
  heroIntro,
  projects,
  site,
  skillGroups,
} from "./content.ts";

type ThemePreference = "system" | "light" | "dark";

const themeItems = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

function paintTheme(preference: ThemePreference) {
  const root = document.documentElement;
  if (preference === "system") {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = preference;
  }
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) meta.content = preference === "system" ? "light dark" : preference;
}

function applyTheme(preference: ThemePreference) {
  try {
    if (preference === "system") {
      localStorage.removeItem("color-scheme");
    } else {
      localStorage.setItem("color-scheme", preference);
    }
  } catch {
    // Storage can be unavailable (private mode, blocked cookies). The theme
    // still applies for this page view via paintTheme below.
  }
  paintTheme(preference);
}

function storedTheme(): ThemePreference {
  try {
    const stored = localStorage.getItem("color-scheme");
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    const attr = document.documentElement.dataset.theme;
    return attr === "light" || attr === "dark" ? attr : "system";
  }
}

function subscribeToTheme(onStoreChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== "color-scheme") return;
    paintTheme(event.newValue === "light" || event.newValue === "dark" ? event.newValue : "system");
    onStoreChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener("color-scheme-change", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("color-scheme-change", onStoreChange);
  };
}

function getThemePreference(): ThemePreference {
  return storedTheme();
}

function useTheme(): [ThemePreference, (next: ThemePreference) => void] {
  const preference = useSyncExternalStore(
    subscribeToTheme,
    getThemePreference,
    () => "system" as ThemePreference,
  );

  const change = (next: ThemePreference) => {
    applyTheme(next);
    window.dispatchEvent(new Event("color-scheme-change"));
  };

  return [preference, change];
}

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function Header({
  theme,
  onThemeChange,
}: {
  theme: ThemePreference;
  onThemeChange: (next: ThemePreference) => void;
}) {
  return (
    <header className={styles.headerWrap}>
      <nav aria-label="Primary">
        <Toolbar
          className={styles.toolbar}
          aria-label="Primary"
          items={[
            <ToolbarTitle key="title" title={site.name} subtitle={site.role} />,
            "spacer",
            navItems,
            <SegmentedControl
              key="theme"
              aria-label="Theme"
              size="sm"
              items={themeItems}
              value={theme}
              onValueChange={(value) => {
                if (value === "system" || value === "light" || value === "dark")
                  onThemeChange(value);
              }}
            />,
          ]}
        />
      </nav>
    </header>
  );
}

function TodoNote({ children }: { children: string }) {
  return <p className={styles.todo}>{children}</p>;
}

export default function App() {
  const [theme, setTheme] = useTheme();

  return (
    <>
      <a className={styles.skipLink} href="#content">
        Skip to main content
      </a>
      <Header theme={theme} onThemeChange={setTheme} />
      <main id="content" tabIndex={-1} className={styles.main}>
        <div className={styles.shell}>
          <section className={styles.hero} data-glisse-backdrop="" aria-labelledby="hero-heading">
            <h1 id="hero-heading" className={styles.heroName}>
              {site.name}
            </h1>
            <p className={styles.heroRole}>{site.role}</p>
            <p className={styles.availability}>{site.availability}</p>
            <p className={styles.heroIntro}>{heroIntro}</p>
            <p className={styles.heroCta}>
              <a href="#projects">View projects</a>
            </p>
          </section>

          <section id="projects" className={styles.section} aria-labelledby="projects-heading">
            <h2 id="projects-heading" className={styles.sectionTitle}>
              Projects
            </h2>
            {projects.length === 0 ? (
              <TodoNote>TODO: add projects in src/content.ts.</TodoNote>
            ) : (
              <ol className={styles.projectList}>
                {projects.map((project) => (
                  <li key={project.name} className={styles.project}>
                    <article>
                      <h3 className={styles.projectName}>{project.name}</h3>
                      {project.image ? (
                        <img
                          className={styles.projectImage}
                          src={project.image.src}
                          srcSet={project.image.srcSet}
                          sizes={project.image.sizes}
                          width={project.image.width}
                          height={project.image.height}
                          alt={project.image.alt}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : null}
                      <dl className={styles.projectMeta}>
                        <div>
                          <dt>Problem</dt>
                          <dd>{project.problem}</dd>
                        </div>
                        <div>
                          <dt>My role</dt>
                          <dd>{project.role}</dd>
                        </div>
                        <div>
                          <dt>Result</dt>
                          <dd>{project.result}</dd>
                        </div>
                      </dl>
                      <p className={styles.stackLabel}>Stack</p>
                      <ul className={styles.stackList}>
                        {project.stack.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      {project.links.length > 0 ? (
                        <ul className={styles.linkList}>
                          {project.links.map((link) => (
                            <li key={link.label}>
                              <a href={link.href}>{link.label}</a>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section id="about" className={styles.section} aria-labelledby="about-heading">
            <h2 id="about-heading" className={styles.sectionTitle}>
              About
            </h2>
            {bio.map((paragraph) => (
              <p key={paragraph} className={styles.bioParagraph}>
                {paragraph}
              </p>
            ))}
            <ul className={styles.focusList} aria-label="Focus areas">
              {focusAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <div className={styles.skillGrid}>
              {skillGroups.map((group) => (
                <section
                  key={group.title}
                  aria-labelledby={`skill-${group.title.toLowerCase().replaceAll(" ", "-")}`}
                >
                  <h3
                    id={`skill-${group.title.toLowerCase().replaceAll(" ", "-")}`}
                    className={styles.skillTitle}
                  >
                    {group.title}
                  </h3>
                  <p className={styles.skillSummary}>{group.summary}</p>
                  <ul className={styles.skillList}>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>

          <section id="experience" className={styles.section} aria-labelledby="experience-heading">
            <h2 id="experience-heading" className={styles.sectionTitle}>
              Experience
            </h2>
            <h3 className={styles.subTitle}>Education</h3>
            <ol className={styles.timeline}>
              {education.map((item) => (
                <li key={item.title} className={styles.timelineItem}>
                  <h4 className={styles.timelineTitle}>{item.title}</h4>
                  <p className={styles.timelineMeta}>
                    {item.organisation} · {item.period}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <p className={styles.timelineSummary}>{item.summary}</p>
                </li>
              ))}
            </ol>
            <h3 className={styles.subTitle}>Certifications</h3>
            <ul className={styles.certList}>
              {certifications.map((cert) => (
                <li key={cert.name} className={styles.certItem}>
                  <p className={styles.certName}>{cert.name}</p>
                  <p className={styles.certDetail}>
                    {cert.detail} · {cert.issuer} · {cert.status}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section id="contact" className={styles.section} aria-labelledby="contact-heading">
            <h2 id="contact-heading" className={styles.sectionTitle}>
              Contact
            </h2>
            <p className={styles.contactNote}>{contact.note}</p>
            <p className={styles.contactEmail}>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
            <ul className={styles.contactLinks}>
              {contact.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <footer className={styles.footer}>
            <p>{site.name}</p>
            <p>
              <a href="#content">Back to top</a>
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
