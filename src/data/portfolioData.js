import nagarSudharMobile from '../assets/ui/nagar_sudhar_mobile.png';
import nagarSudharDesktop from '../assets/ui/nagar_sudhar_desktop.png';
import unnati1 from '../assets/ui/unnati_portal_1.png';
import unnati2 from '../assets/ui/unnati_portal_2.png';
import unnati3 from '../assets/ui/unnati_portal_3.png';
import infraAuditDashboard from '../assets/ui/infraaudit-dashboard.webp';
import infraAuditEvidence from '../assets/ui/infraaudit-evidence.webp';
import cpuSchedulingLive from '../assets/ui/cpu-scheduling-live.webp';
import careBriefDemo from '../assets/ui/care-brief-demo.webp';
import careBriefReview from '../assets/ui/care-brief-review.webp';
import springCloudDiagram from '../assets/ui/spring_cloud_diagram.svg';
import iotTelemetryDiagram from '../assets/ui/iot_telemetry_diagram.svg';

export const PROFILE = {
  name: 'Aditya Thakur',
  alias: 'AT-03',
  alterNameTop: 'ALTER',
  alterNameBottom: 'EGO',
  civilianNameTop: 'ADITYA',
  civilianNameBottom: 'THAKUR',
  coordinates: '22.573° N 88.364° E',
  location: 'Kolkata, India',
  institution: 'Netaji Subhash Engineering College',
  degree: 'B.Tech in Computer Science & Engineering (IoT)',
  period: '2024 — 2028',
  status: 'OPEN TO INTERNSHIPS',
  email: 'adityathakur03012006@gmail.com',
  phone: '+91 7858888488',
  github: 'https://github.com/adityaforgit',
  linkedin: 'https://www.linkedin.com/in/adithakur03',
  resumeUrl: '/Aditya_Thakur_Resume.pdf',
  shortBio:
    'CSE (IoT) engineer building Java, Spring Boot microservices, React interfaces, and practical hackathon systems.',
  languages: [
    { name: 'English', level: 'Professional' },
    { name: 'Hindi', level: 'Native / Bilingual' },
  ],
};

export const ORIGIN_STORY = {
  tokens: [
    { text: 'I', em: false },
    { text: 'started', em: false },
    { text: 'in', em: false },
    { text: 'Kolkata', em: false },
    { text: 'wiring', em: false },
    { text: 'sensors', em: false },
    { text: 'and', em: false },
    { text: 'writing', em: false },
    { text: 'Java—until', em: false },
    { text: 'I', em: false },
    { text: 'realized', em: false },
    { text: 'if', em: false },
    { text: 'it', em: false },
    { text: 'doesn’t', em: false },
    { text: 'ship', em: false },
    { text: 'cleanly,', em: false },
    { text: 'the', em: true },
    { text: 'system', em: true },
    { text: 'isn’t', em: true },
    { text: 'finished.', em: true },
    { text: 'From', em: false },
    { text: 'SIH', em: false },
    { text: 'hackathon', em: false },
    { text: 'sprints', em: false },
    { text: 'to', em: false },
    { text: 'Spring', em: false },
    { text: 'Boot', em: false },
    { text: 'microservices,', em: false },
    { text: 'I', em: false },
    { text: 'engineer', em: false },
    { text: 'software', em: true },
    { text: 'that', em: true },
    { text: 'holds', em: true },
    { text: 'up.', em: true },
  ],
  stops: [
    { label: 'KOLKATA', threshold: 0.08 },
    { label: 'NSEC CSE-IOT', threshold: 0.36 },
    { label: 'SIH HACKATHONS', threshold: 0.68 },
    { label: 'BACKEND & WEB', threshold: 0.94 },
  ],
};

