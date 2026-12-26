import portraitUrl from "../assets/mahesh-portrait.webp";
import portrait256Url from "../assets/mahesh-portrait-256.webp";
import portrait384Url from "../assets/mahesh-portrait-384.webp";
import portrait512Url from "../assets/mahesh-portrait-512.webp";
import portrait672Url from "../assets/mahesh-portrait-672.webp";

export interface ProjectImage {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  problem: string;
  role: string;
  stack: string[];
  result: string;
  links: ProjectLink[];
  image?: ProjectImage;
}

export interface SkillGroup {
  title: string;
  icon: "code" | "globe" | "cloud" | "server" | "branch" | "monitor" | "layers" | "shield";
  items: string[];
}

export interface EducationItem {
  title: string;
  organisation: string;
  period: string;
  location: string;
  summary: string;
  website?: string;
}

export interface ExperienceItem {
  title: string;
  organisation: string;
  period: string;
  location?: string;
  locationHref?: string;
  website?: string;
  description?: string;
  duties?: string[];
  skills?: string[];
  summary?: string;
}

export interface CertificationItem {
  name: string;
  detail: string;
  issuer: string;
  status: string;
}

export interface ContactLink {
  label: string;
  href: string;
}

/**
 * Content sourced from https://maheshsyangtan.com.np/ (supplied by the site
 * owner). Keep facts to what is listed there; add new facts only when they
 * are real. The source site's zeroed counters (CTF challenges, vulnerabilities
 * found, years of learning), its dead "#" write-up links, and its resume.pdf
 * link (no file supplied here) were deliberately left out. On 2026-12-08 the
 * owner corrected exaggerated claims from that source: he is a student who
 * is learning and practicing, so professional-engagement wording and
 * unverified metrics were removed in favour of practice-project framing.
 */
export const site = {
  name: "Mahesh Syangtan",
  role: "Cybersecurity, Artist, Teacher",
  availability: "Open to internships and learning opportunities",
  // Fixed value (not computed at render) so the prerendered HTML is stable.
  // Update it each January.
  copyrightYear: 2026,
  // Site designed and built by Bisu Ghalan; credited in the footer only,
  // kept small so the spotlight stays on Mahesh.
  credit: "Bisu Ghalan",
  creditHref: "https://bisu.com.np/",
  title: "Mahesh Syangtan | Cybersecurity Student in Kathmandu, Nepal",
  description:
    "Mahesh Syangtan is a Kathmandu-based cybersecurity student learning penetration testing, app security, cloud security, and GRC through labs and practice projects.",
  // Production URL (Cloudflare Pages custom domain).
  siteUrl: "https://maheshsyangtan.com.np",
  ogImage: "/og.jpg",
  // public/og.jpg is a 1200x630 JPEG (verified against the file).
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: "image/jpeg",
  portrait: portraitUrl,
  // Displayed at clamp(8rem, 28vw, 14rem) CSS px (see .heroPortrait), so
  // sizes mirrors that clamp: 128px floor, 28vw mid-range, 224px cap.
  portraitSrcSet: `${portrait256Url} 256w, ${portrait384Url} 384w, ${portrait512Url} 512w, ${portrait672Url} 672w, ${portraitUrl} 800w`,
  portraitSizes: "(max-width: 457px) 128px, (max-width: 800px) 28vw, 224px",
  portraitAlt: "Portrait of Mahesh Syangtan",
  portraitWidth: 800,
  portraitHeight: 800,
  language: "en",
  // Open Graph locale: English as used in Nepal (.com.np domain, Kathmandu).
  locale: "en_NP",
};

// Buddha quotes rotating in the hero card (owner-chosen, widely attributed).
// Rotation timing lives in App.tsx; reduced motion shows the first quote.
export const heroQuotes: { text: string; attribution: string }[] = [
  { text: "The mind is everything. What you think you become.", attribution: "Buddha" },
  { text: "Peace comes from within. Do not seek it without.", attribution: "Buddha" },
  {
    text: "Three things cannot be long hidden: the sun, the moon, and the truth.",
    attribution: "Buddha",
  },
  { text: "What we think, we become.", attribution: "Buddha" },
  { text: "No one saves us but ourselves. No one can and no one may.", attribution: "Buddha" },
];

export const bio: string[] = [
  "I’m Mahesh Syangtan, a cybersecurity student in Kathmandu, Nepal, pursuing a BCS.CSNT (Hons) degree while building hands-on fundamentals through labs and small practice projects.",
  "I learn by doing — setting up lab environments, trying security tools, and building small projects to understand how attacks and defenses work in practice.",
  "Away from the labs, I’m a trained barista with a love for coffee, and I spend time on arts and sketching.",
];

export const aboutFacts: { label: string; value: string }[] = [
  { label: "Location", value: "Kathmandu, Nepal" },
  { label: "Degree", value: "BCS.CSNT (Hons), Lincoln International College" },
  { label: "Focus", value: "Offensive & defensive security, cloud security, GRC" },
  { label: "Looking for", value: "Internships and collaboration" },
];

export interface Hobby {
  label: string;
  icon: "palette" | "coffee" | "sketch" | "drive" | "ride" | "swim" | "explore";
}

