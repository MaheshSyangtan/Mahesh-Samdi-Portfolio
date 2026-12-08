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
  summary: string;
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
  role: "Cybersecurity Student",
  availability: "Open to internships and learning opportunities",
  // Fixed value (not computed at render) so prerendered HTML and hydration
  // always agree. Update it each January.
  copyrightYear: 2026,
  title: "Mahesh Syangtan | Cybersecurity Student",
  description:
    "Mahesh Syangtan is a cybersecurity student learning penetration testing, application security, cloud security, and GRC through study, labs, and practice projects.",
  // Production URL (Cloudflare Pages). Update if a custom domain is attached.
  siteUrl: "https://mahesh-portfolio-4rt.pages.dev",
  // TODO: add an absolute or site-relative Open Graph image path when one exists.
  ogImage: "",
  language: "en",
};

export const heroIntro =
  "A student learning and practicing penetration testing, application security, and governance, risk and compliance (GRC), while pursuing a bachelor's degree in computer science, cyber security, and network technology.";

export const bio: string[] = [
  "I'm a cybersecurity student learning through my BCS.CSNT degree, hands-on labs, and practice projects. I'm building foundations across offensive and defensive security, cloud security, and GRC, one lab and project at a time.",
  "I learn by practicing: setting up labs, trying security tools, and building small projects to understand how attacks and defenses actually work. I'm looking for chances to keep learning and gain real-world experience through internships and collaboration.",
];

export const focusAreas: string[] = [
  "Threat Hunting",
  "Penetration Testing",
  "Blue Team",
  "Cloud Security",
  "GRC",
  "Application Security",
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    summary: "Languages I write code in",
    items: ["Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Web Development",
    summary: "Markup, styles, and runtimes for building websites",
    items: ["HTML", "CSS", "Node.js", "Bun"],
  },
  {
    title: "Cloud and Backend",
    summary: "Services I build on",
    items: ["Supabase", "Cloudflare"],
  },
  {
    title: "Version Control",
    summary: "Saving and sharing code",
    items: ["Git", "GitHub"],
  },
  {
    title: "Operating Systems",
    summary: "Systems I use and practice on",
    items: ["macOS", "Windows 11", "Kali Linux", "Windows Server 2019"],
  },
  {
    title: "Virtualization",
    summary: "Virtual machines I run",
    items: ["VMware", "UTM"],
  },
  {
    title: "Security Tools",
    summary: "Tools I use for learning and practice",
    items: ["Nmap"],
  },
];

// Live demo links supplied by the owner on 2026-12-08. No repository links
// are listed because no public repo URLs were supplied for these projects.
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
    role: "Built the interactive site and trip planner.",
    stack: ["Cloudflare Workers"],
    result:
      "An interactive guide covering Nepal's history, UNESCO heritage, Himalayan peaks and trekking routes, festivals, food, and wildlife, with a custom trip planner.",
    links: [{ label: "Live demo", href: "https://tourism.lanamahesh128.workers.dev/" }],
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

export const certifications: CertificationItem[] = [
  {
    name: "eJPT",
    detail: "eLearnSecurity Junior Penetration Tester",
    issuer: "INE / eLearnSecurity",
    status: "In progress",
  },
  {
    name: "CompTIA Security+",
    detail: "Security+ certification",
    issuer: "CompTIA",
    status: "In progress",
  },
  {
    name: "TryHackMe",
    detail: "Top 10% ranking",
    issuer: "TryHackMe",
    status: "2022 – Present, active",
  },
  {
    name: "Hack The Box",
    detail: "Active practitioner",
    issuer: "Hack The Box",
    status: "2022 – Present, active",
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