export const PROJECTS = [
  {
    code: '01',
    slug: 'nagar-sudhar',
    title: 'Nagar Sudhar',
    category: 'Civic tech',
    description: 'A mobile reporting app and map dashboard for neighborhood issues.',
    discipline: 'CIVIC TECH & MOBILE PLATFORM',
    client: 'Smart India Hackathon 2025',
    year: '2025',
    role: 'Team Builder · Frontend & Integration',
    duration: 'Rank 4 · Internal SIH Selection',
    badge: 'SIH RANK 4',
    summary:
      'A civic issue reporting system built for Smart India Hackathon 2025, giving citizens a direct mobile & map-driven channel to report damaged roads, waterlogging, and streetlight failures.',
    brief:
      'Municipal grievances often disappear into slow paper queues without location precision or live status tracking. Citizens needed a frictionless reporting flow paired with an operational oversight dashboard.',
    idea:
      'We combined a Flutter mobile reporter with a React + Leaflet web command map and REST APIs—geotagging every civic ticket from submission to resolution.',
    debrief:
      'Secured Rank 4 in the Internal Smart India Hackathon 2025 selection at NSEC, validating both the citizen intake UX and the municipal admin dashboard.',
    stack: ['Flutter', 'Dart', 'React', 'JavaScript', 'Tailwind CSS', 'Leaflet Maps', 'REST APIs'],
    coverImage: nagarSudharMobile,
    evidence: [
      { image: nagarSudharMobile, caption: 'Citizen Mobile Reporter · Geotagged Intake' },
      { image: nagarSudharDesktop, caption: 'Citizen reporting interface shown on desktop' },
    ],
    links: [
      { label: 'Live demo', url: 'https://nagar-sudhar.vercel.app/', primary: true },
      { label: 'Mobile repository', url: 'https://github.com/mayankbuilds/Nagar-Sudhar' },
      { label: 'Dashboard repository', url: 'https://github.com/mayankbuilds/nagar-sudhar-dashboard' },
    ],
  },
  {
    code: '02',
    slug: 'unnati-portal',
    title: 'Unnati Portal',
    category: 'Full-stack web',
    description: 'Connecting village infrastructure projects with student teams and CSR funding.',
    discipline: 'FULL-STACK & CSR COORDINATION',
    client: 'Smart India Hackathon 2026',
    year: '2026',
    role: 'Full-Stack & UI/UX Architecture',
    duration: 'SIH 2026 Build',
    badge: 'SIH 2026',
    summary:
      'A three-sided coordination platform connecting village-level infrastructure challenges with engineering student capstone teams, corporate CSR escrow funding, and government monitoring.',
    brief:
      'Rural challenges rarely reach university engineering talent with structured funding and transparent milestone verification attached.',
    idea:
      'Designed an intake portal, student milestone sprint tracker, and CSR allocation ledger powered by Next.js, FastAPI, and PostgreSQL inside Dockerized services.',
    debrief:
      'Delivered an end-to-end interactive system covering village issue intake, student project execution, and CSR fund tracking.',
    stack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'FastAPI', 'Python', 'PostgreSQL', 'Docker'],
    coverImage: unnati1,
    evidence: [
      { image: unnati1, caption: 'Portal UI · Civic Issue Intake & Hub' },
      { image: unnati2, caption: 'Milestones · Student Capstone Sprint Tracker' },
      { image: unnati3, caption: 'CSR Escrow · Corporate Capital Allocation' },
    ],
    links: [
      { label: 'GitHub repository', url: 'https://github.com/SolInvictus-Team/unnati-portal', primary: true },
    ],
  },
  {
    code: '03',
    slug: 'infraaudit-ai',
    title: 'InfraAudit AI',
    category: 'Infrastructure review',
    description: 'An AI-assisted workbench that checks highway project documents and links each finding to its source.',
    discipline: 'DOCUMENT VALIDATION & ENGINEERING REVIEW',
    client: 'NHAI Innovation Hackathon 8.0',
    year: '2026',
    role: 'Developer',
    duration: 'Live hackathon prototype',
    badge: 'NHAI HACKATHON',
    summary:
      'A review workbench for highway Detailed Project Reports. It compares reports, technical schedules, drawings, and bills of quantities, then points reviewers to the evidence behind each discrepancy.',
    brief:
      'Engineering reviewers need to reconcile dimensions, revisions, and costs across PDFs and spreadsheets while keeping a record of where each value came from.',
    idea:
      'Built a rules-based validation pipeline with optional AI-assisted extraction. A Next.js workbench shows findings alongside highlighted source pages and spreadsheet references.',
    debrief:
      'The synthetic NH-48 demo shows the full workflow, from document intake and validation to officer review and PDF export.',
    stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'PyMuPDF', 'Ollama'],
    coverImage: infraAuditDashboard,
    evidence: [
      { image: infraAuditDashboard, caption: 'Project dashboard with the synthetic NH-48 document package' },
      { image: infraAuditEvidence, caption: 'Discrepancy review with side-by-side source document previews' },
    ],
    links: [
      { label: 'Live demo', url: 'https://infraaudit-ai.vercel.app/', primary: true },
      { label: 'View on GitHub', url: 'https://github.com/Tmepass-Coders/InfraAudit-AI' },
    ],
  },
  {
    slug: 'cpu-scheduling',
    title: 'CPU Scheduling Visualizer',
    category: 'Systems education',
    year: '2026',
    description: 'Run scheduling algorithms and compare how they handle the same process queue.',
    client: 'Independent project',
    role: 'Developer',
    duration: 'Live web app',
    summary: 'An interactive simulator for operating-system scheduling. Edit a queue, run an algorithm, and see each process move through a color-coded execution timeline.',
    brief: 'It can be hard to see how scheduling policies behave when arrival times, priorities, and time slices interact.',
    idea: 'Implemented the simulation logic in JavaScript and a React interface for editing queues, selecting algorithms, and exploring results.',
    debrief: 'The simulator covers eight scheduling policies and reports metrics such as waiting time, turnaround time, and CPU utilization.',
    stack: ['React', 'JavaScript', 'Vite', 'Recharts', 'CSS'],
    coverImage: cpuSchedulingLive,
    evidence: [{ image: cpuSchedulingLive, caption: 'Live simulator showing the process queue, results, and CPU timeline' }],
    links: [
      { label: 'Open the simulator', url: 'https://cpu-scheduling-sand.vercel.app/', primary: true },
      { label: 'View on GitHub', url: 'https://github.com/adityaforgit/CPU-Scheduling' },
    ],
  },
  {
    slug: 'care-brief',
    title: 'CareBrief',
    category: 'Health tech',
    year: '2026',
    description: 'Organizes scattered records into a source-linked brief for a clinician visit.',
    client: 'PromptWars × Hoollow 1.0 · Hack2Skill',
    role: 'Creator and developer',
    duration: 'Live fictional-case demo',
    summary: 'A visit-preparation app that brings medical records and family notes into one reviewable brief. It links findings to their sources and helps families prepare questions for a clinician.',
    brief: 'When visit documents span PDFs, scanned pages, and family recollections, it can be difficult to tell where a detail came from or what still needs confirmation.',
    idea: 'Built a consent-based intake, a Gemini-assisted extraction workflow, a review screen with source references, and a one-page PDF export.',
    debrief: 'The public demo provides two fictional cases for exploring how conflicting, missing, or unreadable details are presented for review.',
    stack: ['Next.js', 'TypeScript', 'React', 'Gemini', 'PDF.js'],
    coverImage: careBriefDemo,
    evidence: [
      { image: careBriefDemo, caption: 'Public demo with fictional sample records and a source-linked preview' },
      { image: careBriefReview, caption: 'Action now panel from the GitHub README, using a fictional case' },
    ],
    links: [
      { label: 'Try the fictional demo', url: 'https://care-brief-seven.vercel.app/demo', primary: true },
      { label: 'View on GitHub', url: 'https://github.com/adityaforgit/Care-Brief' },
    ],
  },
  {
    code: '04',
    slug: 'spring-cloud-mesh',
    title: 'Spring Cloud Mesh',
    category: 'Backend systems',
    description: 'A Spring Boot lab for API gateways, service discovery, and fault tolerance.',
    discipline: 'BACKEND & MICROSERVICES LAB',
    client: 'Core Systems Engineering',
    year: '2025–2026',
    role: 'Backend Architect',
    duration: 'Ongoing Systems Track',
    badge: 'JAVA / SPRING',
    summary:
      'Modular service-oriented backend architecture exploring API Gateways, Eureka service discovery, JWT/OAuth2 auth boundaries, Resilience4j circuit breakers, and event-driven flows.',
    brief:
      'Monoliths quickly tangle domain boundaries. Understanding production backend scale requires hands-on mastery of service isolation, discovery, and fault tolerance.',
    idea:
      'Constructing clean Spring Boot microservices with centralized gateway routing (:8080), dedicated Auth (:8081) and Order (:8082) services, and resilient inter-service communication.',
    debrief:
      'Deepened core proficiency in Java OOP, DSA, Spring Boot REST APIs, and distributed backend reliability patterns.',
    stack: ['Java', 'Spring', 'Spring Boot', 'Microservices', 'REST APIs', 'DSA in Java'],
    coverImage: springCloudDiagram,
    isArchitectureMock: true,
    evidence: [
      { image: springCloudDiagram, caption: 'Service Topology · Gateway, Eureka & Circuit Breakers' },
    ],
    links: [
      { label: 'Explore GitHub', url: 'https://github.com/adityaforgit', primary: true },
    ],
  },
  {
    code: '05',
    slug: 'iot-telemetry-lab',
    title: 'IoT Telemetry Lab',
    category: 'IoT',
    description: 'An ESP32 and MQTT prototype for streaming sensor data to a web dashboard.',
    discipline: 'EMBEDDED HARDWARE & MQTT',
    client: 'B.Tech CSE (IoT) Exploration',
    year: '2024–2026',
    role: 'Hardware & Pipeline Explorer',
    duration: 'NSEC IoT Track',
    badge: 'ESP32 / MQTT',
    summary:
      'Bridging physical sensors with real-time web telemetry—exploring ESP32 microcontroller nodes, MQTT message pipelines, RSSI signal monitoring, and clean web dashboards.',
    brief:
      'Hardware telemetry is only actionable when sensor streams are reliably transported, parsed, and visualized with low latency.',
    idea:
      'Prototyping ESP32-to-MQTT sensor pipelines coupled with lightweight web telemetry panels tracking temperature, humidity, and link signal strength.',
    debrief:
      'Connects academic IoT specialization directly with full-stack and backend engineering workflows.',
    stack: ['Internet of Things', 'ESP32', 'MQTT', 'Embedded Systems', 'Python', 'Web Dashboards'],
    coverImage: iotTelemetryDiagram,
    isTelemetryMock: true,
    evidence: [
      { image: iotTelemetryDiagram, caption: 'Sensor Pinout & Live MQTT Node Telemetry' },
    ],
    links: [
      { label: 'Explore GitHub', url: 'https://github.com/adityaforgit', primary: true },
    ],
  },
];

