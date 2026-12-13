import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import styles from "./App.module.css";
import {
  bio,
  certifications,
  contact,
  education,
  experience,
  heroQuotes,
  hobbies,
  projects,
  site,
  skillGroups,
  type EducationItem,
  type ExperienceItem,
  type Hobby,
  type SkillGroup,
} from "./content.ts";
import { buildContactHref, MAX_MESSAGE_LENGTH, MAX_SUBJECT_LENGTH } from "./mailto.ts";

type ThemeMode = "light" | "dark";

function StrokeIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function FolderIcon() {
  return (
    <StrokeIcon>
      <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2.2h9A1.5 1.5 0 0 1 21 8.7v7.8A1.5 1.5 0 0 1 19.5 18h-15A1.5 1.5 0 0 1 3 16.5v-10Z" />
    </StrokeIcon>
  );
}

function UserIcon() {
  return (
    <StrokeIcon>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4" />
    </StrokeIcon>
  );
}

function BriefcaseIcon() {
  return (
    <StrokeIcon>
      <rect x="3" y="7.5" width="18" height="12" rx="2" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5" />
      <path d="M3 13h18" />
    </StrokeIcon>
  );
}

function MailIcon() {
  return (
    <StrokeIcon>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </StrokeIcon>
  );
}

function SunIcon() {
  return (
    <StrokeIcon>
      <circle cx="12" cy="12" r="3.6" />
      <path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19" />
    </StrokeIcon>
  );
}

function MoonIcon() {
  return (
    <StrokeIcon>
      <path d="M20 13.2A8.1 8.1 0 1 1 10.8 4 6.6 6.6 0 0 0 20 13.2Z" />
    </StrokeIcon>
  );
}

function ShieldIcon() {
  return (
    <StrokeIcon>
      <path d="M12 3l7 2.8v5.4c0 4.9-3.4 8.1-7 9.8-3.6-1.7-7-4.9-7-9.8V5.8L12 3Z" />
      <path d="m9 11.8 2.2 2.2L15.4 9.8" />
    </StrokeIcon>
  );
}

function CloudIcon() {
  return (
    <StrokeIcon>
      <path d="M7 18h10.5a3.8 3.8 0 0 0 .8-7.5A5.5 5.5 0 0 0 7.6 8.6 4.3 4.3 0 0 0 7 18Z" />
    </StrokeIcon>
  );
}

function ServerIcon() {
  return (
    <StrokeIcon>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01" />
      <path d="M7 16.5h.01" />
    </StrokeIcon>
  );
}

function GlobeIcon() {
  return (
    <StrokeIcon>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.8 3.6 2.8 14.4 0 18" />
      <path d="M12 3c-2.8 3.6-2.8 14.4 0 18" />
    </StrokeIcon>
  );
}

function MonitorIcon() {
  return (
    <StrokeIcon>
      <rect x="3" y="4" width="18" height="12.5" rx="2" />
      <path d="M9 20.5h6" />
      <path d="M12 16.5v4" />
    </StrokeIcon>
  );
}

function BranchIcon() {
  return (
    <StrokeIcon>
      <circle cx="6" cy="5.5" r="2.5" />
      <circle cx="6" cy="18.5" r="2.5" />
      <circle cx="18" cy="7.5" r="2.5" />
      <path d="M6 8v8" />
      <path d="M18 10v1.5c0 3.5-5 4-9.5 5" />
    </StrokeIcon>
  );
}

function LayersIcon() {
  return (
    <StrokeIcon>
      <path d="m12 3.5 9 4.5-9 4.5-9-4.5 9-4.5Z" />
      <path d="m3 12.5 9 4.5 9-4.5" />
      <path d="m3 17 9 4.5 9-4.5" />
    </StrokeIcon>
  );
}

function CodeIcon() {
  return (
    <StrokeIcon>
      <path d="m8 6-5 6 5 6" />
      <path d="m16 6 5 6-5 6" />
    </StrokeIcon>
  );
}

function PaletteIcon() {
  return (
    <StrokeIcon>
      <path d="M12 3.5A8.5 8.5 0 1 0 20.5 12c0-1.9-1.5-3-3.2-3H15a2.5 2.5 0 0 1-2.5-2.5v-.7A3.3 3.3 0 0 0 12 3.5Z" />
      <circle cx="7.5" cy="10.2" r="1" />
      <circle cx="11.2" cy="7.2" r="1" />
      <circle cx="14.8" cy="9.5" r="1" />
      <circle cx="7.7" cy="14.3" r="1" />
    </StrokeIcon>
  );
}

function CoffeeIcon() {
  return (
    <StrokeIcon>
      <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
      <path d="M17 10.2h1.4a2.8 2.8 0 0 1 0 5.6H17" />
      <path d="M7.5 5.5c0-1 .8-1 .8-2" />
      <path d="M11 5.5c0-1 .8-1 .8-2" />
      <path d="M3 21h15" />
    </StrokeIcon>
  );
}

function PencilIcon() {
  return (
    <StrokeIcon>
      <path d="M17.3 3.3a2.5 2.5 0 0 1 3.5 3.5L8.5 19.1 3 20.6l1.5-5.5L17.3 3.3Z" />
      <path d="m15 5.5 3.5 3.5" />
    </StrokeIcon>
  );
}

function SteeringWheelIcon() {
  return (
    <StrokeIcon>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M9.8 10.6 3.4 8.6" />
      <path d="M14.2 10.6l6.4-2" />
      <path d="M11 14.4v5.2" />
      <path d="M13 14.4v5.2" />
    </StrokeIcon>
  );
}

