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
  // Assumed production URL for this site. Change before deploying anywhere else.
  siteUrl: "https://maheshsyangtan.com.np",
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
    title: "Offensive Security",
    summary: "Learning red team and penetration testing",
    items: [
      "Kali Linux",
      "Metasploit",
      "Burp Suite",
      "Wireshark",
      "Nmap / Nessus",
      "SQLMap",
      "John the Ripper",
      "Cobalt Strike",
      "OWASP Top 10",
    ],
  },
  {
    title: "Defensive Security",
    summary: "Learning blue team and incident response",
    items: [
      "Splunk SIEM",
      "Elastic Stack",
      "CrowdStrike",
      "Snort / Suricata",
      "Incident Response",
      "Digital Forensics",
      "Threat Intelligence",
      "MITRE ATT&CK",
      "Vulnerability Management",
    ],
  },
  {
    title: "Cloud and DevSecOps",
    summary: "Learning infrastructure and pipeline security",
    items: [
      "AWS Security",
      "Azure Sentinel",
      "Docker / Kubernetes",
      "Terraform",
      "CI/CD Security",
      "IAM / Zero Trust",
      "CSPM Tools",
      "Secrets Management",
      "SBOM Analysis",
    ],
  },
  {
    title: "Programming and Scripting",
    summary: "Automation and tool-development practice",
    items: [
      "Web Designing",
      "Python",
      "Bash / Zsh",
      "PowerShell",
      "Go",
      "JavaScript",
      "Regex",
      "YARA Rules",
      "Sigma Rules",
      "SQL",
    ],
  },
];

// The source site linked GitHub repos for these projects, but all three URLs
// returned 404 when checked on 2026-12-08 (private or moved), so no project
// links are rendered until public URLs exist. The GitHub profile link works.
export const projects: Project[] = [
  {
    name: "Automated Threat Hunting Script",
    problem:
      "I wanted a practice project for collecting threat indicators and correlating security events, without manually repeating the same steps.",
    role: "Built as a practice project while learning threat hunting automation.",
    stack: ["Python", "Splunk API", "STIX/TAXII", "REST APIs", "Threat Intelligence"],
    result:
      "Connects OSINT-style indicators to Splunk through its REST API and drafts structured incident-response reports for the collected events.",
    links: [],
  },
  {
    name: "Network Vulnerability Assessment Practice",
    problem: "I wanted to practice a full internal-network assessment in a lab setting.",
    role: "Practiced an internal network penetration test in a lab environment.",
    stack: ["Nmap", "Nessus", "Metasploit", "BloodHound", "Active Directory"],
    result:
      "Practiced finding common issues such as Kerberoasting paths and unpatched CVEs, and wrote up remediation steps for each finding.",
    links: [],
  },
  {
    name: "Cloud Security Posture Dashboard",
    problem: "I wanted to practice checking AWS misconfigurations in one place.",
    role: "Built as a practice project while learning cloud security.",
    stack: ["Python", "AWS", "Boto3", "IAM", "CloudTrail", "Terraform"],
    result:
      "Prototype dashboard that checks S3 ACLs, IAM privilege escalation paths, CloudTrail gaps, and Security Group settings with Boto3, and presents risk-scored findings in a web UI.",
    links: [],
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
