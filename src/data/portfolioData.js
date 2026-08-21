export const personalInfo = {
  name: "Dede Rahmat Fitriansyah",
  alias: "Ryunehaimu",
  titles: [
    "Software Engineer",
    "UI/UX Designer",
    "Software QA & Automation Tester",
    "Full-Stack Web Developer"
  ],
  tagline: "Building scalable web applications, robust testing pipelines, and user-centric digital experiences.",
  location: "Surakarta, Central Java, Indonesia",
  bio: "Leveraging a strong technical foundation in software development and a deep passion for user experience, I excel at transforming complex ideas into simple, intuitive applications. My work is driven by a commitment to innovation, thoughtful consideration, and crafting scalable, elegant solutions that truly meet user needs.",
  podQuote: "Tactical Analysis: Subject excels in full-stack architecture, automated QA testing, and human-centric design systems.",
  socials: {
    github: "https://github.com/Ryunehaimu",
    linkedin: "https://www.linkedin.com/in/dede-rahmat-fitriansyah-280a40276/",
    email: "dederahmat927@gmail.com",
    whatsapp: "https://wa.me/6289518368265",
    phone: "+62 895-1836-8265",
    cv: "https://drive.usercontent.google.com/download?id=1nZ0Jsn--p7nry8br5cBf_kz8Za12w7jb&export=download&authuser=0&confirm=t&uuid=fec82a97-80eb-4fd3-a0c6-36e4f3d7dea2&at=AKSUxGNN5TkgrkGtan7bilDz1Dkj:1762140634949"
  },
  stats: [
    { label: "Completed Projects", value: "11+" },
    { label: "QA Automated Test Pass Rate", value: "100%" },
    { label: "Enterprise Experience", value: "Bank BRI & Angkasa Pura" },
    { label: "Response Time", value: "< 24 Hours" }
  ]
};

export const engineeringSkills = [
  {
    id: "requirements",
    name: "Requirements Engineering",
    level: "Advanced",
    proficiency: 4,
    description: "User story mapping, business logic discovery, edge-case documentation, and PRD breakdown.",
    icon: "FileCheck"
  },
  {
    id: "design",
    name: "UI/UX & System Design",
    level: "Advanced",
    proficiency: 4,
    description: "Figma wireframing, high-fidelity prototypes, component design systems, and responsive layouts.",
    icon: "Palette"
  },
  {
    id: "construction",
    name: "Software Construction",
    level: "Advanced",
    proficiency: 4,
    description: "Full-stack web development with React, Next.js, Laravel, TypeScript, REST APIs, and SQL.",
    icon: "Code2"
  },
  {
    id: "testing",
    name: "Quality Assurance & Testing",
    level: "Expert",
    proficiency: 5,
    description: "Automated regression testing (Katalon Studio), manual black-box testing, Postman API validation, and defect tracking.",
    icon: "CheckCircle"
  },
  {
    id: "maintenance",
    name: "Maintenance & Optimization",
    level: "Intermediate",
    proficiency: 3,
    description: "Performance profiling, code refactoring, legacy code maintenance, bug patching, and continuous integration.",
    icon: "Wrench"
  }
];