export const hobbies: Hobby[] = [
  { label: "Arts", icon: "palette" },
  { label: "Coffee", icon: "coffee" },
  { label: "Sketching", icon: "sketch" },
  { label: "Driving", icon: "drive" },
  { label: "Riding", icon: "ride" },
  { label: "Swimming", icon: "swim" },
  { label: "Exploring", icon: "explore" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "code",
    items: ["Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Web Development",
    icon: "globe",
    items: ["HTML", "CSS", "Node.js", "Bun"],
  },
  {
    title: "Cloud",
    icon: "cloud",
    items: ["Cloudflare"],
  },
  {
    title: "Backend",
    icon: "server",
    items: ["Supabase"],
  },
  {
    title: "Version Control",
    icon: "branch",
    items: ["Git", "GitHub"],
  },
  {
    title: "Operating Systems",
    icon: "monitor",
    items: ["macOS", "Windows 11", "Kali Linux", "Windows Server 2019"],
  },
  {
    title: "Virtualization",
    icon: "layers",
    items: ["VMware", "UTM"],
  },
  {
    title: "Security Tools",
    icon: "shield",
    items: ["Nmap"],
  },
];

// Live demo links supplied by the owner. Repository links point at the
// owner's public GitHub repos (OpsPilot AI repo not yet supplied).
export const projects: Project[] = [
  {
    name: "OpsPilot AI",
    problem:
      "Small businesses can see their numbers in tools, yet still have to work out what changed and what to do next.",
    role: "Built the workspace, dashboard, and advisor flow.",
    stack: ["React", "Next.js", "Bun", "Supabase", "PostgreSQL"],
    result:
      "Records income and expenses into a dashboard that explains changes in plain language, turns findings into suggestions the owner can approve, edit, or dismiss, and exports reports as CSV.",
    links: [{ label: "Live demo", href: "https://ops-pilot-ai.lanamahesh128.workers.dev/" }],
  },
  {
    name: "Discover Nepal",
    problem:
      "People planning a Nepal trip have to piece together history, places, routes, and practical details from many sources.",
    role: "Built the 17-section cinematic site, the 3D peak inspector, and the trip planner.",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Three.js",
      "GSAP",
      "Framer Motion",
      "Lenis",
    ],
    result:
      "A scroll-driven guide from Everest to Chitwan: history timeline, UNESCO sites, a 3D Himalayan peak inspector, trekking and festival guides, food and wildlife sections, a seasonal travel matrix, and a trip planner that builds day-by-day itineraries from duration, style, season, and budget.",
    links: [
      { label: "GitHub", href: "https://github.com/MaheshSyangtan/tourism" },
      { label: "Live demo", href: "https://tourism.lanamahesh128.workers.dev/" },
    ],
  },
];

export const education: EducationItem[] = [
  {
    title: "BCS.CSNT (Hons) in Computer Science, Cyber Security & Network Technology",
    organisation: "Lincoln International College",
    website:
      "https://licnepal.edu.np/course/bachelor-of-computer-science-cyber-security-network-technology-bcs-csnt/",
    period: "Nov 2025 – Present",
    location: "Kathmandu, Nepal",
    summary:
      "Computer science focused on cyber security and network technology, covering programming, secure network design, encryption, intrusion detection, ethical hacking, and cyber security law.",
  },
  {
    title: "Higher Secondary Education (+2 Science)",
    organisation: "Sanothimi Campus",
    period: "2022 – 2024",
    location: "Bhaktapur, Nepal",
    summary:
      "Completed higher secondary education with a focus on science before transitioning to a computer science pathway.",
  },
];

export const experience: ExperienceItem[] = [
  {
    title: "Barista",
    organisation: "Arabica Coffee",
    period: "2 months",
    location: "Durbarmarg, Kathmandu",
    locationHref: "https://share.google/azFXTwRBerwainroL",
    website: "https://arabicacoffee.com.np/",
    description: "Trained barista who loves making and enjoying coffee.",
    duties: ["Making coffee"],
    skills: [
      "Espresso drinks",
      "Milk steaming",
      "Brewing methods",
      "Latte art",
      "Customer service",
      "Cash handling",
      "Equipment cleaning",
      "Teamwork",
    ],
  },
  {
    title: "Arts & Craft Teacher",
    organisation: "School",
    period: "1 year",
    description: "Arts and sketches.",
    duties: ["Teaching arts and crafts"],
    skills: [
      "Arts",
      "Sketching",
      "Drawing",
      "Painting",
      "Paper craft",
      "Clay modelling",
      "Lesson planning",
      "Classroom management",
      "Student mentoring",
      "Activity supervision",
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "TryHackMe",
    detail: "Hands-on security labs",
    issuer: "Online learning platform",
    status: "2025 – Present",
  },
  {
    name: "Hack The Box",
    detail: "Active practitioner",
    issuer: "Online learning platform",
    status: "2026 – Present",
  },
];

export const contact = {
  email: "lanamahesh128@gmail.com",
  note: "I'm a student learning cybersecurity, so my inbox is open for internships, collaboration, questions, or just to talk shop.",
  links: [
    { label: "GitHub", href: "https://github.com/MaheshSyangtan" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mahesh-syangtan-34989441a/" },
  ] as ContactLink[],
};
