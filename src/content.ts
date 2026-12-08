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
 * link (no file supplied here) were deliberately left out.
 */
export const site = {
  name: "Mahesh Syangtan",
  role: "Cybersecurity",
  availability: "Available for opportunities",
  // Fixed value (not computed at render) so prerendered HTML and hydration
  // always agree. Update it each January.
  copyrightYear: 2026,
  title: "Mahesh Syangtan | Cybersecurity",
  description:
    "Mahesh Syangtan is a cybersecurity professional focused on penetration testing, application security, cloud security, and GRC.",
  // Assumed production URL for this site. Change before deploying anywhere else.
  siteUrl: "https://maheshsyangtan.com.np",
  // TODO: add an absolute or site-relative Open Graph image path when one exists.
  ogImage: "",
  language: "en",
};

export const heroIntro =
  "Passionate about penetration testing, application security, and governance, risk and compliance (GRC). Building resilient defenses from the ground up. Securing architecture. Defending data.";

export const bio: string[] = [
  "I'm a cybersecurity professional with a drive to stay ahead of evolving threats. My work spans the full security lifecycle, from proactive red-team engagements and vulnerability research to blue-team detection pipelines and governance frameworks.",
  "I believe the best defenders think like attackers. Whether hunting advanced persistent threats, hardening cloud infrastructure, or aligning teams with compliance frameworks, I bring structured thinking and technical depth to every engagement.",
];

export const focusAreas: string[] = [
  "Threat Hunter",
  "Red Teamer",
  "Blue Teamer",
  "Cloud Security",
  "GRC Specialist",
  "Bug Hunter",
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Offensive Security",
    summary: "Red team and penetration testing",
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
    summary: "Blue team and incident response",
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
    summary: "Infrastructure and pipeline security",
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
    summary: "Automation and tool development",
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
      "Threat hunting meant manually ingesting OSINT indicators, correlating events in Splunk, and writing up incident reports by hand.",
    role: "Built the threat hunting automation framework.",
    stack: ["Python", "Splunk API", "STIX/TAXII", "REST APIs", "Threat Intelligence"],
    result:
      "Reduced manual analysis time by 70% by correlating events in Splunk via REST API and auto-generating structured incident response reports.",
    links: [],
  },
  {
    name: "Network Vulnerability Assessment",
    problem: "A mid-size enterprise needed a full-scope internal network penetration test.",
    role: "Conducted the internal network penetration test.",
    stack: ["Nmap", "Nessus", "Metasploit", "BloodHound", "Active Directory"],
    result:
      "Identified 14 critical misconfigurations, including Kerberoasting, Pass-the-Hash paths, and unpatched CVEs, with actionable remediation guidance.",
    links: [],
  },
  {
    name: "Cloud Security Posture Dashboard",
    problem:
      "AWS misconfigurations across S3, IAM, CloudTrail, and Security Groups needed one risk-scored view.",
    role: "Built the real-time AWS security posture dashboard.",
    stack: ["Python", "AWS", "Boto3", "IAM", "CloudTrail", "Terraform"],
    result:
      "Outputs risk-scored findings to a web UI covering S3 ACLs, IAM privilege escalation paths, CloudTrail gaps, and Security Group misconfigurations.",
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
      "A 4-year, 8-semester (126 credit hours) undergraduate program blending core computing with hands-on networking and cybersecurity: programming, system administration, network protocols, secure network design, encryption, intrusion detection, ethical hacking, and cyber risk management, including Cyber Security Legal Issues & Policy Analysis, plus final-year project and industrial training.",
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
  note: "Have a security challenge, a collaboration idea, or just want to talk shop? My inbox is always open.",
  links: [
    { label: "GitHub", href: "https://github.com/MaheshSyangtan" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mahesh-syangtan-34989441a/" },
  ] as ContactLink[],
};
