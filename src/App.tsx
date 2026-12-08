import {
  Button,
  Glass,
  Input,
  Modal,
  SegmentedControl,
  Select,
  TabBar,
  Toolbar,
  ToolbarTitle,
} from "glisse";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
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
  type SkillGroup,
} from "./content.ts";
import { buildContactHref, MAX_MESSAGE_LENGTH, MAX_SUBJECT_LENGTH } from "./mailto.ts";

type ThemePreference = "system" | "light" | "dark";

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

function BookIcon() {
  return (
    <StrokeIcon>
      <path d="M4 5a1.5 1.5 0 0 1 1.5-1.5H20v15H5.5A1.5 1.5 0 0 0 4 20V5Z" />
      <path d="M4 18.5A1.5 1.5 0 0 1 5.5 17H20" />
    </StrokeIcon>
  );
}

function AwardIcon() {
  return (
    <StrokeIcon>
      <circle cx="12" cy="9" r="5" />
      <path d="m8.8 13.4-1.6 7 4.8-2.8 4.8 2.8-1.6-7" />
    </StrokeIcon>
  );
}

function ArrowDownIcon() {
  return (
    <StrokeIcon>
      <path d="M12 4v16" />
      <path d="m5 13 7 7 7-7" />
    </StrokeIcon>
  );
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

// Icon-only segments. The visually hidden text keeps each segment's
// accessible name without showing any words. "System" is a real segment:
// with no stored choice it is the selected one.
const themeItems = [
  {
    value: "system",
    label: (
      <>
        <MonitorIcon />
        <span className="visually-hidden">System</span>
      </>
    ),
  },
  {
    value: "light",
    label: (
      <>
        <SunIcon />
        <span className="visually-hidden">Light</span>
      </>
    ),
  },
  {
    value: "dark",
    label: (
      <>
        <MoonIcon />
        <span className="visually-hidden">Dark</span>
      </>
    ),
  },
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

// No icons here: Glisse treats a toolbar item's label as its accessible
// name and tooltip when an icon is present, so text-only items render the
// visible label instead.
const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const tabItems = [
  { value: "top", label: "Home", icon: <HomeIcon />, href: "#top" },
  { value: "projects", label: "Projects", icon: <FolderIcon />, href: "#projects" },
  { value: "about", label: "About", icon: <UserIcon />, href: "#about" },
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
  projects: "projects-heading",
  about: "about-heading",
  experience: "experience-heading",
  contact: "contact-heading",
};

function focusSection(sectionId: string) {
  const headingId = HEADING_FOR_SECTION[sectionId];
  if (headingId) document.getElementById(headingId)?.focus({ preventScroll: true });
}

function Header({ activeTab }: { activeTab: string }) {
  const [theme, onThemeChange] = useTheme();
  return (
    <header className={styles.headerWrap}>
      <nav aria-label="Primary">
        <Toolbar
          className={styles.toolbar}
          aria-label="Primary"
          items={[
            <ToolbarTitle key="title" title={site.name} subtitle={site.role} />,
            "spacer",
            navItems.map((item) => ({
              ...item,
              pressed: activeTab === item.href.slice(1),
              onSelect: () => focusSection(item.href.slice(1)),
            })),
            <SegmentedControl
              key="theme"
              aria-label="Theme"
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

function TodoNote({ children }: { children: string }) {
  return (
    <Glass className={styles.glassCard}>
      <p className={styles.todoText}>{children}</p>
    </Glass>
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
  const [copyStatus, setCopyStatus] = useState("");
  const [backdropPaused, setBackdropPaused] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveTab((prev) => (prev === id ? prev : id));
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of ["top", "projects", "about", "experience", "contact"]) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  // Pointer-reactive liquid backdrop. Passive listeners only: no
  // preventDefault, no capture, and the layer is pointer-events none, so
  // clicks, taps, and scroll gestures reach controls untouched. Blobs
  // ease away from the pointer (more while pressed or dragging) via the
  // --push-* custom properties consumed by the drift keyframes.
  useEffect(() => {
    if (backdropPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const backdrop = backdropRef.current;
    if (!backdrop) return;
    const blobs = [...backdrop.querySelectorAll<HTMLElement>("[data-blob]")];
    if (blobs.length === 0) return;

    const centers = blobs.map((blob) => ({
      x: blob.offsetLeft + blob.offsetWidth / 2,
      y: blob.offsetTop + blob.offsetHeight / 2,
    }));
    const onResize = () => {
      blobs.forEach((blob, i) => {
        centers[i] = {
          x: blob.offsetLeft + blob.offsetWidth / 2,
          y: blob.offsetTop + blob.offsetHeight / 2,
        };
      });
    };

    const pointer = {
      x: 0,
      y: 0,
      lastX: 0,
      lastY: 0,
      lastT: 0,
      vx: 0,
      vy: 0,
      down: false,
      active: false,
      seenAt: 0,
    };
    const current = blobs.map(() => ({ x: 0, y: 0, s: 1 }));
    let raf = 0;

    const loop = () => {
      const now = performance.now();
      if (pointer.active && now - pointer.seenAt > 2500) pointer.active = false;
      const speed = Math.hypot(pointer.vx, pointer.vy);
      const dragging = pointer.down || speed > 60;
      let settled = true;
      blobs.forEach((blob, i) => {
        let targetX = 0;
        let targetY = 0;
        let targetS = 1;
        if (pointer.active) {
          const dx = centers[i].x - pointer.x;
          const dy = centers[i].y - pointer.y;
          const dist = Math.hypot(dx, dy) + 1;
          const influence = Math.max(0, 1 - dist / 460);
          const strength = influence * influence;
          const push =
            strength * (pointer.down ? 54 : 26) +
            strength * Math.min(speed / 1200, 1) * (dragging ? 22 : 0);
          targetX = (dx / dist) * push;
          targetY = (dy / dist) * push;
          targetS = 1 + strength * (pointer.down ? 0.16 : 0.07);
        }
        const cur = current[i];
        cur.x += (targetX - cur.x) * 0.16;
        cur.y += (targetY - cur.y) * 0.16;
        cur.s += (targetS - cur.s) * 0.16;
        if (
          Math.abs(targetX - cur.x) > 0.05 ||
          Math.abs(targetY - cur.y) > 0.05 ||
          Math.abs(targetS - cur.s) > 0.001
        ) {
          settled = false;
        }
        blob.style.setProperty("--push-x", `${cur.x.toFixed(1)}px`);
        blob.style.setProperty("--push-y", `${cur.y.toFixed(1)}px`);
        blob.style.setProperty("--push-s", cur.s.toFixed(3));
      });
      pointer.vx *= 0.82;
      pointer.vy *= 0.82;
      if (!settled || pointer.active || pointer.down) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const track = (event: PointerEvent) => {
      const now = performance.now();
      if (pointer.lastT > 0) {
        const dt = Math.max(now - pointer.lastT, 1) / 1000;
        pointer.vx = (event.clientX - pointer.lastX) / dt;
        pointer.vy = (event.clientY - pointer.lastY) / dt;
      }
      pointer.lastX = event.clientX;
      pointer.lastY = event.clientY;
      pointer.lastT = now;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      pointer.seenAt = now;
      start();
    };

    const spawnRipple = (clientX: number, clientY: number) => {
      const ripples = backdrop.querySelectorAll(`.${styles.liquidRipple}`);
      if (ripples.length >= 6) ripples[0]?.remove();
      const ripple = document.createElement("span");
      ripple.className = styles.liquidRipple;
      ripple.dataset.ripple = "";
      ripple.style.left = `${clientX}px`;
      ripple.style.top = `${clientY}px`;
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
      backdrop.append(ripple);
      window.setTimeout(() => ripple.remove(), 1100);
    };

    const onDown = (event: PointerEvent) => {
      pointer.down = true;
      track(event);
      spawnRipple(event.clientX, event.clientY);
    };
    const onUp = () => {
      pointer.down = false;
      start();
    };
    const onCancel = () => {
      pointer.down = false;
      pointer.active = false;
      start();
    };

    window.addEventListener("pointermove", track, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onCancel, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("pointermove", track);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [backdropPaused]);

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus(`${label} copied.`);
    } catch {
      setCopyStatus(`Copy failed. Copy this manually: ${text}`);
    }
  };

  const editDraft = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setSubmitted(false);
  };

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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
      `Opening your email app with this message ready to send. If nothing opens, email ${contact.email} directly.`,
    );
    window.location.href = href;
  };

  return (
    <>
      <div
        ref={backdropRef}
        className={styles.liquidBackdrop}
        data-liquid-backdrop=""
        data-paused={backdropPaused || undefined}
        aria-hidden="true"
      >
        <span className={`${styles.liquidBlob} ${styles.blobBlue}`} data-blob="" />
        <span className={`${styles.liquidBlob} ${styles.blobOrange}`} data-blob="" />
        <span className={`${styles.liquidBlob} ${styles.blobPurple}`} data-blob="" />
        <span className={`${styles.liquidBlob} ${styles.blobPink}`} data-blob="" />
        <span className={`${styles.liquidBlob} ${styles.blobGreen}`} data-blob="" />
      </div>
      <a className={styles.skipLink} href="#content">
        Skip to main content
      </a>
      <Header activeTab={activeTab} />
      <div className={styles.tabBarWrap}>
        <TabBar
          aria-label="Sections"
          items={tabItems}
          value={activeTab}
          onValueChange={(value) => {
            setActiveTab(value);
            focusSection(value);
          }}
        />
      </div>
      <main id="content" tabIndex={-1} className={styles.main}>
        <div className={styles.shell}>
          <section
            id="top"
            className={styles.hero}
            data-glisse-backdrop=""
            aria-labelledby="hero-heading"
          >
            <Glass className={styles.heroGlass}>
              <h1 id="hero-heading" tabIndex={-1} className={styles.heroName}>
                {site.name}
              </h1>
              <p className={styles.heroRole}>{site.role}</p>
              <p className={styles.availability}>{site.availability}</p>
              <p className={styles.heroIntro}>{heroIntro}</p>
            </Glass>
            <div className={styles.heroCta}>
              <a
                href="#projects"
                className={styles.heroCtaLink}
                onClick={() => focusSection("projects")}
              >
                <ArrowDownIcon />
                View projects
              </a>
            </div>
          </section>

          <section
            id="projects"
            className={styles.section}
            data-glisse-backdrop=""
            aria-labelledby="projects-heading"
          >
            <h2 id="projects-heading" tabIndex={-1} className={styles.sectionTitle}>
              Projects
            </h2>
            {projects.length === 0 ? (
              <TodoNote>TODO: add projects in src/content.ts.</TodoNote>
            ) : (
              <ol className={styles.projectList}>
                {projects.map((project) => (
                  <li key={project.name} className={styles.project}>
                    <Glass className={`${styles.glassCard} ${styles.projectCard}`}>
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
                                <a
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.inlineLink}
                                  aria-label={`${link.label} for ${project.name} (opens in new tab)`}
                                >
                                  {link.label === "GitHub" ? <GithubIcon /> : null}
                                  {link.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </article>
                    </Glass>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section
            id="about"
            className={styles.section}
            data-glisse-backdrop=""
            aria-labelledby="about-heading"
          >
            <h2 id="about-heading" tabIndex={-1} className={styles.sectionTitle}>
              About
            </h2>
            {bio.map((paragraph) => (
              <p key={paragraph} className={styles.bioParagraph}>
                {paragraph}
              </p>
            ))}
            <Glass className={styles.focusPanel}>
              <ul className={styles.focusList} aria-label="Focus areas">
                {focusAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </Glass>
            <div className={styles.skillGrid}>
              {skillGroups.map((group) => {
                const slug = skillSlug(group.title);
                return (
                  <div key={group.title}>
                    <Glass className={styles.glassCard}>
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
                    </Glass>
                  </div>
                );
              })}
            </div>
          </section>

          <section
            id="experience"
            className={styles.section}
            data-glisse-backdrop=""
            aria-labelledby="experience-heading"
          >
            <h2 id="experience-heading" tabIndex={-1} className={styles.sectionTitle}>
              Experience
            </h2>
            <h3 className={styles.subTitle}>
              <span className={styles.headingIcon} aria-hidden="true">
                <BookIcon />
              </span>
              Education
            </h3>
            <ol className={styles.timeline}>
              {education.map((item) => (
                <li key={item.title} className={styles.timelineItem}>
                  <Glass className={styles.glassCard}>
                    <p className={styles.periodBadge}>{item.period}</p>
                    <h4 className={styles.timelineTitle}>{item.title}</h4>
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
                          <span className="visually-hidden">(opens in new tab)</span>
                        </a>
                      ) : (
                        item.organisation
                      )}
                    </p>
                    {item.location ? (
                      <p className={styles.timelineLocation}>
                        <span className={styles.locationIcon} aria-hidden="true">
                          <MapPinIcon />
                        </span>
                        {item.location}
                      </p>
                    ) : null}
                    <p className={styles.timelineSummary}>{item.summary}</p>
                  </Glass>
                </li>
              ))}
            </ol>
            <h3 className={styles.subTitle}>
              <span className={styles.headingIcon} aria-hidden="true">
                <AwardIcon />
              </span>
              Certifications and learning
            </h3>
            <ul className={styles.certList}>
              {certifications.map((cert) => (
                <li key={cert.name} className={styles.certItem}>
                  <Glass className={`${styles.glassCard} ${styles.compactCard}`}>
                    <h4 className={styles.certName}>{cert.name}</h4>
                    <p className={styles.certDetail}>
                      {`${cert.detail} · ${cert.issuer} · ${cert.status}`}
                    </p>
                  </Glass>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="contact"
            className={styles.section}
            data-glisse-backdrop=""
            aria-labelledby="contact-heading"
          >
            <h2 id="contact-heading" tabIndex={-1} className={styles.sectionTitle}>
              Contact
            </h2>
            <p className={styles.contactNote}>{contact.note}</p>
            <div className={styles.contactGrid}>
              <a href={`mailto:${contact.email}`} className={styles.contactCardLink}>
                <Glass className={`${styles.glassCard} ${styles.contactLinkCard}`}>
                  <span className={styles.contactCardIcon} aria-hidden="true">
                    <MailIcon />
                  </span>
                  <span className={styles.contactCardBody}>
                    <span className={styles.contactCardTitle}>Email</span>
                    <span className={styles.contactCardValue}>{contact.email}</span>
                  </span>
                </Glass>
              </a>
              {contact.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactCardLink}
                >
                  <Glass className={`${styles.glassCard} ${styles.contactLinkCard}`}>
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
                  </Glass>
                </a>
              ))}
            </div>
            <div className={styles.contactActions}>
              <Button
                variant="filled"
                size="lg"
                onClick={() => {
                  setMessageStatus("");
                  setMessageOpen(true);
                }}
              >
                Send a message
              </Button>
              <Button
                size="lg"
                onClick={() => {
                  void copyText(contact.email, "Email address");
                }}
              >
                Copy email
              </Button>
              <Button
                size="lg"
                onClick={() => {
                  void copyText(
                    `${window.location.origin}${window.location.pathname}#contact`,
                    "Link to contact section",
                  );
                }}
              >
                Copy link
              </Button>
            </div>
            <p role="status" className={copyStatus ? styles.copyStatus : "visually-hidden"}>
              {copyStatus}
            </p>
          </section>
        </div>
      </main>

      <div className={styles.shell}>
        <footer className={styles.footer}>
          <Glass className={styles.footerCard}>
            <div className={styles.footerGrid}>
              <div>
                <h2 className={styles.footerName}>{site.name}</h2>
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
                    <a href="#projects" onClick={() => focusSection("projects")}>
                      Projects
                    </a>
                  </li>
                  <li>
                    <a href="#about" onClick={() => focusSection("about")}>
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#experience" onClick={() => focusSection("experience")}>
                      Experience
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
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={styles.footerBottom}>
              <p>{`© ${site.copyrightYear} ${site.name}. All rights reserved.`}</p>
              <p>Built with React, Vite, and Glisse.</p>
              <Button
                size="lg"
                className={styles.motionToggle}
                onClick={() => setBackdropPaused((paused) => !paused)}
              >
                {backdropPaused ? "Play background motion" : "Pause background motion"}
              </Button>
              <a
                href="#top"
                className={styles.backTop}
                aria-label="Back to top"
                onClick={() => focusSection("top")}
              >
                <ArrowUpIcon />
              </a>
            </div>
          </Glass>
        </footer>
      </div>

      <Modal
        open={messageOpen}
        onOpenChange={setMessageOpen}
        title="Send a message"
        footer={
          <div className={styles.modalFooter}>
            <p role="status" className={messageStatus ? styles.formStatus : "visually-hidden"}>
              {messageStatus}
            </p>
            <Button variant="filled" type="submit" form="contact-form" disabled={submitted}>
              Compose email
            </Button>
          </div>
        }
      >
        <form id="contact-form" onSubmit={submitMessage}>
          <p className={styles.modalIntro}>
            {`This opens your email app with the message addressed to ${contact.email}. Fields marked * are required.`}
          </p>
          <label className={styles.formField}>
            <span>
              Name{" "}
              <span className={styles.requiredMark} aria-hidden="true">
                *
              </span>
            </span>
            <Input
              name="name"
              aria-label="Name"
              autoComplete="name"
              value={draftName}
              onValueChange={editDraft(setDraftName)}
              required
            />
          </label>
          <label className={styles.formField}>
            <span>
              Email{" "}
              <span className={styles.requiredMark} aria-hidden="true">
                *
              </span>
            </span>
            <Input
              name="email"
              type="email"
              inputMode="email"
              spellCheck={false}
              aria-label="Email"
              autoComplete="email"
              value={draftEmail}
              onValueChange={editDraft(setDraftEmail)}
              required
            />
          </label>
          <label className={styles.formField}>
            <span>Topic</span>
            <Select
              name="topic"
              aria-label="Topic"
              items={topicItems}
              value={topic}
              onValueChange={(value) => {
                setTopic(value);
                setSubmitted(false);
              }}
            />
          </label>
          <label className={styles.formField}>
            <span>
              Subject{" "}
              <span className={styles.requiredMark} aria-hidden="true">
                *
              </span>
            </span>
            <Input
              name="subject"
              aria-label="Subject"
              maxLength={MAX_SUBJECT_LENGTH}
              aria-describedby="subject-hint"
              value={draftSubject}
              onValueChange={editDraft(setDraftSubject)}
              required
            />
          </label>
          <p id="subject-hint" className={styles.fieldHint}>
            {`Up to ${MAX_SUBJECT_LENGTH} characters.`}
          </p>
          <label className={styles.formField}>
            <span>
              Message{" "}
              <span className={styles.requiredMark} aria-hidden="true">
                *
              </span>
            </span>
            <textarea
              name="message"
              className={styles.textarea}
              rows={6}
              maxLength={MAX_MESSAGE_LENGTH}
              aria-describedby="message-hint"
              value={draftMessage}
              onChange={(event) => editDraft(setDraftMessage)(event.target.value)}
              required
            />
          </label>
          <p id="message-hint" className={styles.fieldHint}>
            {`Keep it under ${MAX_MESSAGE_LENGTH} characters so nothing gets cut off.`}
          </p>
        </form>
      </Modal>
    </>
  );
}
