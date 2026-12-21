export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" }
];

export const SOCIAL_LINKS = {
  github: "https://github.com/Kaucikan/",
  linkedin: "https://linkedin.com/in/kaucikan-g-2434a5296/",
  email: "mailto:gkaucikan@gmail.com",
  emailDisplay: "gkaucikan@gmail.com",
  phone: "tel:+919952720372",
  phoneDisplay: "+91 9952720372"
};

export const STATS = [
  { id: "cgpa", value: "8.41", label: "CGPA", icon: "graduation" },
  { id: "projects", value: "6+", label: "Featured Projects", icon: "code" },
  { id: "internships", value: "3", label: "Internships", icon: "briefcase" },
  { id: "records", value: "93K+", label: "Records Processed", icon: "database" },
  { id: "images", value: "10K+", label: "Training Images", icon: "image" }
];

export const ABOUT_BULLETS = [
  "Building reliable ETL/ELT pipelines",
  "Developing React.js and FastAPI applications",
  "Applying computer vision to safety problems"
];

export const EDUCATION = [
  {
    title: "B.Tech CSBS",
    sub: "Oct 2023 - Mar 2027",
    meta: "CGPA 8.41/10"
  },
  {
    title: "Higher Secondary (State Board)",
    sub: "GHSS Zuzuvadi • Jun 2022 - May 2023",
    meta: "79.33%"
  }
];

export const SERVICES = [
  {
    title: "Data Engineering",
    description: "ETL/ELT pipelines, data modeling, incremental loading and data quality",
    icon: "database"
  },
  {
    title: "Frontend",
    description: "Responsive interfaces with React.js and Tailwind CSS",
    icon: "monitor"
  },
  {
    title: "Backend",
    description: "REST APIs and authentication with FastAPI, Node.js and Express.js",
    icon: "server"
  },
  {
    title: "Databases",
    description: "MySQL, PostgreSQL, MongoDB and Supabase",
    icon: "layers"
  },
  {
    title: "Cloud & BI",
    description: "AWS services, Azure fundamentals and Power BI reporting",
    icon: "cloud"
  },
  {
    title: "Computer Vision",
    description: "Real-time detection with OpenCV, MediaPipe and YOLOv8",
    icon: "eye"
  }
];

