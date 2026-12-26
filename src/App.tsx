import type { ReactNode } from "react";
import styles from "./App.module.css";
import {
  aboutFacts,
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
import { MAX_MESSAGE_LENGTH, MAX_SUBJECT_LENGTH } from "./mailto.ts";

function StrokeIcon({ children }: { children: ReactNode }) {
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

function Header() {
  return (
    <header className={styles.headerWrap}>
      <nav aria-label="Primary" className={styles.toolbar}>
        <a href="#top" className={styles.brandLink} aria-label={`${site.name} — back to top`}>
          {site.name}
        </a>
        <span className={styles.toolbarSpacer} aria-hidden="true" />
        <div className={styles.navGroup}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={styles.navItem}>
              {item.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          id="theme-toggle"
          className={`${styles.btn} ${styles.themeToggle}`}
          aria-label="Switch to dark theme"
        >
          <MoonIcon />
        </button>
      </nav>
    </header>
  );
}

function SectionTabBar() {
  return (
    <div className={styles.tabBarWrap}>
      <nav aria-label="Sections" className={styles.tabBar}>
        <span className={styles.tabIndicator} aria-hidden="true" />
        {tabItems.map((item) => (
          <a
            key={item.value}
            href={item.href}
            className={styles.tab}
            aria-current={item.value === "top" ? "page" : undefined}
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

function HeroQuoteCard() {
  const quote = heroQuotes[0]!;
  return (
    <div className={styles.quoteCard}>
      <blockquote className={styles.heroQuote} aria-hidden="true">
        <p>{`“${quote.text}”`}</p>
      </blockquote>
      <footer className={styles.heroQuoteAttribution}>{`— ${quote.attribution}`}</footer>
      <blockquote className="visually-hidden" aria-live="off">
        <p>{`“${quote.text}”`}</p>
      </blockquote>
    </div>
  );
}

export default function App() {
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
              <a href="#projects" className={styles.heroCtaLink}>
                <FolderIcon />
                Projects
              </a>
              <a href="#contact" className={styles.heroCtaLink}>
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
              <div className={styles.aboutGrid}>
                <div className={`${styles.flatCard} ${styles.aboutBio}`}>
                  <h3 className={styles.stackLabel}>Background</h3>
                  {bio.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={
                        index === 0
                          ? `${styles.bioParagraph} ${styles.bioLead}`
                          : styles.bioParagraph
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className={`${styles.flatCard} ${styles.aboutFactsCard}`}>
                  <h3 className={styles.stackLabel}>At a glance</h3>
                  <dl className={styles.factList}>
                    {aboutFacts.map((fact) => (
                      <div key={fact.label} className={styles.factItem}>
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <div className={`${styles.flatCard} ${styles.hobbiesCard}`}>
                <h3 className={styles.stackLabel} id="hobbies-heading">
                  Outside the labs
                </h3>
                <ul className={styles.focusList} aria-labelledby="hobbies-heading">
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
                  id="open-message"
                  className={`${styles.btn} ${styles.btnFilled}`}
                >
                  Send a message
                </button>
                <button type="button" id="copy-email" className={styles.btn}>
                  Copy email
                </button>
                <button type="button" id="copy-link" className={styles.btn}>
                  Copy link
                </button>
              </div>
              <output id="copy-status" className="visually-hidden" />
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
                    <a href="#top">Home</a>
                  </li>
                  <li>
                    <a href="#about">About</a>
                  </li>
                  <li>
                    <a href="#tech-stack">Tech Stack</a>
                  </li>
                  <li>
                    <a href="#projects">Projects</a>
                  </li>
                  <li>
                    <a href="#education">Education</a>
                  </li>
                  <li>
                    <a href="#experience">Experience</a>
                  </li>
                  <li>
                    <a href="#certifications">Certifications</a>
                  </li>
                  <li>
                    <a href="#contact">Contact</a>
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
              <a href="#top" className={styles.backTop} aria-label="Back to top">
                <ArrowUpIcon />
              </a>
            </div>
          </div>
        </footer>
      </div>

      <dialog id="message-dialog" className={styles.modalDialog} aria-labelledby="message-title">
        <div className={styles.modalBar}>
          <h2 id="message-title" className={styles.modalTitle}>
            Send a message
          </h2>
          <button type="button" className={styles.modalClose} aria-label="Close dialog">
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
          <form id="contact-form" className={styles.contactForm} noValidate>
            <p className={styles.modalIntro}>
              {`This opens your email app with the message addressed to ${contact.email}. Fields marked * are required.`}
            </p>
            <div className={styles.formField}>
              <label htmlFor="contact-name" className={styles.requiredLabel}>
                Name
              </label>
              <input
                id="contact-name"
                className={styles.fieldControl}
                name="name"
                aria-invalid={false}
                autoComplete="name"
                required
              />
            </div>
            <div className={styles.formField}>
              <label htmlFor="contact-email" className={styles.requiredLabel}>
                Email
              </label>
              <input
                id="contact-email"
                className={styles.fieldControl}
                name="email"
                type="email"
                inputMode="email"
                spellCheck={false}
                aria-invalid={false}
                autoComplete="email"
                required
              />
            </div>
            <div className={styles.formField}>
              <label htmlFor="contact-topic">Topic</label>
              <select
                id="contact-topic"
                className={`${styles.fieldControl} ${styles.selectControl}`}
                name="topic"
                defaultValue={topicItems[0]?.value}
              >
                {topicItems.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
            <div className={styles.formField}>
              <label htmlFor="contact-subject" className={styles.requiredLabel}>
                Subject
              </label>
              <input
                id="contact-subject"
                className={styles.fieldControl}
                name="subject"
                aria-invalid={false}
                maxLength={MAX_SUBJECT_LENGTH}
                aria-describedby="subject-hint"
                required
              />
            </div>
            <p id="subject-hint" className={`${styles.fieldHint} ${styles.subjectHint}`}>
              {`Up to ${MAX_SUBJECT_LENGTH} characters.`}
            </p>
            <div className={styles.formField}>
              <label htmlFor="contact-message" className={styles.requiredLabel}>
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className={styles.textarea}
                rows={6}
                maxLength={MAX_MESSAGE_LENGTH}
                aria-invalid={false}
                aria-describedby="message-hint"
                required
              />
            </div>
            <p id="message-hint" className={styles.fieldHint}>
              {`Keep it under ${MAX_MESSAGE_LENGTH} characters so nothing gets cut off.`}
            </p>
          </form>
        </div>
        <div className={styles.modalFooter}>
          <output id="message-status" tabIndex={-1} className="visually-hidden" />
          <button type="button" id="copy-message" className={styles.btn} hidden>
            Copy message
          </button>
          <button type="submit" form="contact-form" className={`${styles.btn} ${styles.btnFilled}`}>
            Compose email
          </button>
        </div>
      </dialog>

      <dialog
        id="leave-dialog"
        className={styles.modalDialog}
        aria-labelledby="leave-title"
        aria-describedby="leave-text"
      >
        <div className={styles.modalBar}>
          <h2 id="leave-title" className={styles.modalTitle}>
            Leave this site?
          </h2>
        </div>
        <div className={styles.modalScroll}>
          <p id="leave-text" className={styles.modalIntro} />
        </div>
        <div className={`${styles.modalFooter} ${styles.confirmFooter}`}>
          <button type="button" id="leave-cancel" className={styles.btn}>
            Cancel
          </button>
          <button type="button" id="leave-proceed" className={`${styles.btn} ${styles.btnFilled}`}>
            Proceed
          </button>
        </div>
      </dialog>
    </>
  );
}