function MotorcycleIcon() {
  return (
    <StrokeIcon>
      <circle cx="5.5" cy="16.5" r="3" />
      <circle cx="18.5" cy="16.5" r="3" />
      <path d="M5.5 16.5 9 10h4l2.5 4" />
      <path d="M15.5 14h3" />
      <path d="M18.5 16.5 16 10h2.5" />
      <path d="M9 10H6.5" />
    </StrokeIcon>
  );
}

function WavesIcon() {
  return (
    <StrokeIcon>
      <path d="M2.5 8c2.5-2.2 5-2.2 7.5 0s5 2.2 7.5 0 4-1.7 4-1.7" />
      <path d="M2.5 12.5c2.5-2.2 5-2.2 7.5 0s5 2.2 7.5 0 4-1.7 4-1.7" />
      <path d="M2.5 17c2.5-2.2 5-2.2 7.5 0s5 2.2 7.5 0 4-1.7 4-1.7" />
    </StrokeIcon>
  );
}

function CompassIcon() {
  return (
    <StrokeIcon>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </StrokeIcon>
  );
}

function HobbyIcon({ icon }: { icon: Hobby["icon"] }) {
  if (icon === "palette") return <PaletteIcon />;
  if (icon === "coffee") return <CoffeeIcon />;
  if (icon === "sketch") return <PencilIcon />;
  if (icon === "drive") return <SteeringWheelIcon />;
  if (icon === "ride") return <MotorcycleIcon />;
  if (icon === "swim") return <WavesIcon />;
  return <CompassIcon />;
}

function HomeIcon() {
  return (
    <StrokeIcon>
      <path d="m4 11 8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8Z" />
      <path d="M9.5 20.5v-6h5v6" />
    </StrokeIcon>
  );
}

function MapPinIcon() {
  return (
    <StrokeIcon>
      <path d="M12 21s-6.5-5.2-6.5-10.2A6.5 6.5 0 0 1 12 4.3a6.5 6.5 0 0 1 6.5 6.5C18.5 15.8 12 21 12 21Z" />
      <circle cx="12" cy="10.8" r="2.4" />
    </StrokeIcon>
  );
}

function ClockIcon() {
  return (
    <StrokeIcon>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </StrokeIcon>
  );
}

function ArrowUpRightIcon() {
  return (
    <StrokeIcon>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </StrokeIcon>
  );
}

function ArrowUpIcon() {
  return (
    <StrokeIcon>
      <path d="M12 20V4" />
      <path d="m5 11 7-7 7 7" />
    </StrokeIcon>
  );
}

function GithubIcon() {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function SkillGroupIcon({ icon }: { icon: SkillGroup["icon"] }) {
  if (icon === "globe") return <GlobeIcon />;
  if (icon === "cloud") return <CloudIcon />;
  if (icon === "server") return <ServerIcon />;
  if (icon === "branch") return <BranchIcon />;
  if (icon === "layers") return <LayersIcon />;
  if (icon === "monitor") return <MonitorIcon />;
  if (icon === "shield") return <ShieldIcon />;
  return <CodeIcon />;
}

function skillSlug(title: string): string {
  return title
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-+|-+$/g, "");
}

// Two-state theme toggle: icon shows the opposite theme; clicking flips
// to it. Stored choice wins; with none stored it follows the OS scheme
// (light default) and the first click stores the opposite.
function resolvedTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem("color-scheme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    const attr = document.documentElement.dataset.theme;
    if (attr === "light" || attr === "dark") return attr;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function paintTheme(mode: ThemeMode) {
  const root = document.documentElement;
  root.dataset.theme = mode;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) meta.content = mode;
}

function applyTheme(mode: ThemeMode) {
  try {
    localStorage.setItem("color-scheme", mode);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies). The theme
    // still applies for this page view via paintTheme below.
  }
  paintTheme(mode);
}

function subscribeToTheme(onStoreChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== "color-scheme") return;
    paintTheme(
      event.newValue === "light" || event.newValue === "dark" ? event.newValue : resolvedTheme(),
    );
    onStoreChange();
  };
  const onScheme = (event: MediaQueryListEvent) => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("color-scheme");
    } catch {
      stored = null;
    }
    if (stored !== "light" && stored !== "dark") {
      paintTheme(event.matches ? "dark" : "light");
      onStoreChange();
    }
  };
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", onScheme);
  window.addEventListener("storage", onStorage);
  window.addEventListener("color-scheme-change", onStoreChange);
  return () => {
    media.removeEventListener("change", onScheme);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("color-scheme-change", onStoreChange);
  };
}

function getCurrentTheme(): ThemeMode {
  return resolvedTheme();
}

function useTheme(): [ThemeMode, () => void] {
  const current = useSyncExternalStore(
    subscribeToTheme,
    getCurrentTheme,
    () => "light" as ThemeMode,
  );

  const toggle = () => {
    const next = current === "dark" ? "light" : "dark";
    const update = () => {
      applyTheme(next);
      window.dispatchEvent(new Event("color-scheme-change"));
    };
    // Cross-fade between snapshot images (composited on the GPU) instead of
    // transitioning colors on every element: glass/backdrop-filter surfaces
    // never repaint per frame, so the switch cannot lag or freeze the page.
    // Unsupported browsers and reduced motion keep the instant switch.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof document.startViewTransition !== "function") {
      update();
      return;
    }
    document.startViewTransition(update);
  };

  return [current, toggle];
}