export const SKILL_CATEGORIES = [
  { id: "languages", label: "Languages" },
  { id: "aicv", label: "AI/CV" },
  { id: "data", label: "Data" },
  { id: "cloud", label: "Cloud & Tools" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" }
];

export const SKILL_DATA = {
  frontend: [
    { code: "Re", name: "React.js" },
    { code: "Nx", name: "Next.js" },
    { code: "H5", name: "HTML5" },
    { code: "C3", name: "CSS3" },
    { code: "TW", name: "Tailwind CSS" },
    { code: "ST", name: "Stitch" },
    { code: "RW", name: "Responsive Web Development" }
  ],
  backend: [
    { code: "Nd", name: "Node.js" },
    { code: "Ex", name: "Express.js" },
    { code: "FA", name: "FastAPI" },
    { code: "Dj", name: "Django" },
    { code: "API", name: "RESTful APIs" },
    { code: "CD", name: "CRUD" },
    { code: "AU", name: "Authentication" },
    { code: "AT", name: "API Testing" }
  ],
  database: [
    { code: "My", name: "MySQL" },
    { code: "PG", name: "PostgreSQL" },
    { code: "MG", name: "MongoDB" },
    { code: "SB", name: "Supabase" }
  ],
  data: [
    { code: "ET", name: "ETL/ELT" },
    { code: "DM", name: "Data Modeling" },
    { code: "IL", name: "Incremental Loading" },
    { code: "DV", name: "Data Validation" },
    { code: "AS", name: "Apache Spark" },
    { code: "PS", name: "PySpark" },
    { code: "DB", name: "Databricks" },
    { code: "PB", name: "Power BI" }
  ],
  cloud: [
    { code: "S3", name: "AWS S3" },
    { code: "GL", name: "Glue" },
    { code: "LM", name: "Lambda" },
    { code: "RD", name: "Redshift" },
    { code: "AZ", name: "Azure Fundamentals" },
    { code: "GT", name: "Git" },
    { code: "GH", name: "GitHub" },
    { code: "RN", name: "Render" },
    { code: "VC", name: "Vercel" },
    { code: "CU", name: "Cursor" },
    { code: "CL", name: "Claude" },
    { code: "CP", name: "GitHub Copilot" },
    { code: "PE", name: "Prompt Engineering" }
  ],
  languages: [
    { code: "PY", name: "Python" },
    { code: "SQ", name: "SQL" },
    { code: "JS", name: "JavaScript" }
  ],
  aicv: [
    { code: "CV", name: "OpenCV" },
    { code: "MP", name: "MediaPipe" },
    { code: "Y8", name: "YOLOv8" }
  ]
};

export const PROJECTS = [
  {
    id: "fmcg-etl",
    brand: "Data Engineering",
    title: "FMCG Data Integration & Incremental ETL Pipeline",
    previewType: "etl",
    points: [
      "Bronze-Silver-Gold pipeline processing 93,456 records across 19 tables from AWS S3",
      "Integrates parent and subsidiary FMCG data",
      "Incremental Delta Lake loads, cleansing, deduplication and validation",
      "Databricks Jobs for automated, idempotent runs"
    ],
    tags: ["AWS S3", "Databricks", "PySpark", "Delta Lake", "SQL"]
  },
  {
    id: "cognidrive",
    brand: "Computer Vision & Full Stack",
    title: "CogniDrive: AI-Powered Driver Monitoring",
    previewType: "cv",
    points: [
      "Identifies 7+ behavioral indicators in real time, about 175 ms latency",
      "Driver-state analysis with OpenCV and MediaPipe",
      "FastAPI services and React.js views for live monitoring and risk events"
    ],
    tags: ["Python", "OpenCV", "MediaPipe", "FastAPI", "React.js"]
  },
  {
    id: "ppe-management",
    brand: "Safety AI & Web Dashboard",
    title: "PPE Management System",
    previewType: "safety",
    points: [
      "YOLOv8 body-harness detection trained on 10,000+ images",
      "Violation detection with screenshot evidence, logs and email alerts",
      "React.js dashboard with safety tracking and inventory management",
      "1st Prize, Intercollege Technical Project Expo"
    ],
    tags: ["YOLOv8", "Python", "OpenCV", "FastAPI", "React.js", "Supabase"]
  }
];

export const EXPERIENCES = [
  {
    role: "Full Stack Intern",
    company: "PixelTre Solutions • Hosur",
    period: "Dec 2026 - Present",
    description:
      "Working as a Full Stack Intern at PixelTre Solutions in Hosur."
  },
  {
    role: "Azure Intern",
    company: "Titan Company Limited",
    period: "Dec 2025 - Jan 2026",
    description:
      "Worked with Microsoft Intune and Azure fundamentals for enterprise device management, asset tracking, data validation and IT operations across multiple device categories."
  },
  {
    role: "IT Intern",
    company: "Titan Company Limited",
    period: "Jun 2025 - Jul 2025",
    description:
      "Audited and reconciled IT asset records, identified duplicate, missing and inconsistent entries, and standardized data for tracking and reporting."
  }
];

export const AWARDS_LIST = [
  "1st Prize, Intercollege Technical Project Expo",
  "1st Prize, Logical Coding Competition, College Technical Symposium",
  "Participant, TN Impact State-Level Hackathon",
  "Completed multiple freelance full-stack projects for external clients"
];

export const LEADERSHIP_LIST = [
  "Placement Student Coordinator, CSBS: coordinated placement activities and communication",
  "Conference & Symposium Coordinator, CSBS: planned and hosted departmental events"
];

export const STRENGTHS = [
  "Leadership",
  "Communication",
  "Teamwork",
  "Problem Solving",
  "Event Coordination",
  "Adaptability"
];

export const CERTIFICATIONS = [
  "SQL Querying (IBM/Coursera)",
  "Data Engineering Foundations (LinkedIn Learning, Jun 2026)"
];

export const FOOTER_TECH_STACK = ["Python", "SQL", "PySpark", "React.js", "FastAPI"];
