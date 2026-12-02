import { publicConfig } from '../config/env';
import { appReleases } from './appReleases';
import type { Project } from '../types/portfolio';

export const projectsData: Project[] = [
  {
    id: 'enterprise-cloudshield',
    number: '01',
    title: 'Enterprise CloudShield',
    tagline: 'AWS Cloud Infrastructure, VPC Segmentation, IAM, Monitoring & Security Lab',
    categories: ['INFRASTRUCTURE', 'CLOUD', 'SECURITY', 'NETWORKING', 'AUTOMATION'],
    featured: true,
    status: 'ACTIVE DEVELOPMENT',
    githubUrl: 'https://github.com/Devantpal/Cloud_Security_labs',
    screenshots: ['/images/projects/enterprise-cloudshield.jpg'],
    description:
      'Infrastructure-first AWS cloud security environment provisioned with Terraform: segmented 2-AZ VPC networking, bastion-protected private EC2 workloads, least-privilege IAM roles, CloudWatch + SNS alerting, multi-region CloudTrail auditing, and VPC Flow Logs.',
    technologies: [
      'AWS',
      'Terraform',
      'VPC',
      'EC2 & Bastion',
      'IAM',
      'CloudWatch & SNS',
      'CloudTrail',
      'VPC Flow Logs',
      'Linux',
    ],
    architectureSummary:
      'Terraform provisions public (10.0.1.0/24) and private (10.0.2.0/24) subnets behind an Internet Gateway; Bastion SSH access is chained by Security Group reference while CloudWatch, SNS, CloudTrail -> S3, and VPC Flow Logs deliver centralized monitoring and auditability.',
    architectureFlow: [
      { id: 'igw', label: 'Internet Gateway', sublabel: 'Controlled VPC ingress', layer: 'edge' },
      { id: 'public', label: 'Public Subnet', sublabel: 'Bastion Host (10.0.1.0/24)', layer: 'security' },
      { id: 'private', label: 'Private Subnet', sublabel: 'Private EC2 (10.0.2.0/24)', layer: 'cloud' },
      { id: 'monitor', label: 'CloudWatch + SNS', sublabel: 'Metric Alarms & Alerts', layer: 'backend' },
      { id: 'audit', label: 'CloudTrail & Flow Logs', sublabel: 'S3 Audit + Traffic Telemetry', layer: 'security' },
    ],
    features: [
      'Reproducible Terraform IaC across 10 guided AWS, Linux, and DevSecOps infrastructure labs',
      'Public/private VPC subnet isolation across two Availability Zones',
      'Security-group-referenced SSH bastion hop preventing direct public exposure on private EC2',
      'CloudWatch CPU alarms wired to SNS email notifications and Multi-Region CloudTrail S3 auditing',
      'VPC Flow Logs streaming accept/reject traffic metadata via scoped IAM delivery roles',
    ],
    details: {
      overview:
        'Enterprise CloudShield unifies hands-on AWS infrastructure labs, Terraform automation, Linux operations, and an event-driven threat-detection and remediation architecture.',
      problem:
        'Unsegmented cloud networks, overly permissive IAM roles, and missing API or network flow logs leave workloads exposed and blind during incidents.',
      solution:
        'Codified a segmented VPC + Bastion network architecture in Terraform paired with centralized CloudWatch/CloudTrail/Flow Logs visibility and least-privilege IAM roles.',
      security: [
        'Private EC2 workloads isolated from direct Internet ingress',
        'Stateful Security Group chaining from Bastion SG to Private SG',
        'Least-privilege IAM Flow Logs delivery role and S3 audit log separation',
      ],
      development: [
        'Terraform HCL modules for aws_vpc, aws_subnet, aws_security_group, aws_instance, aws_cloudtrail, and aws_flow_log',
        'Network, monitoring, and logging architecture documentation and Linux troubleshooting runbooks',
      ],
      result:
        'Published on GitHub (Cloud_Security_labs) with complete Terraform infrastructure code, diagrams, and validation checklists.',
    },
  },
  {
    id: 'cloud-secure-wallet',
    number: '02',
    title: 'Cloud Based Secure Wallet',
    tagline: 'Encrypted Cloud Document Locker with Access Control & Cloud Security',
    categories: ['CLOUD', 'SECURITY', 'INFRASTRUCTURE'],
    featured: true,
    status: 'COMPLETED',
    githubUrl: 'https://github.com/Devantpal/Secure_Crypto_wallet',
    screenshots: ['/images/projects/cloud-secure-wallet.jpg'],
    description:
      'A cloud-based digital document locker designed to securely and privately store documents/files in the cloud, with encryption applied to stored documents/files for additional security and privacy.',
    technologies: [
      'AWS S3',
      'AES-256 Encryption',
      'Access Control',
      'JWT & Bcrypt',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Docker',
    ],
    architectureSummary:
      'Client-side AES-256 encryption protects sensitive payloads before authenticated API transmission over JWT-guarded Node.js services into private AWS S3 server-side encrypted storage buckets.',
    architectureFlow: [
      { id: 'client', label: 'Client Vault', sublabel: 'Authenticated access layer', layer: 'client' },
      { id: 'crypto', label: 'AES-256 Layer', sublabel: 'Client-side payload encryption', layer: 'security' },
      { id: 'api', label: 'Node.js API', sublabel: 'JWT · Bcrypt · Helmet · Zod', layer: 'backend' },
      { id: 'aws', label: 'AWS S3 + EC2', sublabel: 'Private SSE encrypted storage', layer: 'cloud' },
      { id: 'db', label: 'MongoDB', sublabel: 'Access & metadata records', layer: 'edge' },
    ],
    features: [
      'Privacy-focused cloud storage with client-side AES-256 encryption applied to stored records',
      'JWT authentication, bcrypt credential hashing, Helmet headers, rate limiting, and Zod validation',
      'Private AWS S3 bucket storage with public access blocked and server-side encryption enabled',
      'Least-privilege IAM permissions scoped to backup prefixes plus Docker Compose deployment',
    ],
    details: {
      overview:
        'A cloud-based digital document locker designed to securely and privately store documents/files in the cloud, with encryption applied to stored documents/files for additional security and privacy.',
      problem:
        'Storing sensitive personal records or keys in standard cloud storage without client-side encryption and strict access boundaries risks unauthorized exposure.',
      solution:
        'Layered client-side AES-256 encryption with JWT-authenticated Express services, strict input validation, and private AWS S3 server-side encrypted buckets.',
      security: [
        'AES-256 encryption applied before cloud persistence',
        'Helmet headers, CORS allowlists, rate limiting, and Zod schema validation',
        'AWS S3 private bucket with public access blocked and scoped IAM policy',
      ],
      development: [
        'Modular Node.js + Express service architecture with MongoDB persistence',
        'Containerized with Dockerfile, docker-compose.yml, and AWS deployment guides',
      ],
      result:
        'Completed cloud security architecture, API service, Docker Compose configuration, and AWS deployment documentation on GitHub.',
    },
  },
  {
    id: 'heartlyf',
    number: '03',
    title: 'HeartLyf',
    tagline: 'IoT Sensor Telemetry, Networking, Cloud Backend & Real-Time Alert Pipeline',
    categories: ['IOT', 'CLOUD', 'NETWORKING', 'AUTOMATION', 'AI'],
    featured: true,
    status: 'LIVE',
    liveUrl: 'https://heartlyf.in',
    githubUrl: 'https://github.com/Devantpal/Heartlyf',
    extraLinks: [
      { label: 'AI API Repo', url: 'https://github.com/Devantpal/heartlyf-ai-api' },
      { label: 'Vercel Mirror', url: 'https://heartlyf.vercel.app' },
    ],
    screenshots: ['/images/projects/heartlyf.jpg'],
    description:
      'Real-time IoT cardiac monitoring architecture streaming ESP32 sensor telemetry (MAX30102 + AD8232 ECG) over Wi-Fi into Firebase Realtime Database, Cloud Functions threshold monitoring, FastAPI analysis, and Telegram GPS alerts.',
    technologies: [
      'ESP32',
      'IoT Sensors',
      'Networking (Wi-Fi)',
      'Firebase RTDB',
      'Cloud Functions',
      'FastAPI',
      'TinyML',
      'Node.js',
    ],
    architectureSummary:
      'Biomedical sensors stream through ESP32-WROOM-32 data processing into the Firebase Cloud Backend & Realtime Database, driving live role-scoped monitoring dashboards and Cloud Functions emergency Telegram alerts.',
    architectureFlow: [
      { id: 'sensors', label: 'Sensors', sublabel: 'AD8232 ECG · MAX30102 · OLED', layer: 'hardware' },
      { id: 'esp32', label: 'ESP32', sublabel: 'Wi-Fi node & edge acquisition', layer: 'edge' },
      { id: 'processing', label: 'Data Processing', sublabel: 'TinyML + FastAPI analysis', layer: 'backend' },
      { id: 'cloud-backend', label: 'Cloud Backend', sublabel: 'Firebase Auth + Cloud Functions', layer: 'cloud' },
      { id: 'database', label: 'Database', sublabel: 'Firebase Realtime Database', layer: 'cloud' },
      { id: 'dashboard', label: 'Dashboard', sublabel: 'Patient · Doctor · Family · Research', layer: 'client' },
      { id: 'alerts', label: 'Alerts', sublabel: 'Telegram + GPS emergency notice', layer: 'security' },
    ],
    features: [
      'Continuous 2-second vital streaming and raw ECG waveform telemetry from ESP32-WROOM-32',
      'Role-based monitoring interfaces for Patient, Doctor, Family, and Researcher workflows',
      'Threshold-triggered tachycardia, bradycardia, and low-SpO2 alerts with 60s cooldown deduplication',
      'Browser GPS geolocation attached to Telegram Cloud Functions alert messages',
      'Resilient local rule-based fallback alongside Python FastAPI TensorFlow ECG inference',
    ],
    details: {
      overview:
        'HeartLyf demonstrates an end-to-end IoT telemetry pipeline: hardware sensor acquisition, Wi-Fi networking, cloud backend event processing, real-time database sync, monitoring dashboards, and automated emergency alerts.',
      problem:
        'Isolated sensor prototypes lack reliable cloud ingestion, role separation, and automated alerting when vitals cross safe thresholds.',
      solution:
        'Connected ESP32 sensor firmware to Firebase Realtime Database and Cloud Functions v2, triggering deduplicated Telegram emergency notifications with live location context.',
      security: [
        'Firebase Authentication with email verification and /users/{uid}/role access guards',
        'Bot tokens and server configuration isolated in Firebase Functions environment settings',
      ],
      development: [
        'C++/Arduino ESP32 firmware with OLED status display and Wi-Fi telemetry',
        'Node.js 20 Cloud Functions v2 alert dispatcher + Python FastAPI TensorFlow ECG API',
      ],
      challenges: [
        'Balancing ECG sampling throughput with stable Wi-Fi / Firebase writes on ESP32',
        'Suppressing duplicate emergency alerts via 60-second per-condition cooldown tracking',
      ],
      result:
        'Live at heartlyf.in with source repositories on GitHub (academic prototype, not a certified medical device).',
    },
  },
  {
    id: 'aarvi-ai',
    number: '04',
    title: 'DEV Assistant / Aarvi AI',
    tagline: 'Local-First AI Assistant, Backend Host Daemon & Deterministic Automation Pipeline',
    categories: ['AI', 'AUTOMATION', 'INFRASTRUCTURE'],
    featured: true,
    isMobileApp: true,
    status: 'IN DEVELOPMENT',
    screenshots: ['/images/projects/aarvi-ai.jpg'],
    description:
      'Local-first personal AI assistant and systems automation platform running Ollama (Qwen 3.5) on localhost (127.0.0.1:11434), orchestrated by a Node.js/TypeScript host daemon with Zod tool validation, Supabase RLS sync, SQLite offline storage, and Push-to-Talk voice.',
    technologies: [
      'Ollama (Local AI)',
      'Node.js',
      'TypeScript',
      'PostgreSQL / Supabase',
      'SQLite',
      'Zod',
      'Voice Pipeline',
      'Local-First Sync',
    ],
    architectureSummary:
      'Offline-first desktop and mobile clients synchronize Drift/SQLite state through Supabase Row-Level Security queues to a local Node.js/TypeScript Assistant Host daemon wired over loopback 127.0.0.1:11434 to Ollama.',
    architectureFlow: [
      { id: 'clients', label: 'Client Terminals', sublabel: 'Windows Workstation & Android PTT', layer: 'client' },
      { id: 'sqlite', label: 'Local SQLite', sublabel: 'Offline tasks, schedules & memory', layer: 'edge' },
      { id: 'supabase', label: 'Supabase Queue', sublabel: 'PostgreSQL RLS + Realtime Sync', layer: 'cloud' },
      { id: 'host', label: 'Host Daemon', sublabel: 'Node/TS · 13 Zod Tools · Scheduler', layer: 'backend' },
      { id: 'ollama', label: 'Ollama (127.0.0.1)', sublabel: 'Local Qwen 3.5 Inference', layer: 'security' },
    ],
    features: [
      'Loopback-only Ollama inference (127.0.0.1:11434) with zero public port exposure or external API fees',
      'Node.js/TypeScript assistant host daemon enforcing deterministic non-overlapping schedule validation',
      'Push-to-Talk (PTT) voice pipeline with barge-in interruption and TTS output',
      'Human-in-the-loop approval gates and Zod validation across 13 structured automation tools',
      'Offline-first SQLite persistence synced asynchronously via Supabase PostgreSQL RLS',
    ],
    details: {
      overview:
        'DEV Assistant / Aarvi AI combines local LLM inference, deterministic scheduling logic, voice interaction, and secure background host orchestration across desktop and mobile.',
      problem:
        'Cloud-only AI assistants expose private operational schedules, incur ongoing token costs, and cannot guarantee deterministic conflict-free scheduling.',
      solution:
        'Isolated LLM inference on localhost via Ollama while enforcing deterministic TypeScript validation rules, Supabase RLS policies, and local SQLite availability.',
      security: [
        'Ollama bound strictly to loopback 127.0.0.1 with outbound-only Supabase polling',
        'Zod schema enforcement and explicit confirmation gates before persistent changes',
        'Supabase PostgreSQL Row-Level Security (RLS) isolation',
      ],
      development: [
        'TypeScript assistant_host daemon with deterministic scheduler, memory engine, and tool registry',
        'Cross-platform desktop/mobile client built with Flutter, Drift/SQLite, and voice TTS/STT services',
      ],
      result:
        'Verified Windows workstation host + client build and Android APK build with complete architecture and SQL migrations.',
    },
  },
  {
    id: 'aerosaffron',
    number: '05',
    title: 'AeroSaffron',
    tagline: 'IoT Environmental Automation, Sensor Telemetry & Relay Control System',
    categories: ['IOT', 'AUTOMATION', 'INFRASTRUCTURE', 'CLOUD'],
    featured: false,
    status: 'LIVE',
    liveUrl: 'https://aerosaffron-2-o.vercel.app',
    githubUrl: 'https://github.com/Devantpal/Aerosaffron_2.O',
    extraLinks: [
      { label: 'v1.0 Live', url: 'https://aerosaffron.vercel.app' },
      { label: 'v1.0 Source', url: 'https://github.com/Devantpal/Aerosaffron' },
    ],
    screenshots: ['/images/projects/aerosaffron.jpg'],
    description:
      'Automated ESP32 + Firebase Realtime Database environmental control platform monitoring temperature, humidity, and Lux inside an insulated chamber while driving mist pump, fan, grow light, and Peltier cooling relays.',
    technologies: [
      'ESP32',
      'IoT Sensors',
      'Automation',
      'Firebase RTDB',
      'Relays',
      'Monitoring',
      'Chart.js',
    ],
    architectureSummary:
      'DHT22 and LDR sensors feed ESP32 automation hysteresis logic and 4-channel active-low relays, synchronized via Wi-Fi with Firebase Realtime Database and a remote monitoring dashboard.',
    architectureFlow: [
      { id: 'chamber', label: 'Sensors & Relays', sublabel: 'DHT22 · LDR · 4x Relays · OLED', layer: 'hardware' },
      { id: 'esp32', label: 'ESP32 Controller', sublabel: 'Auto hysteresis & mist cycles', layer: 'edge' },
      { id: 'rtdb', label: 'Firebase RTDB', sublabel: 'Live telemetry & control flags', layer: 'cloud' },
      { id: 'monitor', label: 'Monitoring Console', sublabel: 'Auto/Manual UI & CSV export', layer: 'client' },
    ],
    features: [
      'Live temperature, humidity, and Lux monitoring with device heartbeat online/offline status',
      'Deterministic ESP32 Auto Mode hysteresis thresholds for fan, grow light, Peltier cooler, and mist pump',
      'Remote Manual Mode relay overrides via Firebase stream wakeup (_refresh flag)',
      'Rotating 4-page SSD1306 OLED hardware diagnostics and CSV telemetry export',
    ],
    details: {
      overview:
        'AeroSaffron automates microclimate control inside an insulated aeroponics chamber using ESP32 threshold firmware and cloud-synced monitoring.',
      problem:
        'Controlled saffron cultivation requires tight environmental bounds that cannot be maintained reliably without automated sensor-driven actuation.',
      solution:
        'Implemented local firmware hysteresis loops on ESP32 paired with Firebase Realtime Database for remote threshold tuning and monitoring.',
      result:
        'Both v1.0 (aerosaffron.vercel.app) and v2.0 (aerosaffron-2-o.vercel.app) deployed live with full source code on GitHub.',
    },
  },
  {
    id: 'devils-smartroom',
    number: '06',
    title: "Devil's Smartroom",
    tagline: 'IoT Device Control, TLS 443 Networking, Cloud Functions & RBAC Security',
    categories: ['IOT', 'AUTOMATION', 'NETWORKING', 'SECURITY', 'CLOUD'],
    featured: false,
    isMobileApp: true,
    status: 'COMPLETED',
    screenshots: ['/images/projects/devils-smartroom.jpg'],
    download: {
      platform: appReleases['devils-smartroom'].platform,
      format: appReleases['devils-smartroom'].format,
      url: publicConfig.apkUrls.devilsRoom,
      version: appReleases['devils-smartroom'].version,
      size: appReleases['devils-smartroom'].size,
      updated: appReleases['devils-smartroom'].releaseDate,
      buildType: appReleases['devils-smartroom'].buildType,
      notes: appReleases['devils-smartroom'].notes,
    },
    description:
      'Production-hardened IoT room automation platform featuring direct ESP32 HTTPS/TLS 443 cloud-to-device control (zero third-party MQTT dependency), Cloud Functions v2 audit triggers, 433-line deny-by-default Firestore Security Rules, and NVS replay protection.',
    technologies: [
      'ESP32',
      'TLS 443 / HTTPS',
      'Cloud Functions v2',
      'Cloud Firestore',
      'Security Rules',
      'Networking',
      'RBAC',
      'Flutter',
    ],
    architectureSummary:
      'Authenticated control requests pass through Firebase Auth and Cloud Functions v2 / Firestore (asia-south1) to ESP32 DevKit V1 over TLS 443 with two-phase Claim/ACK, NVS replay protection, and immutable audit logging.',
    architectureFlow: [
      { id: 'client', label: 'Control App', sublabel: 'Biometric & Auth gate', layer: 'client' },
      { id: 'rbac', label: 'Auth + RBAC', sublabel: '433-line Firestore Rules', layer: 'security' },
      { id: 'cloud', label: 'Cloud Functions v2', sublabel: 'Command dispatch & audit log', layer: 'cloud' },
      { id: 'esp32', label: 'ESP32 Controller', sublabel: 'TLS 443 · NVS Replay Ring', layer: 'edge' },
      { id: 'relays', label: 'Room Relays', sublabel: 'GPIO 26 Light · GPIO 27 Fan', layer: 'hardware' },
    ],
    features: [
      'Direct Cloud-to-Hardware HTTPS/TLS 443 downlink without insecure LAN HTTP or third-party MQTT brokers',
      '433-line deny-by-default Firestore Security Rules with multi-tenant isolation and role-based access control',
      'Write-protected immutable activity_logs generated strictly by Cloud Functions v2 on hardware ACK',
      'ESP32 NVS 16-ID ring buffer suppressing replay attacks plus safe-boot OFF hardware invariants',
    ],
    details: {
      overview:
        "Devil's Smartroom unites embedded ESP32 networking, Cloud Functions v2 automation, strict Firestore RBAC, and an Android control client.",
      problem:
        'Conventional smart-room prototypes frequently use unencrypted local HTTP, exposed MQTT topics, or client-editable logs.',
      solution:
        'Enforced TLS 443 Root CA verification on ESP32, server-authored audit records, pending-user access gates, and strict GPIO relay safety states.',
      security: [
        '433-line deny-by-default Firestore security ruleset verified across 56 automated rule tests',
        'Biometric local authentication and secure storage on the Android client',
        'NVS 16-command replay protection ring buffer on the ESP32 controller',
      ],
      development: [
        'TypeScript Cloud Functions v2 (Node.js 22) + C++ ESP32 firmware + Flutter Android client',
        '479+ automated assertions across Cloud Functions, Security Rules, and reliability drills',
      ],
      result:
        'Verified Release APK build (56.3 MB) and 100% physical relay actuation validation on hardware.',
    },
  },
  {
    id: 'vaani',
    number: '07',
    title: 'V A A N I',
    tagline: 'Offline-First Digital Book Reader & Automated Document Conversion Engine',
    categories: ['AUTOMATION'],
    featured: false,
    isMobileApp: true,
    status: 'ACTIVE DEVELOPMENT',
    screenshots: ['/images/projects/vaani.jpg'],
    download: {
      platform: appReleases.vaani.platform,
      format: appReleases.vaani.format,
      url: publicConfig.apkUrls.vaani,
      version: appReleases.vaani.version,
      size: appReleases.vaani.size,
      buildType: appReleases.vaani.buildType,
      notes: appReleases.vaani.notes,
    },
    description:
      'Local-first, privacy-respecting digital book reader featuring high-speed PDF rendering, custom EPUB parsing, automated DOCX/HTML/Markdown/TXT-to-EPUB conversion, SQLite storage, highlights, and reading statistics.',
    technologies: ['SQLite', 'EPUB Parser', 'PDF Engine', 'Document Converter', 'Flutter', 'Dart'],
    architectureSummary:
      'Local SQLite repositories persist library metadata, highlights, bookmarks, and sessions alongside an automated universal document-to-EPUB conversion pipeline.',
    architectureFlow: [
      { id: 'import', label: 'Document Import', sublabel: 'PDF, EPUB, DOCX, MD, TXT', layer: 'client' },
      { id: 'convert', label: 'EPUB Converter', sublabel: 'Automated format normalization', layer: 'backend' },
      { id: 'sqlite', label: 'SQLite Store', sublabel: 'Local books, tags & highlights', layer: 'cloud' },
      { id: 'reader', label: 'Dual Reader', sublabel: 'PDF + Custom EPUB Renderer', layer: 'client' },
    ],
    features: [
      'Zero-telemetry local SQLite persistence for books, highlights, bookmarks, collections, and tags',
      'Automated universal converter transforming DOCX, HTML, Markdown, TXT, and PDF files into EPUB',
      'Custom EPUB parser with full-text search index, table-of-contents navigation, and custom themes',
    ],
    details: {
      overview:
        'V A A N I ("Read. Mark. Remember.") is an offline-first document reading and automated EPUB conversion application.',
      development: [
        'Repository-backed SQLite persistence supporting Android Storage Access Framework and desktop FFI',
        'Pure Dart EPUB builder, validator, HTML annotation injector, and search index',
      ],
      result:
        'Working multi-screen offline reader application with compiled Android release APK.',
    },
  },
  {
    id: 'flatmaates',
    number: '08',
    title: 'FlatMaates',
    tagline: 'Shared Living & Flatmate Coordination Platform',
    categories: ['INFRASTRUCTURE', 'CLOUD', 'AUTOMATION'],
    featured: false,
    isMobileApp: true,
    status: 'COMPLETED',
    screenshots: ['/images/projects/flatmaates.jpg'],
    download: {
      platform: appReleases.flatmaates.platform,
      format: appReleases.flatmaates.format,
      url: publicConfig.apkUrls.flatmaatesProduction,
      version: appReleases.flatmaates.version,
      size: appReleases.flatmaates.size,
      updated: appReleases.flatmaates.releaseDate,
      buildType: appReleases.flatmaates.buildType,
      notes: appReleases.flatmaates.notes,
      betaTesting: appReleases.flatmaates.betaTesting
        ? {
            platform: appReleases.flatmaates.platform,
            format: appReleases.flatmaates.format,
            url: publicConfig.apkUrls.flatmaatesTesting,
            version: appReleases.flatmaates.betaTesting.version,
            size: appReleases.flatmaates.betaTesting.size,
            updated: appReleases.flatmaates.betaTesting.releaseDate,
            buildType: appReleases.flatmaates.betaTesting.buildType,
            notes: appReleases.flatmaates.betaTesting.notes,
          }
        : undefined,
    },
    description:
      'Shared living and flatmate operations platform designed to streamline shared expenses, chore schedules, household inventory, and automated reminders for shared accommodations.',
    technologies: [
      'Cloud Backend',
      'REST APIs',
      'Authentication',
      'State Sync',
      'Automated Reminders',
      'Android Client',
    ],
    architectureSummary:
      'Modular client-to-cloud architecture separating user authentication, shared flat/room state synchronization, expense ledger calculations, and scheduled reminder workflows.',
    architectureFlow: [
      { id: 'client', label: 'Mobile Client', sublabel: 'Shared household console (In Dev)', layer: 'client' },
      { id: 'auth', label: 'Identity & Access', sublabel: 'Room-scoped member roles', layer: 'security' },
      { id: 'backend', label: 'Sync & Ledger API', sublabel: 'Expenses · Chores · Inventory', layer: 'backend' },
      { id: 'cloud', label: 'Cloud Storage', sublabel: 'Persistent flat state & logs', layer: 'cloud' },
    ],
    features: [
      'Shared expense ledger and automated split reconciliation across flatmates',
      'Recurring chore rotation and household task status tracking',
      'Shared grocery and household inventory management',
      'Signed Android Release APK available for direct download',
    ],
    details: {
      overview:
        'FlatMaates is a shared living coordination platform built to simplify day-to-day flatmate operations without spreadsheets or scattered chat threads.',
      problem:
        'Shared apartments often struggle with fragmented expense tracking, forgotten chores, and unclear household supply ownership.',
      solution:
        'Unifying flatmate expense splits, chore rotations, and shared inventory into a single role-scoped mobile workflow backed by cloud sync.',
      result:
        'Released Android Production APK (v1.0.0, 69.7 MB) and Beta Testing APK (v1.0.0, 69.7 MB) available via /released-apps/flatmaates/.',
    },
  },
];

export const projectCategories = [
  'ALL',
  'INFRASTRUCTURE',
  'CLOUD',
  'SECURITY',
  'NETWORKING',
  'IOT',
  'AUTOMATION',
  'AI',
] as const;
