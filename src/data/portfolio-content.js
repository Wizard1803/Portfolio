/**
 * Portfolio Content Data — Piyush Kumawat
 * Centralized, structured content for the entire portfolio.
 */

export const personalInfo = {
  name: "Piyush Kumawat",
  perchedName: "Piyush Kumawat",
  initials: "PK",
  role: "Systems & Security Engineer",
  institution: "Parul University",
  graduationYear: "2027",
  location: "Vadodara, India",
  tagline: "Exploring low-level architecture, applied cryptography, and defensive telemetry.",
  headline: "Engineering resilient systems and defensive architectures that refuse to fail.",
  editorialBreak: "break",
  bio: "Undergraduate Computer Science Engineer specializing in low-level systems and cybersecurity. Focused on uncovering binary vulnerabilities, optimizing kernel tracing pipelines, and building software that performs predictably under adversity.",
  resumeUrl: "/resume.pdf",
};

export const education = {
  degree: "Bachelor of Technology in Computer Science & Engineering",
  specialization: "Cybersecurity & Systems Engineering",
  institution: "Parul University",
  period: "2023 — 2027",
  status: "Undergraduate Candidate",
  highlights: [
    "Core curriculum in Operating Systems, Distributed Systems, Computer Architecture, and Applied Cryptography.",
    "Active member of university cyber defense research circle and binary exploitation study groups."
  ]
};

export const metrics = [
  { label: "Core Security Systems", value: "03" },
  { label: "Vulnerabilities Audited", value: "15+" },
  { label: "Kernel Telemetry Floor", value: "1.2ms" },
  { label: "Target Graduation", value: "2027" }
];

export const featuredProjects = [
  {
    id: "hashtrace",
    title: "Hashtrace",
    category: "Flagship Architecture",
    badge: "Featured System",
    subtitle: "High-Throughput Hash Identification & Telemetry Engine",
    description: "High-performance multithreaded cryptographic analysis framework engineered to detect, classify, and trace unknown digest signatures across heterogeneous byte streams with microsecond latency.",
    architecture: "Zero-allocation ring buffer with SIMD vectorization for parallel digest verification.",
    tags: ["C++20", "Rust", "SIMD", "Cryptography", "POSIX"],
    metrics: "1.4M ops/sec throughput",
    githubUrl: "https://github.com/piyushkumawat",
    liveUrl: null,
    isFlagship: true,
  },
  {
    id: "aegis-kernel",
    title: "AegisKernel",
    category: "Systems Security",
    badge: "Kernel Observability",
    subtitle: "eBPF-driven Runtime Anomaly Detector",
    description: "Non-intrusive Linux kernel instrumentation agent hooking critical syscall paths to detect memory corruption patterns and unauthorized privilege escalations in real time.",
    architecture: "Ring buffer IPC with minimal CPU overhead (<0.5%).",
    tags: ["eBPF", "Linux Kernel", "C", "Telemetry"],
    metrics: "<0.5% CPU overhead",
    githubUrl: "https://github.com/piyushkumawat",
    liveUrl: null,
    isFlagship: false,
  },
  {
    id: "cipher-mesh",
    title: "CipherMesh",
    category: "Applied Cryptography",
    badge: "Wire Protocol",
    subtitle: "Zero-Trust Peer-to-Peer Authenticated Transport",
    description: "Decentralized mesh transport protocol incorporating ephemeral key agreements, continuous state rotation, and authenticated wire encryption for mission-critical telemetry.",
    architecture: "Built on Noise Protocol Framework with ChaCha20-Poly1305 and Curve25519.",
    tags: ["Go", "Noise Protocol", "P2P", "WireGuard"],
    metrics: "Sub-5ms handshake",
    githubUrl: "https://github.com/piyushkumawat",
    liveUrl: null,
    isFlagship: false,
  }
];

export const researchNotes = [
  {
    id: "firmware-rop",
    title: "Deterministic Execution in Constrained Microcontroller Firmware",
    category: "Binary Exploitation & Defense",
    date: "2024",
    summary: "Analysis of stack canary limitations in bare-metal ARM Cortex-M devices and evaluation of hardware-assisted control-flow integrity primitives.",
    tag: "Embedded Security"
  },
  {
    id: "side-channel",
    title: "Empirical Timing Discrepancies in Non-Constant-Time AES",
    category: "Applied Cryptography",
    date: "2024",
    summary: "Constructing cache-timing attack testbenches on modern x86 microarchitectures to measure microarchitectural leakage in standard lookup tables.",
    tag: "Side-Channel"
  }
];

export const capabilities = [
  {
    category: "Systems & Low-Level",
    skills: ["C", "C++20", "Rust", "x86-64 / ARM", "Linux Internals", "eBPF Tracing"]
  },
  {
    category: "Security Engineering",
    skills: ["Binary Analysis", "GDB / Ghidra", "Reverse Engineering", "Fuzzing (AFL++)", "Exploit Mitigation"]
  },
  {
    category: "Networks & Protocols",
    skills: ["Packet Analysis", "Wireshark", "Raw Sockets", "TLS 1.3 / Noise", "TCP/IP Stack"]
  },
  {
    category: "Architecture & Tooling",
    skills: ["Docker / Containers", "Git Automation", "Linux Hardening", "System Telemetry", "POSIX API"]
  }
];

export const certifications = [
  {
    name: "Practical Network Penetration Tester (PNPT)",
    issuer: "TCM Security",
    status: "Candidate in Preparation"
  },
  {
    name: "Foundational Systems & Network Security",
    issuer: "Industry Standard Certification",
    status: "Verified Credential"
  }
];

export const contactLinks = {
  email: "mailto:piyushkumawat@example.com",
  displayEmail: "piyushkumawat@example.com",
  github: "https://github.com/piyushkumawat",
  linkedin: "https://linkedin.com/in/piyushkumawat",
  pgpKey: "/pgp-public.asc"
};