// Text-only items: the visible label is the accessible name.
const navItems = [
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const tabItems = [
  { value: "top", label: "Home", icon: <HomeIcon />, href: "#top" },
  { value: "about", label: "About", icon: <UserIcon />, href: "#about" },
  { value: "projects", label: "Projects", icon: <FolderIcon />, href: "#projects" },
  { value: "experience", label: "Experience", icon: <BriefcaseIcon />, href: "#experience" },
  { value: "contact", label: "Contact", icon: <MailIcon />, href: "#contact" },
];

const topicItems = [
  { value: "Security challenge", label: "Security challenge" },
  { value: "Collaboration", label: "Collaboration" },
  { value: "General question", label: "General question" },
  { value: "Other", label: "Other" },
];

const HEADING_FOR_SECTION: Record<string, string> = {
  top: "hero-heading",
  about: "about-heading",
  "tech-stack": "tech-stack-heading",
  projects: "projects-heading",
  education: "education-heading",
  experience: "experience-heading",
  certifications: "certifications-heading",
  contact: "contact-heading",
};

let focusToken = 0;

function focusSection(sectionId: string) {
  const headingId = HEADING_FOR_SECTION[sectionId];
  if (!headingId) return;
  const el = document.getElementById(headingId);
  if (!el) return;
  const token = ++focusToken;
  // Focus once the anchor scroll brings the heading into view: focusing
  // mid-animation cancels the smooth scroll in WebKit (the heading
  // never arrives), and an immediate focus is undone by the anchor's
  // own focus reset everywhere else. Poll per frame until the heading
  // is on screen; never focus on a timer (under load a timer can fire
  // mid-scroll and cancel it). Give up silently after 10s so an
  // interrupted scroll does not steal focus later.
  let done = false;
  const deadline = performance.now() + 10_000;
  const check = () => {
    if (done || token !== focusToken) return;
    const rect = el.getBoundingClientRect();
    if (rect.top >= 0 && rect.top < window.innerHeight) {
      done = true;
      el.focus({ preventScroll: true });
    } else if (performance.now() < deadline) {
      requestAnimationFrame(check);
    }
  };
  requestAnimationFrame(check);
}

// Active-section tracking lives in a tiny external store so a section
// crossing re-renders only the header and tab bar that display it, not the
// whole page tree. The observer installs on first subscription (client
// only); server snapshot is "top", matching the previous useState default.
const SECTION_IDS = [
  "top",
  "about",
  "tech-stack",
  "projects",
  "education",
  "experience",
  "certifications",
  "contact",
];
let activeSection = "top";
const activeSectionListeners = new Set<() => void>();
let activeObserver: IntersectionObserver | null = null;

function setActiveSection(id: string) {
  if (id === activeSection) return;
  activeSection = id;
  activeSectionListeners.forEach((listener) => listener());
}

function subscribeActiveSection(onChange: () => void): () => void {
  activeSectionListeners.add(onChange);
  if (!activeObserver && typeof IntersectionObserver !== "undefined") {
    activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) activeObserver.observe(element);
    }
  }
  return () => {
    activeSectionListeners.delete(onChange);
  };
}

function useActiveSection(): string {
  return useSyncExternalStore(
    subscribeActiveSection,
    () => activeSection,
    () => "top",
  );
}

function Header() {
  const [theme, toggleTheme] = useTheme();
  const activeTab = useActiveSection();
  const headerRef = useRef<HTMLElement>(null);

  // Hide the fixed header on scroll down, show it again on scroll up or
  // near the top. Keyboard focus inside always reveals it (see CSS).
  // The threshold check runs per scroll event (cheap), but the class change
  // is applied at most once per frame and directly on the DOM, so scrolling
  // never schedules a React render.
  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    let pending: boolean | null = null;
    const apply = () => {
      raf = 0;
      if (pending === null) return;
      headerRef.current?.classList.toggle(styles.headerWrapHidden, pending);
      pending = null;
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 4) {
        lastY = y;
        return;
      }
      if (y > lastY && y > 96) pending = true;
      else if (y < lastY) pending = false;
      lastY = y;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Mark the current section with aria-current on the header anchors.
  useEffect(() => {
    headerRef.current?.querySelectorAll('a[href^="#"]').forEach((item) => {
      if (item.getAttribute("href") === `#${activeTab}`) {
        item.setAttribute("aria-current", "true");
      } else {
        item.removeAttribute("aria-current");
      }
    });
  }, [activeTab]);

  return (
    <header ref={headerRef} className={styles.headerWrap}>
      <nav aria-label="Primary" className={styles.toolbar}>
        <a
          href="#top"
          className={styles.brandLink}
          aria-label={`${site.name} — back to top`}
          onClick={() => focusSection("top")}
        >
          {site.name}
        </a>
        <span className={styles.toolbarSpacer} aria-hidden="true" />
        <div className={styles.navGroup}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.navItem}
              onClick={() => focusSection(item.href.slice(1))}
            >
              {item.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          className={`${styles.btn} ${styles.themeToggle}`}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          onClick={toggleTheme}
        >
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </button>
      </nav>
    </header>
  );
}

