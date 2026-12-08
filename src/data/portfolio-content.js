/**
 * Portfolio Content Data — Piyush Kumawat
 * Centralized, structured single source of truth for portfolio copy and links.
 */

export const personalInfo = {
  name: 'Piyush Kumawat',
  perchedName: 'Piyush Kumawat',
  mobilePerchedName: 'Piyush',
  headlinePrefix: 'Engineering systems from the ground up to understand how they',
  headlineAccent: 'break',
  subtitle: 'Offensive Security & Penetration Testing',
  bio: 'Final-year CSE student focused on offensive security and penetration testing — building systems hands-on to see how they get compromised. Deepening networking via Cisco Packet Tracer and offensive practice across HackTheBox and TryHackMe labs toward HTB CPTS. Open to pentesting internships in web app security, Active Directory, and internal network assessments.',
  resumeUrl: '/resume.pdf',
  resumeLabel: 'Resume',
  resumeDownloadName: 'Piyush_Kumawat_Resume.pdf',
};

export const education = {
  degree: 'Bachelor of Technology — Computer Science & Engineering',
  institution: 'Parul University, Vadodara',
  period: '2023 – 2027',
  coursework: ['Computer Networks', 'Operating Systems', 'Information & Network Security'],
};

export const certifications = [
  {
    title: 'Computer Networks and Internet Protocol',
    issuer: 'NPTEL, IIT Kharagpur',
    year: '2025',
    url: '/Computer%20Networks%20And%20Internet%20Protocol.pdf',
  },
  {
    title: 'Oracle Cloud Infrastructure Certified Architect Associate',
    issuer: 'Oracle',
    year: '2026',
    url: '/OCI%20Architect%20Associate.pdf',
  },
  {
    title: 'Oracle Certified Professional: Java SE 17 Developer',
    issuer: 'Oracle',
    year: '2025',
    url: '/JAVA_SE17.pdf',
  },
];

export const featuredProjects = [
  {
    id: 'hashtrace',
    title: 'HashTrace',
    iconType: 'terminal',
    subtitle:
      'Password analyzer scoring real-world crackability via entropy, 14M+ RockYou matching, and HIBP k-anonymity.',
    tags: ['Python', 'HIBP API', 'RockYou'],
    url: 'https://github.com/Wizard1803/HashTrace',
  },
  {
    id: 'wraith',
    title: 'Wraith',
    iconType: 'shield',
    subtitle:
      'Async offensive framework targeting OWASP API Top 10 across BOLA, mass assignment, and shadow endpoints.',
    tags: ['Python', 'httpx', 'Docker'],
    url: 'https://github.com/Wizard1803/Wraith',
  },
];

export const hashnodeWriteups = [
  {
    id: 'hashtrace-blog',
    title: 'HashTrace — Looking at Password Security Like an Attacker',
    subtitle: 'Hashnode · Password Security & Tooling Write-up',
    abstract:
      'Why normal password meters lie, how HashTrace works, and what I learned building it.',
    url: 'https://piyushblogss.hashnode.dev/hashtrace',
  },
  {
    id: 'htb-tier-0',
    title: 'HackTheBox — Starting Point Tier 0 Walkthrough',
    subtitle: 'Hashnode · Penetration Testing Write-up',
    abstract:
      'Published walkthrough on Hashnode documenting the HackTheBox Starting Point Tier 0 challenge path.',
    url: 'https://piyushblogss.hashnode.dev/htb-starting-point-tier-0',
  },
];

export const handsOnPractice = [
  {
    id: 'tryhackme',
    title: 'TryHackMe',
    badge: 'Top 2%',
    description:
      'Completed Cyber Security 101 and Jr. Penetration Tester paths across web exploitation, service enumeration, and Linux/Windows fundamentals.',
    url: 'https://tryhackme.com/p/amritkumawat1803',
    ariaLabel: 'View TryHackMe profile',
  },
  {
    id: 'hackthebox',
    title: 'HackTheBox',
    badge: null,
    description:
      'Actively solving beginner-to-intermediate machines focused on reconnaissance, web exploitation, and privilege escalation.',
    url: 'https://profile.hackthebox.com/profile/019ef552-003a-723c-8450-4897c503a6af',
    ariaLabel: 'View HackTheBox profile',
  },
  {
    id: 'deloitte-forage',
    title: 'Deloitte Australia Cyber Job Sim',
    badge: 'Forage',
    description:
      'Investigated web server logs to identify anomalous traffic patterns and potential threats.',
    url: '/deloitte%20cyber%20simulation.pdf',
    ariaLabel: 'View Deloitte Australia Cyber Job Simulation certificate',
  },
  {
    id: 'cisco-packet-tracer',
    title: 'Cisco Packet Tracer Labs',
    badge: null,
    description:
      'Designed and simulated multi-VLAN network topologies covering CIDR/VLSM subnetting, 802.1Q trunking, and static/inter-VLAN routing.',
    url: null,
  },
];

export const capabilities = [
  {
    category: 'Offensive Security',
    skills: [
      'Web App Security',
      'Vulnerability Assessment',
      'Port & Service Recon',
      'Password & Hash Analysis',
    ],
  },
  {
    category: 'Tooling & Traffic',
    skills: [
      'Nmap & Netcat',
      'Metasploit & SQLMap',
      'Hashcat, John & Hydra',
      'Wireshark & Tcpdump',
    ],
  },
  {
    category: 'Platforms & Stack',
    skills: [
      'Kali Linux & Linux',
      'Python & Java SE 17',
      'Docker & Oracle Cloud',
      'Git & GitHub',
    ],
  },
  {
    category: 'Domain Focus',
    skills: [
      'HTB CPTS (In Progress)',
      'OWASP API Top 10',
      'Active Directory & Networks',
      'VLAN & Log Analysis',
    ],
  },
];

export const contactLinks = {
  email: 'mailto:contact@echopiyush.me',
  github: 'https://github.com/Wizard1803',
  linkedin: 'https://linkedin.com/in/kumawat-piyush',
  tryhackme: 'https://tryhackme.com/p/amritkumawat1803',
  hackthebox: 'https://profile.hackthebox.com/profile/019ef552-003a-723c-8450-4897c503a6af',
  blog: 'https://piyushblogss.hashnode.dev',
};

export const contactContent = {
  pitch:
    'Open to offensive security, penetration testing, and vulnerability research opportunities.',
  ctaLabel: 'Email',
};