const featuredSlugs = ['infraaudit-ai', 'cpu-scheduling', 'care-brief'];
export const FEATURED_PROJECTS = featuredSlugs.map((slug) => PROJECTS.find((project) => project.slug === slug));
export const ARCHIVE_PROJECTS = [
  ...FEATURED_PROJECTS,
  ...PROJECTS.filter((project) => ['nagar-sudhar', 'unnati-portal'].includes(project.slug)),
];

export const POWERS = [
  {
    id: 'PWR-01',
    name: 'BACKEND SYSTEMS',
    summary:
      'Architecting structured REST APIs, microservices, and clean object-oriented backends using Java, Spring, Spring Boot, FastAPI, and PostgreSQL.',
    stats: { CLA: 90, SPE: 78, SYS: 95, CRA: 86, RAN: 74 },
  },
  {
    id: 'PWR-02',
    name: 'FULL-STACK WEB',
    summary:
      'Shipping responsive, state-driven web products from scratch with React, Next.js, TypeScript, JavaScript, and Tailwind CSS.',
    stats: { CLA: 92, SPE: 88, SYS: 82, CRA: 91, RAN: 84 },
  },
  {
    id: 'PWR-03',
    name: 'IOT & TELEMETRY',
    summary:
      'Connecting physical hardware nodes and embedded sensors (ESP32, MQTT) with software dashboards to solve real-world community problems.',
    stats: { CLA: 82, SPE: 76, SYS: 88, CRA: 79, RAN: 92 },
  },
  {
    id: 'PWR-04',
    name: 'UI/UX & HACKATHONS',
    summary:
      'Rapidly turning ambiguous problem statements into crisp, shippable interfaces and winning prototypes under hackathon time pressure.',
    stats: { CLA: 94, SPE: 91, SYS: 80, CRA: 93, RAN: 85 },
  },
];