function SectionTabBar() {
  const activeTab = useActiveSection();
  const activeIndex = tabItems.findIndex((item) => item.value === activeTab);
  const barRef = useRef<HTMLElement>(null);
  // Set from an effect, not the style prop: a custom property in the
  // SSR style attribute hydration-mismatches (React #418).
  useEffect(() => {
    barRef.current?.style.setProperty("--tab-index", String(activeIndex));
  }, [activeIndex]);
  return (
    <div className={styles.tabBarWrap}>
      <nav
        ref={barRef}
        aria-label="Sections"
        className={styles.tabBar}
        data-idle={activeIndex < 0 || undefined}
      >
        <span className={styles.tabIndicator} aria-hidden="true" />
        {tabItems.map((item) => (
          <a
            key={item.value}
            href={item.href}
            className={styles.tab}
            aria-current={activeTab === item.value ? "page" : undefined}
            onClick={() => {
              setActiveSection(item.value);
              focusSection(item.value);
            }}
          >
            <span className={styles.tabIcon} aria-hidden="true">
              {item.icon}
            </span>
            <span className={styles.tabLabel}>{item.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}

function displayHandle(href: string): string {
  try {
    const url = new URL(href);
    const host = url.hostname.replace(/^www\./, "");
    if (host === "github.com") return `@${url.pathname.split("/")[1] ?? ""}`;
    const linkedInSlug = url.pathname.match(/^\/in\/([^/]+)/)?.[1];
    if (host === "linkedin.com" && linkedInSlug) {
      return linkedInSlug
        .replace(/-\d.*$/, "")
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    }
    return `${host}${url.pathname.replace(/\/$/, "")}`;
  } catch {
    return href;
  }
}

function BrandIcon({ label }: { label: string }) {
  if (label === "GitHub") return <GithubIcon />;
  if (label === "LinkedIn") return <LinkedinIcon />;
  return null;
}

function TimelineCard({ item }: { item: EducationItem | ExperienceItem }) {
  const locationHref = "locationHref" in item ? item.locationHref : undefined;
  // A linked location sits on the organisation line: "Org, Place".
  // Unlinked locations keep their own line below the period.
  const inlineLocation = Boolean(locationHref && item.location);
  return (
    <div className={styles.flatCard}>
      <h3 className={styles.timelineTitle}>{item.title}</h3>
      <p className={styles.timelineMeta}>
        {item.website ? (
          <a
            href={item.website}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.inlineLink}
          >
            {item.organisation}
            <ArrowUpRightIcon />
            <span className="visually-hidden"> website (opens in new tab)</span>
          </a>
        ) : (
          item.organisation
        )}
        {inlineLocation ? (
          <>
            {", "}
            <span className={styles.locationIcon} aria-hidden="true">
              <MapPinIcon />
            </span>{" "}
            <a
              href={locationHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.inlineLink}
            >
              {item.location}
              <ArrowUpRightIcon />
              <span className="visually-hidden"> location (opens in new tab)</span>
            </a>
          </>
        ) : null}
      </p>
      <p className={styles.timelineLocation}>
        <span className={styles.locationIcon} aria-hidden="true">
          <ClockIcon />
        </span>
        {item.period}
      </p>
      {item.location && !inlineLocation ? (
        <p className={styles.timelineLocation}>
          <span className={styles.locationIcon} aria-hidden="true">
            <MapPinIcon />
          </span>
          {locationHref ? (
            <a
              href={locationHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.inlineLink}
            >
              {item.location}
              <ArrowUpRightIcon />
              <span className="visually-hidden"> location (opens in new tab)</span>
            </a>
          ) : (
            item.location
          )}
        </p>
      ) : null}
      {item.summary ? <p className={styles.timelineSummary}>{item.summary}</p> : null}
      {"description" in item && item.description ? (
        <p className={styles.timelineSummary}>{item.description}</p>
      ) : null}
      {"duties" in item && item.duties?.length ? (
        <>
          <p className={styles.stackLabel}>Responsibilities</p>
          <ul className={styles.stackList}>
            {item.duties.map((duty) => (
              <li key={duty}>{duty}</li>
            ))}
          </ul>
        </>
      ) : null}
      {"skills" in item && item.skills?.length ? (
        <>
          <p className={styles.stackLabel}>Skills</p>
          <ul className={styles.stackList}>
            {item.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}

function TodoNote({ children }: { children: string }) {
  return (
    <div className={styles.flatCard}>
      <p className={styles.todoText}>{children}</p>
    </div>
  );
}

// Quote typewriter owns its state so each 45ms tick re-renders only this
// card, not the whole page.
function HeroQuoteCard() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  // The first quote renders complete so the prerendered page never shows an
  // empty quote; the effect below types only after a rotation.
  const [quoteChars, setQuoteChars] = useState(() => (heroQuotes[0]?.text.length ?? 0) + 2);
  const cardRef = useRef<HTMLDivElement>(null);
  // Pause the 45ms re-render ticks while the card is scrolled off-screen;
  // they otherwise run (and repaint this card) for the whole session.
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Typewriter: reveal the quote character by character, hold, advance.
  // Reduced motion shows the full quote. Ticks are not gated on
  // document.hidden: a dropped tick never rescheduled, freezing the quote
  // permanently (browsers already throttle timers while hidden).
  useEffect(() => {
    if (heroQuotes.length < 2 || !visible) return;
    const full = heroQuotes[quoteIndex]!.text.length + 2;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      if (quoteChars !== full) {
        const timer = window.setTimeout(() => setQuoteChars(full), 0);
        return () => window.clearTimeout(timer);
      }
      return;
    }
    if (quoteChars < full) {
      const timer = window.setTimeout(() => setQuoteChars((n) => n + 1), 45);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(() => {
      setQuoteIndex((i) => (i + 1) % heroQuotes.length);
      setQuoteChars(0);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [quoteIndex, quoteChars, visible]);

  return (
    <div ref={cardRef} className={styles.quoteCard}>
      <blockquote className={styles.heroQuote} aria-hidden="true">
        {/* One template string: split JSX text nodes ("{" + slice + "}")
            hydrate differently when the slice is empty on the server. */}
        <p>{`“${heroQuotes[quoteIndex]!.text.slice(0, Math.max(0, quoteChars - 1))}”`}</p>
      </blockquote>
      <footer className={styles.heroQuoteAttribution}>
        {`— ${heroQuotes[quoteIndex]!.attribution}`}
      </footer>
      <blockquote className="visually-hidden" aria-live="off">
        <p>{`“${heroQuotes[quoteIndex]!.text}”`}</p>
      </blockquote>
    </div>
  );
}

export default function App() {
  const [messageOpen, setMessageOpen] = useState(false);
  const [messageStatus, setMessageStatus] = useState("");
  const [topic, setTopic] = useState("Security challenge");
  const [draftName, setDraftName] = useState("");
  const [draftEmail, setDraftEmail] = useState("");
  const [draftSubject, setDraftSubject] = useState("");
  const [draftMessage, setDraftMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [invalidField, setInvalidField] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [leaveTarget, setLeaveTarget] = useState<{ href: string; host: string } | null>(null);
  const mailtoTimer = useRef<number | undefined>(undefined);
  const leaveDialogRef = useRef<HTMLDialogElement>(null);
  const leaveAnchorRef = useRef<HTMLAnchorElement | null>(null);

  // A pending mailto must not fire after the modal closes or the app unmounts.
  useEffect(() => () => window.clearTimeout(mailtoTimer.current), []);

  // Native dialog mirrors messageOpen; Esc and backdrop clicks fire
  // onClose below, which clears a pending mailto and syncs state back.
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (messageOpen && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>('[name="name"]')?.focus();
    } else if (!messageOpen && dialog.open) {
      dialog.close();
    }
  }, [messageOpen]);

  // External links ask first. The listener runs on the document so every
  // external anchor (header, cards, footer, injected content) is covered.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        leaveDialogRef.current?.open
      ) {
        return;
      }
      const anchor =
        event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!anchor || anchor.dataset.leaveConfirmed === "true") return;
      let url: URL;
      try {
        url = new URL(anchor.href);
      } catch {
        return;
      }
      if (
        (url.protocol !== "http:" && url.protocol !== "https:") ||
        url.origin === window.location.origin
      ) {
        return;
      }
      event.preventDefault();
      leaveAnchorRef.current = anchor;
      setLeaveTarget({ href: url.href, host: url.hostname.replace(/^www\./, "") });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const dialog = leaveDialogRef.current;
    if (!dialog) return;
    if (leaveTarget && !dialog.open) dialog.showModal();
    else if (!leaveTarget && dialog.open) dialog.close();
  }, [leaveTarget]);

  const confirmLeave = () => {
    const anchor = leaveAnchorRef.current;
    const target = leaveTarget;
    leaveDialogRef.current?.close();
    if (!target) return;
    if (anchor?.isConnected) {
      // Replay the original click so href, target and rel stay intact; the
      // flag lets this one through the listener above.
      anchor.dataset.leaveConfirmed = "true";
      anchor.click();
      delete anchor.dataset.leaveConfirmed;
    } else {
      window.open(target.href, "_blank", "noopener,noreferrer");
    }
  };

  const copyText = async (text: string, label: string) => {
    let msg: string;
    try {
      await navigator.clipboard.writeText(text);
      msg = `${label} copied.`;
    } catch {
      msg = `Copy failed. Copy this manually: ${text}`;
    }
    // Clear first so a repeat click re-announces the identical string.
    setCopyStatus("");
    requestAnimationFrame(() => setCopyStatus(msg));
  };

  const editDraft = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setSubmitted(false);
    setInvalidField("");
    setMessageStatus("");
    window.clearTimeout(mailtoTimer.current);
  };

  // The error sits directly under its field; the footer keeps the success
  // status. One element renders in one place, so nothing is announced twice.
  const fieldError = (field: string) =>
    invalidField === field ? (
      <span id={`${field}-error`} className={styles.fieldError} role="alert">
        {messageStatus}
      </span>
    ) : null;

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Native `required` accepts a whitespace-only value, so trim-check here:
    // name the first empty field, mark it invalid, and move focus to it.
    const requiredFields = [
      { name: "name", label: "Name", value: draftName },
      { name: "email", label: "Email", value: draftEmail },
      { name: "subject", label: "Subject", value: draftSubject },
      { name: "message", label: "Message", value: draftMessage },
    ];
    const badEmail = (value: string) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    const invalid = requiredFields.find(
      (field) => field.value.trim() === "" || (field.name === "email" && badEmail(field.value)),
    );
    if (invalid) {
      setInvalidField(invalid.name);
      setMessageStatus(
        invalid.value.trim() === ""
          ? `${invalid.label} is required.`
          : "Enter a valid email address.",
      );
      document.querySelector<HTMLElement>(`#contact-form [name="${invalid.name}"]`)?.focus();
      return;
    }
    setInvalidField("");
    const href = buildContactHref({
      email: contact.email,
      topic,
      name: draftName,
      fromEmail: draftEmail,
      subject: draftSubject,
      message: draftMessage,
    });
    setSubmitted(true);
    setMessageStatus(
      `Opening your email app with this message ready to send. If nothing opens, email ${contact.email} directly. Edit a field to compose again.`,
    );
    // The Compose button disables on submit; keep focus on the status instead
    // of dropping it to <body>. Defer the mailto jump a beat so the status
    // renders (and is announced) before the email app takes focus.
    document.getElementById("message-status")?.focus({ preventScroll: true });
    mailtoTimer.current = window.setTimeout(() => {
      window.location.href = href;
    }, 350);
  };

  return (
    <>
      <div className={styles.liquidBackdrop} data-liquid-backdrop="" aria-hidden="true">
        <span className={`${styles.liquidBlob} ${styles.blobBlue}`} />
        <span className={`${styles.liquidBlob} ${styles.blobOrange}`} />
        <span className={`${styles.liquidBlob} ${styles.blobPurple}`} />
        <span className={`${styles.liquidBlob} ${styles.blobPink}`} />
        <span className={`${styles.liquidBlob} ${styles.blobGreen}`} />
      </div>
      <a className={styles.skipLink} href="#content">
        Skip to main content
      </a>
      <Header />
      <SectionTabBar />
      <main id="content" tabIndex={-1} className={styles.main}>
        <div className={styles.shell}>
          <section id="top" className={styles.hero} aria-labelledby="hero-heading">
            <div className={styles.heroGlass}>
              <img
                className={styles.heroPortrait}
                src={site.portrait}
                srcSet={site.portraitSrcSet}
                sizes={site.portraitSizes}
                alt={site.portraitAlt}
                width={site.portraitWidth}
                height={site.portraitHeight}
                fetchPriority="high"
              />
              <div>
                <h1 id="hero-heading" tabIndex={-1} className={styles.heroName}>
                  {site.name}
                </h1>
                <p className={styles.heroRole}>{site.role}</p>
                <p className={styles.availability}>{site.availability}</p>
              </div>
            </div>
            <HeroQuoteCard />
            <div className={styles.heroCta}>
              <a
                href="#projects"
                className={styles.heroCtaLink}
                onClick={() => focusSection("projects")}
              >
                <FolderIcon />
                Projects
              </a>
              <a
                href="#contact"
                className={styles.heroCtaLink}
                onClick={() => focusSection("contact")}
              >
                <MailIcon />
                Contact
              </a>
            </div>
          </section>

          <section id="about" className={styles.section} aria-labelledby="about-heading">
            <div className={styles.aboutCard}>
              <h2 id="about-heading" tabIndex={-1} className={styles.sectionTitle}>
                About
              </h2>
              {bio.map((paragraph) => (
                <p key={paragraph} className={styles.bioParagraph}>
                  {paragraph}
                </p>
              ))}
              <ul className={styles.focusList} aria-label="Hobbies">
                {hobbies.map((hobby) => (
                  <li key={hobby.label} className={styles.hobbyItem}>
                    <span className={styles.hobbyIcon} aria-hidden="true">
                      <HobbyIcon icon={hobby.icon} />
                    </span>
                    {hobby.label}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="tech-stack" className={styles.section} aria-labelledby="tech-stack-heading">
            <div className={styles.aboutCard}>
              <h2 id="tech-stack-heading" tabIndex={-1} className={styles.sectionTitle}>
                Tech Stack
              </h2>
              <div className={styles.skillGrid}>
                {skillGroups.map((group) => {
                  const slug = skillSlug(group.title);
                  return (
                    <div key={group.title} className={styles.skillGroup}>
                      <h3 id={`skill-${slug}`} className={styles.skillTitle}>
                        <span className={styles.headingIcon} aria-hidden="true">
                          <SkillGroupIcon icon={group.icon} />
                        </span>
                        {group.title}
                      </h3>
                      <ul className={styles.skillList}>
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="projects" className={styles.section} aria-labelledby="projects-heading">
            <div className={styles.aboutCard}>
              <h2 id="projects-heading" tabIndex={-1} className={styles.sectionTitle}>
                Projects
              </h2>
              {projects.length === 0 ? (
                <TodoNote>TODO: add projects in src/content.ts.</TodoNote>
              ) : (
                <ol className={styles.projectList}>
                  {projects.map((project) => (
                    <li key={project.name} className={styles.project}>
                      <article className={styles.projectCard}>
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
                                <a
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.inlineLink}
                                  aria-label={`${link.label} for ${project.name} (opens in new tab)`}
                                >
                                  {link.label === "GitHub" ? <GithubIcon /> : null}
                                  {link.label}
                                  <ArrowUpRightIcon />
                                </a>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </article>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </section>

          <section id="education" className={styles.section} aria-labelledby="education-heading">
            <div className={styles.aboutCard}>
              <h2 id="education-heading" tabIndex={-1} className={styles.sectionTitle}>
                Education
              </h2>
              <ol className={styles.timeline}>
                {education.map((item) => (
                  <li key={item.title} className={styles.timelineItem}>
                    <TimelineCard item={item} />
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="experience" className={styles.section} aria-labelledby="experience-heading">
            <div className={styles.aboutCard}>
              <h2 id="experience-heading" tabIndex={-1} className={styles.sectionTitle}>
                Experience
              </h2>
              <ol className={styles.timeline}>
                {experience.map((item) => (
                  <li key={item.title} className={styles.timelineItem}>
                    <TimelineCard item={item} />
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            id="certifications"
            className={styles.section}
            aria-labelledby="certifications-heading"
          >
            <div className={styles.aboutCard}>
              <h2 id="certifications-heading" tabIndex={-1} className={styles.sectionTitle}>
                Certifications and learning
              </h2>
              <ul className={styles.certList}>
                {certifications.map((cert) => (
                  <li key={cert.name} className={styles.certItem}>
                    <div className={styles.flatCard}>
                      <h3 className={styles.certName}>{cert.name}</h3>
                      <p className={styles.certDetail}>
                        {`${cert.detail} · ${cert.issuer} · ${cert.status}`}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="contact" className={styles.section} aria-labelledby="contact-heading">
            <div className={styles.aboutCard}>
              <h2 id="contact-heading" tabIndex={-1} className={styles.sectionTitle}>
                Contact
              </h2>
              <p className={styles.contactNote}>{contact.note}</p>
              <div className={styles.contactGrid}>
                <a href={`mailto:${contact.email}`} className={styles.contactCardLink}>
                  <span className={`${styles.flatCard} ${styles.contactLinkCard}`}>
                    <span className={styles.contactCardIcon} aria-hidden="true">
                      <MailIcon />
                    </span>
                    <span className={styles.contactCardBody}>
                      <span className={styles.contactCardTitle}>Email</span>
                      <span className={styles.contactCardValue}>{contact.email}</span>
                    </span>
                    <span className="visually-hidden">(opens in email app)</span>
                  </span>
                </a>
                {contact.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactCardLink}
                  >
                    <span className={`${styles.flatCard} ${styles.contactLinkCard}`}>
                      <span className={styles.contactCardIcon} aria-hidden="true">
                        <BrandIcon label={link.label} />
                      </span>
                      <span className={styles.contactCardBody}>
                        <span className={styles.contactCardTitle}>{link.label}</span>
                        <span className={styles.contactCardValue}>{displayHandle(link.href)}</span>
                      </span>
                      <span className={styles.contactCardArrow} aria-hidden="true">
                        <ArrowUpRightIcon />
                      </span>
                      <span className="visually-hidden">(opens in new tab)</span>
                    </span>
                  </a>
                ))}
              </div>
              <div className={styles.contactActions}>
                <button
                  type="button"
                  className={`${styles.btn} ${styles.btnFilled}`}
                  onClick={() => {
                    setMessageStatus("");
                    setSubmitted(false);
                    setInvalidField("");
                    setMessageOpen(true);
                  }}
                >
                  Send a message
                </button>
                <button
                  type="button"
                  className={styles.btn}
                  onClick={() => {
                    void copyText(contact.email, "Email address");
                  }}
                >
                  Copy email
                </button>
                <button
                  type="button"
                  className={styles.btn}
                  onClick={() => {
                    void copyText(
                      `${window.location.origin}${window.location.pathname}#contact`,
                      "Link to contact section",
                    );
                  }}
                >
                  Copy link
                </button>
              </div>
              <p role="status" className={copyStatus ? styles.copyStatus : "visually-hidden"}>
                {copyStatus}
              </p>
            </div>
          </section>
        </div>
      </main>

      <div className={styles.shell}>
        <footer className={styles.footer}>
          <div className={styles.footerCard}>
            <div className={styles.footerGrid}>
              <div>
                <p className={styles.footerName}>{site.name}</p>
                <p className={styles.footerRole}>{site.role}</p>
                <p className={styles.footerAvailability}>{site.availability}</p>
              </div>
              <nav aria-label="Footer">
                <h3 className={styles.footerHeading}>Navigate</h3>
                <ul className={styles.footerList}>
                  <li>
                    <a href="#top" onClick={() => focusSection("top")}>
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#about" onClick={() => focusSection("about")}>
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#tech-stack" onClick={() => focusSection("tech-stack")}>
                      Tech Stack
                    </a>
                  </li>
                  <li>
                    <a href="#projects" onClick={() => focusSection("projects")}>
                      Projects
                    </a>
                  </li>
                  <li>
                    <a href="#education" onClick={() => focusSection("education")}>
                      Education
                    </a>
                  </li>
                  <li>
                    <a href="#experience" onClick={() => focusSection("experience")}>
                      Experience
                    </a>
                  </li>
                  <li>
                    <a href="#certifications" onClick={() => focusSection("certifications")}>
                      Certifications
                    </a>
                  </li>
                  <li>
                    <a href="#contact" onClick={() => focusSection("contact")}>
                      Contact
                    </a>
                  </li>
                </ul>
              </nav>
              <div>
                <h3 className={styles.footerHeading}>Connect</h3>
                <ul className={styles.footerList}>
                  <li>
                    <a href={`mailto:${contact.email}`} className={styles.inlineLink}>
                      <MailIcon />
                      {contact.email}
                    </a>
                  </li>
                  {contact.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.inlineLink}
                      >
                        <BrandIcon label={link.label} />
                        {link.label}
                        <ArrowUpRightIcon />
                        <span className="visually-hidden">(opens in new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={styles.footerBottom}>
              <p>{`© ${site.copyrightYear} ${site.name}. All rights reserved.`}</p>
              <p>
                {"Designed and built by "}
                <a href={site.creditHref} target="_blank" rel="noopener noreferrer">
                  {site.credit}
                  <span className="visually-hidden">(opens in new tab)</span>
                </a>
                .
              </p>
              <a
                href="#top"
                className={styles.backTop}
                aria-label="Back to top"
                onClick={() => focusSection("top")}
              >
                <ArrowUpIcon />
              </a>
            </div>
          </div>
        </footer>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.modalDialog}
        aria-labelledby="message-title"
        onClose={() => {
          window.clearTimeout(mailtoTimer.current);
          setMessageOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.modalBar}>
          <h2 id="message-title" className={styles.modalTitle}>
            Send a message
          </h2>
          <button
            type="button"
            className={styles.modalClose}
            aria-label="Close dialog"
            onClick={() => dialogRef.current?.close()}
          >
            <svg
              width="1rem"
              height="1rem"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className={styles.modalScroll}>
          <form
            id="contact-form"
            className={styles.contactForm}
            onSubmit={submitMessage}
            noValidate
          >
            <p className={styles.modalIntro}>
              {`This opens your email app with the message addressed to ${contact.email}. Fields marked * are required.`}
            </p>
            <label className={styles.formField}>
              <span>
                Name
                <span className={styles.requiredMark} aria-hidden="true">
                  *
                </span>
              </span>
              <input
                className={styles.fieldControl}
                name="name"
                aria-label="Name"
                aria-invalid={invalidField === "name" || undefined}
                aria-describedby={invalidField === "name" ? "name-error" : undefined}
                autoComplete="name"
                value={draftName}
                onChange={(event) => editDraft(setDraftName)(event.target.value)}
                required
              />
              {fieldError("name")}
            </label>
            <label className={styles.formField}>
              <span>
                Email
                <span className={styles.requiredMark} aria-hidden="true">
                  *
                </span>
              </span>
              <input
                className={styles.fieldControl}
                name="email"
                type="email"
                inputMode="email"
                spellCheck={false}
                aria-label="Email"
                aria-invalid={invalidField === "email" || undefined}
                aria-describedby={invalidField === "email" ? "email-error" : undefined}
                autoComplete="email"
                value={draftEmail}
                onChange={(event) => editDraft(setDraftEmail)(event.target.value)}
                required
              />
              {fieldError("email")}
            </label>
            <label className={styles.formField}>
              <span>Topic</span>
              <select
                className={`${styles.fieldControl} ${styles.selectControl}`}
                name="topic"
                aria-label="Topic"
                value={topic}
                onChange={(event) => {
                  setTopic(event.target.value);
                  setSubmitted(false);
                  setMessageStatus("");
                  window.clearTimeout(mailtoTimer.current);
                }}
              >
                {topicItems.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <label className={styles.formField}>
              <span>
                Subject
                <span className={styles.requiredMark} aria-hidden="true">
                  *
                </span>
              </span>
              <input
                className={styles.fieldControl}
                name="subject"
                aria-label="Subject"
                aria-invalid={invalidField === "subject" || undefined}
                maxLength={MAX_SUBJECT_LENGTH}
                aria-describedby={
                  invalidField === "subject" ? "subject-hint subject-error" : "subject-hint"
                }
                value={draftSubject}
                onChange={(event) => editDraft(setDraftSubject)(event.target.value)}
                required
              />
              {fieldError("subject")}
            </label>
            <p id="subject-hint" className={`${styles.fieldHint} ${styles.subjectHint}`}>
              {`Up to ${MAX_SUBJECT_LENGTH} characters.`}
            </p>
            <label className={styles.formField}>
              <span>
                Message
                <span className={styles.requiredMark} aria-hidden="true">
                  *
                </span>
              </span>
              <textarea
                name="message"
                className={styles.textarea}
                rows={6}
                maxLength={MAX_MESSAGE_LENGTH}
                aria-label="Message"
                aria-invalid={invalidField === "message" || undefined}
                aria-describedby={
                  invalidField === "message" ? "message-hint message-error" : "message-hint"
                }
                value={draftMessage}
                onChange={(event) => editDraft(setDraftMessage)(event.target.value)}
                required
              />
              {fieldError("message")}
            </label>
            <p id="message-hint" className={styles.fieldHint}>
              {`Keep it under ${MAX_MESSAGE_LENGTH} characters so nothing gets cut off.`}
            </p>
          </form>
        </div>
        <div className={styles.modalFooter}>
          {invalidField ? null : (
            <p
              id="message-status"
              tabIndex={-1}
              role="status"
              className={messageStatus ? styles.formStatus : "visually-hidden"}
            >
              {messageStatus}
            </p>
          )}
          <button
            type="submit"
            form="contact-form"
            disabled={submitted}
            className={`${styles.btn} ${styles.btnFilled}`}
          >
            Compose email
          </button>
        </div>
      </dialog>

      <dialog
        ref={leaveDialogRef}
        className={styles.modalDialog}
        aria-labelledby="leave-title"
        aria-describedby="leave-text"
        onClose={() => {
          setLeaveTarget(null);
          leaveAnchorRef.current?.focus({ preventScroll: true });
          leaveAnchorRef.current = null;
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.modalBar}>
          <h2 id="leave-title" className={styles.modalTitle}>
            Leave this site?
          </h2>
        </div>
        <div className={styles.modalScroll}>
          <p id="leave-text" className={styles.modalIntro}>
            {leaveTarget ? `You're about to open ${leaveTarget.host}. Continue?` : ""}
          </p>
        </div>
        <div className={`${styles.modalFooter} ${styles.confirmFooter}`}>
          <button
            type="button"
            className={styles.btn}
            onClick={() => leaveDialogRef.current?.close()}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`${styles.btn} ${styles.btnFilled}`}
            onClick={confirmLeave}
          >
            Proceed
          </button>
        </div>
      </dialog>
    </>
  );
}