export const techStack = [
  { name: "React", category: "Frontend", level: "Intermediate", color: "#61DAFB", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", category: "Frontend", level: "Intermediate", color: "#ffffff", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "TypeScript", category: "Language", level: "Advanced", color: "#3178C6", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Laravel", category: "Backend", level: "Expert", color: "#FF2D20", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
  { name: "Node.js", category: "Backend", level: "Intermediate", color: "#339933", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "MySQL", category: "Database", level: "Expert", color: "#4479A1", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Figma", category: "Design", level: "Advanced", color: "#A259FF", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "Katalon Studio", category: "QA & Testing", level: "Advanced", color: "#00C6FF", iconUrl: "https://raw.githubusercontent.com/katalon-studio/docs-images/master/katalon-studio/docs/common/katalon-logo.png" },
  { name: "Manual QA", category: "QA & Testing", level: "Expert", color: "#4CAF50", iconUrl: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png" },
  { name: "Postman", category: "QA & Testing", level: "Advanced", color: "#FF6C37", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
  { name: "Tailwind CSS", category: "Frontend", level: "Advanced", color: "#38BDF8", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Bootstrap", category: "Frontend", level: "Advanced", color: "#7952B3", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "CodeIgniter 3", category: "Backend", level: "Advanced", color: "#EE4323", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/codeigniter/codeigniter-plain.svg" },
  { name: "Python / Flask", category: "Backend / AI", level: "Intermediate", color: "#3776AB", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" }
];

export const experiences = [
  {
    id: "bri-fe",
    title: "Outsourcing Front End Engineer",
    company: "Bank Rakyat Indonesia (INDESC)",
    location: "Remote, Indonesia",
    period: "Mar 2025 – Jun 2025",
    type: "Enterprise Contract",
    tag: "Next.js & TypeScript",
    description: [
      "Transformed raw data from a Drupal backend API into a modern, dynamic, and user-friendly website for Bank BRI.",
      "Architected and developed the front-end using Next.js, TypeScript, and Tailwind CSS.",
      "Processed complex data structures from Drupal and converted them into reusable React components.",
      "Collaborated with backend teams to align data schemas and ensure efficient API integration.",
      "Successfully delivered a scalable and high-performance enterprise-grade website."
    ],
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "Drupal API", "React Components"]
  },
  {
    id: "ap-audit",
    title: "Outsourcing UI/UX Designer",
    company: "Angkasa Pura (INDESC)",
    location: "Remote, Indonesia",
    period: "Jul 2024 – Aug 2024",
    type: "Enterprise Contract",
    tag: "Audit System UI",
    description: [
      "Recruited as an outsourcing designer for the new Audit Management System.",
      "Designed UI for multiple user roles (KAP, BPK, BPKP, Special Audit, Advisory).",
      "Ensured usability and alignment with complex audit workflow requirements, improving the overall user experience."
    ],
    skills: ["Figma", "Role-based UI", "Design Systems", "Prototyping"]
  },
  {
    id: "bri-brispot",
    title: "Outsourcing UI/UX Designer",
    company: "Bank Rakyat Indonesia (INDESC)",
    location: "Remote, Indonesia",
    period: "Apr 2024 – Aug 2024",
    type: "Enterprise Contract",
    tag: "BRISPOT Dashboard",
    description: [
      "Designed and developed the BRISPOT dashboard UI for various user roles (DDB, UKO, PO, DRD, ASPI, and Regional Office).",
      "Ensured the product’s interface met usability standards and rigorous banking project requirements.",
      "Delivered a user-friendly interface that streamlined workflows across all departments."
    ],
    skills: ["Figma", "Dashboard Design", "Banking Workflow", "User Research"]
  },
  {
    id: "dgs-tester",
    title: "Software Tester (QA)",
    company: "PT Darul Global Solution",
    location: "Remote, Indonesia",
    period: "Aug 2023 – Dec 2024",
    type: "QA & Software Testing",
    tag: "API & Manual Testing",
    description: [
      "Performed manual and functional black-box testing for KOPERASI-BETAPOS, KHA Logistik, and Transport (BSA).",
      "Conducted thorough API testing using Postman to ensure TiaraAPI system reliability and data validation.",
      "Reported and tracked defects systematically to guarantee system quality before production deployment."
    ],
    skills: ["Postman", "API Testing", "Black-Box Testing", "Defect Tracking", "Bug Reporting"]
  },
  {
    id: "ap-external-audit",
    title: "Outsourcing UI/UX Designer",
    company: "Angkasa Pura (INDESC)",
    location: "Remote, Indonesia",
    period: "Jun 2023 – Aug 2023",
    type: "Enterprise Contract",
    tag: "External Audit UI",
    description: [
      "Designed an External Audit Management System UI with high focus on intuitiveness and accessibility.",
      "Ensured design alignment with project specifications and streamlined the external audit compliance flow."
    ],
    skills: ["Figma", "UI Design", "Information Architecture"]
  }
];

export const projects = [
  {
    id: "empowr",
    title: "Empowr Platform",
    category: "QA & Testing",
    subtitle: "Task-based Job Platform — University Final Project",
    shortDesc: "A task-based job platform for students and faculty. Optimized QA lifecycle by combining Automated Testing (Katalon Studio) and Manual Black-Box Testing with 100% pass rate.",
    details: `Role: QA Tester / Final Project Researcher

Empowr is a web-based task outsourcing platform for students and campus faculty. This project focused on optimizing the testing lifecycle by combining Automated Testing with Katalon Studio and Manual Black Box Testing.

Key Research Findings:
• Combined testing proved substantially more time-efficient, yielding an average execution time of 7.9536 seconds/test case compared to 13.0095 seconds/testcase for full manual testing.
• Achieved a 100% test pass rate across both execution modes.
• Scrum Framework implementation: Out of 105 total test cases, 76 repetitive modules were automated, while 29 complex and financially sensitive modules were tested manually for high-depth verification.`,
    tech: ["Katalon Studio", "Black Box Testing", "Automated Testing", "Scrum", "Laravel", "TailwindCSS", "PHP", "MySQL"],
    images: ["/images/katalon.png", "/images/EMPOWR.png"],
    github: "https://github.com/Iqius/Empowr",
    dok: "https://drive.google.com/drive/folders/1hNFrJWo440AeiGKbbQfFJhiiOnPBW9sm",
    featured: true
  },
  {
    id: "bri-website",
    title: "Main Website Bank BRI",
    category: "Web Development",
    subtitle: "Front-End Development — Bank BRI (Outsourcing INDESC)",
    shortDesc: "Enterprise front-end for Bank BRI's main portal, transforming raw Drupal backend APIs into high-performance, dynamic Next.js components.",
    details: `Recruited as an Outsourcing Front-End Developer with the main objective of building the primary digital website for Bank BRI.

Key Achievements:
1. Built modern, responsive front-end architecture using Next.js, TypeScript, and Tailwind CSS.
2. Parsed complex nested data structures from Drupal backend APIs and mapped them into modular, reusable React components.
3. Collaborated closely with backend engineers and system architects to establish unified data schemas.
4. Delivered high-speed, scalable, enterprise-ready banking portal experience.`,
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Drupal API", "React"],
    images: ["/images/BRI.png"],
    demo: "https://bri.co.id",
    featured: true
  },
  {
    id: "symptosense",
    title: "SymptoSense",
    category: "AI & Machine Learning",
    subtitle: "Naive Bayes Health Prediction System (HKI Copyright Certified)",
    shortDesc: "Predictive web application for early disease risk detection using Naive Bayes machine learning classification algorithm.",
    details: `SymptoSense predicts potential health issues and disease risks based on user-entered clinical symptoms using the Naive Bayes probability algorithm.

Features & Recognition:
• Officially registered and certified with Indonesian Copyright (HKI DGIP).
• Interactive symptom selection interface with real-time risk scoring and recommendations.
• Python Flask backend coupled with Laravel & MySQL database management.`,
    tech: ["Python", "Flask", "Naive Bayes", "Machine Learning", "Laravel", "MySQL", "Bootstrap", "JavaScript"],
    images: ["/images/Symptosense.png", "/images/Symptosense2.png"],
    github: "https://github.com/Ryunehaimu/Disease-Prediction-Naivebayes",
    demo: "https://symptosense.humicprototyping.com/",
    dok: "https://e-hakcipta.dgip.go.id/index.php/c?code=YjhiMDNlYjlkMWNlZmVmYTg3M2Y1ZWExMzAzYTBmODgK",
    featured: true
  },
  {
    id: "audit-ap",
    title: "Audit Management System",
    category: "UI/UX Design",
    subtitle: "UI/UX Design — Angkasa Pura (Outsourcing INDESC)",
    shortDesc: "Enterprise UI/UX design for Angkasa Pura's multi-role Audit Management System, tailored for KAP, BPK, BPKP, Special Audit, and Advisory.",
    details: `Recruited as an Outsourcing UI Designer to architect the comprehensive "Audit Management System New" for PT Angkasa Pura.

Achievements:
• Designed tailored dashboards and workflows for specialized corporate roles: KAP, BPK, BPKP, Special Audit, and Advisory.
• Established high-clarity information architecture and design system to streamline complex compliance reporting.`,
    tech: ["Figma", "UI/UX Design", "Enterprise Prototyping", "Design System"],
    images: ["/images/AngkasaPura.png"],
    demo: "https://www.figma.com/proto/mNYtmb6NJe3Vix01aHYABg?node-id=0-1&t=YfmXWpLhT8s5x6Qo-6",
    featured: true
  },
  {
    id: "brispot",
    title: "BRISPOT Dashboard",
    category: "UI/UX Design",
    subtitle: "UI Designer — Bank BRI (Outsourcing INDESC)",
    shortDesc: "Designed BRISPOT multi-role operational dashboard for DDB, UKO, PO, DRD, ASPI, and Regional Office banking operations.",
    details: `Designed the internal BRISPOT operations dashboard for Bank BRI to optimize workflows across organizational divisions.

Achievements:
• Custom role-based views for DDB, UKO, PO, DRD, ASPI, and Regional Office teams.
• Clean, standardized visual hierarchies facilitating fast data interpretation during daily banking routines.`,
    tech: ["Figma", "UI Design", "Data Visualization", "Prototyping"],
    images: ["/images/BRISPOT.png"],
    demo: "https://www.figma.com/proto/5qimj1j7aB7nj1I7eBIt04?node-id=0-1&t=YfmXWpLhT8s5x6Qo-6"
  },
  {
    id: "tiara",
    title: "TIARA API Testing",
    category: "QA & Testing",
    subtitle: "Postman API QA — PT. Darul Global Solution",
    shortDesc: "Conducted comprehensive automated and exploratory API testing with Postman for TIARA logistics and management web service.",
    details: `Conducted comprehensive API testing using Postman for endpoints related to authentication, payload validation, token authorization, and transaction management. Ensured zero critical regressions and high system reliability before deployment.`,
    tech: ["Postman", "REST API", "Software Testing", "Security QA", "Payload Validation"],
    images: ["/images/tiaraapi.png"]
  },
  {
    id: "telu-adventure",
    title: "TelU Adventure",
    category: "Web Development",
    subtitle: "Campus Navigation & Gamification Platform — Telkom University",
    shortDesc: "Mobile and web navigation application with gamified QR quest system and campus directory for Telkom University freshmen.",
    details: `Developed a gamified campus navigation system utilizing Flutter (mobile) and a web-based administrative management portal.

Features:
• Interactive GPS & Map-based campus directory.
• QR scan quest game engine for freshmen orientation.
• Lost and Found reporting board with status tracking.
• Admin dashboard for managing locations, quests, and announcements.`,
    tech: ["Flutter", "Firebase", "Laravel", "PHP", "MySQL", "Bootstrap", "Figma"],
    images: ["/images/telu.png", "/images/telu-1.png"],
    github: "https://github.com/medavidrahmadana/TelU-Adventure-Mobile"
  },
  {
    id: "tuntas-e-laporan",
    title: "Tuntas E-Laporan Mobile",
    category: "UI/UX Design",
    subtitle: "Mobile UI/UX — PT. Darul Global Solution",
    shortDesc: "Comprehensive mobile e-reporting system for public service complaints, TIPKOR (corruption reporting), and village fund oversight.",
    details: `Recruited as an Outsourcing UI/UX Designer for the "Tuntas E-Laporan" mobile application suite.

Supported Public Sector Reporting Modules:
• TIPKOR (Corruption reporting portal).
• Procurement of Goods/Services monitoring.
• Dana Desa (Village Fund Management).
• OTSUS (Special Autonomy Oversight).
• Public Service Complaints covering Education & Healthcare.`,
    tech: ["Figma", "UI/UX Design", "Mobile App Prototype", "Government System"],
    images: ["/images/tuntas.png"],
    demo: "https://www.figma.com/proto/GOo4bwwpFA222hbI4xpoLg/Tuntas?page-id=0%3A1&node-id=8-149&p=f&viewport=538%2C43%2C0.56&t=BYMm9N8XQwlMQEb3-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A413&show-proto-sidebar=1"
  },
  {
    id: "happyfood",
    title: "Happy Food & Restaurant Portal",
    category: "UI/UX Design",
    subtitle: "Design Thinking Case Study — Culinary Search & Merchant Suite",
    shortDesc: "Mobile consumer discovery app and desktop merchant dashboard for local culinary businesses and restaurants.",
    details: `Developed as a comprehensive Design Thinking case study tackling digital discoverability and operational management for culinary MSMEs (UMKM).

Key Modules:
• Mobile App: Geolocation restaurant search, category exploration, trending discounts.
• Merchant Dashboard: Real-time order tracking, menu inventory editor, and customer review sentiment analytics.`,
    tech: ["Figma", "Design Thinking", "Web Dashboard", "Mobile UI", "User Research"],
    images: ["/images/happyfood.png", "/images/happyfood2.png"],
    demo: "https://www.figma.com/proto/GlB3eq5FGa2ag5vcyWlTNC/Happy-Food--Desktop-Web-?page-id=112%3A2&node-id=270-99&p=f&viewport=497%2C453%2C0.4&t=0Ix7pmex08Clg2hU-1&scaling=contain&content-scaling=fixed&starting-point-node-id=270%3A99&show-proto-sidebar=1"
  },
  {
    id: "tambang-checker-kha",
    title: "Tambang Checker KHA Mobile",
    category: "UI/UX Design",
    subtitle: "Mining Asset & Operations Suite — PT. Darul Global Solution",
    shortDesc: "Mobile operations and heavy asset tracking system (fleet vehicles & smartphones) for on-site mining personnel.",
    details: `Designed an intuitive, ruggedized UI/UX system for mining field operations.

Core Modules:
• Shift Attendance / Geofenced Check-in.
• Field Data Synchronization for low-connectivity zones.
• Operational Fleet Vehicle checkout, inspection, and route logging.
• Hardware and Smartphone inventory tracking for mining crews.`,
    tech: ["Figma", "UI/UX Design", "Field Operations", "Asset Management"],
    images: ["/images/KHA.png"],
    demo: "https://www.figma.com/proto/5rFI4keMNsnj4Vfp5bbiYH/TAMBANG-CHECKER?page-id=0%3A1&node-id=552-1335&starting-point-node-id=552%3A1236&t=5LCg68EnBGOFaRmK-1"
  },
  {
    id: "carbon",
    title: "Carbon Footprint Tracker",
    category: "Web Development",
    subtitle: "Environmental Awareness & Analytics App",
    shortDesc: "Interactive web analytics app that calculates personal carbon footprint and lifestyle environmental impact with Chart.js.",
    details: `Calculates daily and monthly greenhouse gas emissions using transportation, diet, electricity consumption, and lifestyle datasets. Employs Chart.js interactive visualizations to illustrate reduction recommendations.`,
    tech: ["Laravel", "Chart.js", "MySQL", "Python", "Flask", "REST API"],
    images: ["/images/Symptosense.png"]
  }
];

export const podReports = [
  {
    id: "welcome",
    text: "Report: Tactical Support Unit Pod 042 operational. Accessing profile of Subject Dede Rahmat Fitriansyah. Status: Active & Ready."
  },
  {
    id: "experience",
    text: "Report: Career history detected with Bank Rakyat Indonesia, Angkasa Pura, and PT Darul Global Solution. High competence in QA & Frontend Engineering."
  },
  {
    id: "projects",
    text: "Proposal: Examine Project records. 11 technical initiatives cataloged across automated QA, enterprise front-end, and UI/UX design."
  },
  {
    id: "skills",
    text: "Analysis: Full SDLC proficiency verified. Software QA and test automation scored at expert tier (100% pass rate)."
  },
  {
    id: "contact",
    text: "Advisory: Communication channels open via WhatsApp, Email, and LinkedIn. Transmission response window estimated < 24 hours."
  },
  {
    id: "laser",
    text: "Targeting System Engaged: Laser emitter output at 100%. Precision hit registered."
  }
];