export const SERVICE_RECORD = [
  {
    period: '2024 — 2028',
    role: 'B.Tech in Computer Science & Engineering (IoT)',
    org: 'Netaji Subhash Engineering College, Kolkata',
    detail: 'Core focus on DSA in Java, OOP, Spring Boot, Microservices, Web Engineering, and IoT.',
  },
  {
    period: '2026',
    role: 'Unnati Portal',
    org: 'Smart India Hackathon 2026 · AlgoAstra Team',
    detail: 'Engineered village-to-student-to-CSR coordination platform using Next.js, FastAPI, and PostgreSQL.',
  },
  {
    period: '2025',
    role: 'Nagar Sudhar · Rank 4',
    org: 'Internal Smart India Hackathon 2025 · NSEC',
    detail: 'Built civic grievance reporting mobile & web oversight system with Flutter, React, and Leaflet.',
  },
  {
    period: '2026',
    role: 'InfraAudit AI',
    org: 'NHAI Innovation Hackathon 8.0',
    detail: 'Built a prototype for checking highway project documents and tracing discrepancies to their sources.',
  },
];

export const SKILL_MATRIX = [
  {
    category: 'LANGUAGES',
    items: ['Java', 'Python', 'JavaScript', 'C', 'PHP'],
  },
  {
    category: 'WEB FRONTEND',
    items: ['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    category: 'BACKEND & CORE',
    items: ['Spring Boot', 'Spring', 'Microservices', 'REST APIs', 'DSA in Java'],
  },
  {
    category: 'IOT & TOOLING',
    items: ['ESP32 / MQTT', 'Git & GitHub', 'IntelliJ IDEA', 'VS Code', 'UI/UX Design'],
  },
];
