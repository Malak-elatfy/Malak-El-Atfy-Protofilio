export type ProjectLinks = Partial<
  Record<"demo" | "github" | "video" | "linkedin" | "documentation" | "pitch", string>
>;
export interface Project {
  alias?: string;
  media?: string;
  signature: string;
  accent: string;
  feature?: { rank: number; title: string; cover?: string };
  study?: [string, string][];

  name: string;
  year: string;
  category: string;
  tags: string[];
  role: string;
  description: string;
  technologies: string[];
  status: string;
  story: string;
  result: string;
  cover: string;
  links: ProjectLinks;
}
export const filters = [
  "All",
  "AI & Data",
  "Embedded & IoT",
  "Robotics",
  "Software",
  "Startups",
  "Research",
];
export const projects: Project[] = [
  {
    signature: "shield",
    accent: "#4bedcc",
    feature: {
      rank: 3,
      title: "Raqeeb",
    },
    study: [
      ["Problem", "Emergency alerts still need a route when Wi-Fi is unavailable."],
      [
        "Product concept",
        "An offline-first safety wearable with four colorways and six attachment configurations.",
      ],
      [
        "Sensor integration",
        "The design combines IMU motion input and GPS location with NB-IoT, mesh connectivity and NFC.",
      ],
      [
        "Software design",
        "Separate emergency logic for children, adults and users with special needs. The alert latency goal is under 200 ms, not a measured result.",
      ],
      [
        "My contribution",
        "I designed the wearable architecture and emergency logic, specified attachment options and modeled production costs.",
      ],
    ],
    name: "Raqeeb",
    year: "2026",
    category: "Embedded & IoT",
    tags: ["Startups"],
    role: "Founder & embedded developer",
    description: "رقيب · Offline-first wearable safety device",
    technologies: ["IMU", "NB-IoT", "GPS", "LoRa mesh", "ESP-Mesh", "NFC", "ESP32-C3"],
    status: "Wearable design",
    story:
      "When Wi-Fi is unavailable, emergency alerts still need a route. I designed separate emergency logic for children, adults and users with special needs, targeting sub-200 ms alert latency. The design includes four colorways and six attachment options.",
    result: "Five subsystems · six attachment options",
    cover: "/art/grid0.webp",
    links: {
      demo: "https://drive.google.com/drive/folders/136UVCEtT87zR67xoZiUdN3hvd_cGWNpA?usp=drive_link",
      github: "",
      video: "",
      linkedin: "",
      documentation: "",
    },
    alias: "Raqeeb (رقيب) Smart Tracker",
    media: "/projects/raqeeb.webp",
  },
  {
    signature: "radar",
    accent: "#cb9aff",
    feature: {
      rank: 1,
      title: "SESHAT",
      cover: "/art/venture.webp",
    },
    study: [
      [
        "Startup vision",
        "Give Arabic-speaking founders a practical way to decide what to test before committing to a build.",
      ],
      [
        "Problem",
        "An early idea can be difficult to evaluate, especially when the next step depends on finding the right support program.",
      ],
      [
        "Solution",
        "Pair an idea-readiness assessment with relevant incubator and competition matches.",
      ],
      [
        "Product overview",
        "Arabic-first idea validation for early-stage founders. EDA pre-screening is limited to risk flags with mandatory disclaimers, not regulatory approval.",
      ],
      [
        "AI validation engine",
        "Retrieval-augmented generation connects stored context to Claude for idea assessment.",
      ],
      [
        "Target market",
        "Arabic-speaking founders, with universities and incubators as potential distribution channels.",
      ],
      [
        "Competitive positioning",
        "Language, readiness scoring and opportunity matching are combined in one workflow. This is a positioning hypothesis, not a measured market advantage.",
      ],
      ["Product roadmap", "No release schedule or planned features have been announced here."],
      [
        "My contribution",
        "I founded Sanad AI and designed the proposed B2B2C model and the limits on regulatory pre-screening.",
      ],
      ["Team", "Student team · DevOpsDays Cairo 2026."],
    ],
    name: "Sanad AI / SESHAT",
    year: "2026",
    category: "AI & Data",
    tags: ["Startups"],
    role: "Founder",
    description: "Arabic-first AI idea validation",
    technologies: ["RAG", "Chroma", "SQLite", "FastAPI", "Claude API"],
    status: "Venture project",
    story:
      "Early-stage founders need to know what to test next. Sanad scores idea readiness and matches founders with incubators and competitions. EDA pre-screening is limited to risk flags with mandatory disclaimers.",
    result: "Top 10 student teams · DevOpsDays Cairo 2026",
    cover: "/art/grid1.webp",
    links: {
      demo: "",
      github: "https://github.com/Malak-elatfy/SESHAT",
      video: "",
      linkedin: "",
      documentation: "",
    },
    media: "/projects/seshat.webp",
  },
  {
    signature: "ripple",
    accent: "#48ceff",
    name: "NUN",
    year: "2026",
    category: "AI & Data",
    tags: ["Research"],
    role: "QA, testing & data preparation",
    description: "Lake Chad water intelligence",
    technologies: ["Data QA", "Time series", "Forecasting"],
    status: "NASA Space Apps Cairo",
    story:
      "I prepared and checked 233 monthly observations across the northern and southern pools of Lake Chad (2001–2020) to support analysis of seasonal anomalies and long-term trends for a forecasting model.",
    result: "233 observations across two lake pools",
    cover: "/art/grid2.webp",
    links: {
      demo: "https://lnkd.in/evspatMJ",
      github: "",
      video: "https://lnkd.in/ez6gDDG4",
      linkedin: "",
      documentation: "",
    },
    media: "/projects/nun.webp",
  },
  {
    signature: "prism",
    accent: "#ffa869",
    name: "Lumina-X",
    year: "2025",
    category: "AI & Data",
    tags: ["Software"],
    role: "Lead game & AI developer · TESS X",
    description: "Space simulation · AI exoplanet detection",
    technologies: ["NASA data", "AI", "Simulation"],
    status: "Global Nominee",
    story:
      "I built Catch the Planet, a five-level interactive simulation that makes exoplanet detection visible using NASA data. Our team placed second locally at NASA Space Apps.",
    result: "2nd locally · NASA Space Apps Global Nominee",
    cover: "/art/grid3.webp",
    links: {
      demo: "",
      github: "",
      video: "",
      linkedin: "",
      documentation: "",
    },
    media: "/projects/lumina.webp",
  },
  {
    signature: "wind",
    accent: "#8af4b6",
    name: "AtmosSmart",
    year: "2023–24",
    category: "Embedded & IoT",
    tags: [],
    role: "Hardware & embedded developer",
    description: "Solar air purification with live monitoring",
    technologies: ["Arduino", "ESP8266", "Blynk"],
    status: "Competition build",
    story:
      "For Cairo, Alexandria and Damietta, I integrated MQ135, MQ2, PM2.5 and DHT11 sensors with a live dashboard, solar power and three filtration stages: pre-filter, HEPA and activated carbon. Top 8 at Ebhar Misr; also competed at BASEF.",
    result: "Top 8 nationwide · Ebhar Misr 2024",
    cover: "/art/grid4.webp",
    links: {
      demo: "https://drive.google.com/drive/folders/18E8mT4hK9TToNvVljT0XIJHCCvgqFxNM?usp=drive_link",
      github: "",
      video: "",
      linkedin: "",
      documentation: "",
    },
    alias: "Solar-Powered Air Purifier with IoT",
    media: "/projects/purifier.webp",
  },
  {
    signature: "agent",
    accent: "#649aff",
    name: "Research AI Agent",
    year: "2026",
    category: "AI & Data",
    tags: ["Research"],
    role: "AI & automation developer",
    description: "Automated evidence briefs",
    technologies: ["n8n", "Python"],
    status: "Built",
    story:
      "To shorten literature review, I built an agent that collects, filters and summarizes medical and technical research papers into evidence-based briefs.",
    result: "Automated collection, filtering and summarization",
    cover: "/art/grid5.webp",
    links: {
      demo: "",
      github: "https://github.com/Malak-elatfy/Research-AI-Agent",
      video: "",
      linkedin: "",
      documentation: "",
    },
    alias: "Multi-Agent Research Recruiter Agent",
  },
  {
    signature: "beacon",
    accent: "#5be3ff",
    name: "SmartGuide",
    year: "",
    category: "Embedded & IoT",
    tags: ["Robotics"],
    role: "Hardware developer",
    description: "Obstacle detection for visually impaired users",
    technologies: ["Ultrasonic sensors", "Audio alerts"],
    status: "Wearable design",
    story:
      "I designed a wearable that uses three ultrasonic sensors and audio alerts to warn users of nearby obstacles with low latency.",
    result: "Three-sensor design with audio feedback",
    cover: "/art/grid6.webp",
    links: {
      demo: "https://drive.google.com/drive/folders/1beWifB0jRYk1OHQe9rgwXFRTaPPsnTqV?usp=drive_link",
      github: "",
      video: "",
      linkedin: "",
      documentation: "",
    },
    alias: "SmartGuide Assistant",
  },
  {
    signature: "math",
    accent: "#e89aff",
    name: "Numerix",
    year: "2025–26",
    category: "Software",
    tags: [],
    role: "Software project",
    description: "Desktop numerical methods suite",
    technologies: ["Numerical analysis", "Desktop UI", "Python", "Tkinter", "SymPy", "Matplotlib"],
    status: "Implemented",
    story:
      "Convergence tables make the steps behind a solution easier to inspect. The suite implements 10+ methods including Bisection, Newton–Raphson, Gauss elimination, Jacobi and Lagrange interpolation.",
    result: "10+ numerical methods",
    cover: "/art/grid7.webp",
    links: {
      demo: "",
      github: "https://github.com/Malak-elatfy/Numerical-Methods-Algorithms",
      video: "",
      linkedin: "",
      documentation: "",
    },
    alias: "Numerical Methods Pro",
    media: "/projects/numerix.webp",
  },
  {
    signature: "sigma",
    accent: "#f7be64",
    name: "Statistical Quality Control System",
    year: "2025–26",
    category: "AI & Data",
    tags: ["Software"],
    role: "Software project",
    description: "Three-level quality decisions",
    technologies: ["Poisson modeling", "Bayesian updates"],
    status: "Implemented",
    story:
      "The system translates statistical evidence into one of three quality decisions: pass, warning or fail.",
    result: "Pass, warning and fail verdicts",
    cover: "/art/grid8.webp",
    links: {
      demo: "https://drive.google.com/drive/folders/1kyQCsDvJAAMGpDZHYt1x-aQ6hIydeouO?usp=drive_link",
      github: "https://github.com/Malak-elatfy/Statistical-Quality-Control-GUI",
      video: "",
      linkedin: "",
      documentation: "",
    },
    alias: "Statistical Quality Control (SQC) System",
    media: "/projects/sqc.webp",
  },
  {
    signature: "pulse",
    accent: "#ff87ad",
    name: "Healthcare Patient Portal",
    year: "2025–26",
    category: "Software",
    tags: [],
    role: "Software project",
    description: "A web interface for patient services",
    technologies: ["C++", "OOP", "REST API", "HTML"],
    status: "Implemented",
    story:
      "Four core classes organize the portal logic, which a REST API connects to the HTML front end.",
    result: "Four core C++ classes",
    cover: "",
    links: {
      demo: "",
      github: "https://github.com/Malak-elatfy/Digital-Healthcare-Patient-Portal",
      video: "",
      linkedin: "",
      documentation: "",
    },
    alias: "Digital Healthcare Patient Portal",
    media: "/projects/health.webp",
  },
  {
    signature: "earth",
    accent: "#64d4bb",
    name: "Climate Change Platform",
    year: "2022",
    category: "Software",
    tags: [],
    role: "Web development",
    description: "A dedicated platform for climate change",
    technologies: ["HTML", "CSS", "PHP"],
    status: "Launched in 2022",
    story:
      "I built and launched a website dedicated to climate change using HTML and CSS for the interface and PHP for the server-side logic.",
    result: "Platform launched in 2022",
    cover: "/art/climate.webp",
    links: {
      demo: "",
      github: "",
      video: "",
      linkedin: "",
      documentation: "",
    },
  },
  {
    signature: "crystal",
    accent: "#ffd67c",
    feature: {
      rank: 2,
      title: "FIKR",
      cover: "/art/quest.webp",
    },
    study: [
      [
        "The challenge",
        "How can financial literacy feel like something to practice rather than a lesson to memorize?",
      ],
      [
        "The product",
        "Our team used game mechanics to support financial literacy on a learning platform. Specific in-product missions and technical architecture have not been published here.",
      ],
      ["Competition", "FIKR was our team project for FinTech Got Talent."],
    ],
    name: "FIKR",
    year: "2026",
    category: "Software",
    tags: ["Startups"],
    role: "FinTech Got Talent · Team project",
    description: "Gamified financial literacy platform",
    technologies: [],
    status: "Competition project",
    story:
      "Our team worked on FIKR, a learning platform that uses game mechanics to teach financial literacy. We reached the top four teams in FinYology’s FinTech Got Talent.",
    result: "FinYology · Top 4 teams",
    cover: "/art/fikr.webp",
    links: {
      demo: "https://fikr-hue.vercel.app/",
    },
    media: "/projects/fikr.webp",
  },
  {
    signature: "logic",
    accent: "#a5dd69",
    name: "Logic Design Projects",
    year: "2026",
    category: "Embedded & IoT",
    tags: [],
    role: "Embedded systems",
    description: "Digital logic design projects",
    technologies: ["Digital logic"],
    status: "Project collection",
    story:
      "I explored how digital logic shapes hardware behavior through a series of embedded systems projects.",
    result: "",
    cover: "/art/logic.webp",
    links: {},
  },
  {
    signature: "scan",
    accent: "#55bbff",
    name: "Smart Security System",
    year: "2026",
    category: "Embedded & IoT",
    tags: [],
    role: "Embedded systems",
    description: "Embedded hardware for smart security",
    technologies: [],
    status: "Engineering project",
    story: "I applied embedded systems engineering to a smart security system.",
    result: "",
    cover: "/art/security.webp",
    links: {},
  },
  {
    name: "Heart Disease Risk Predictor",
    links: {},
    signature: "heart",
    accent: "#ff718d",
    category: "AI & Data",
    description: "Cardiovascular risk classification",
    story:
      "This machine learning pipeline uses statistical features from patient data to estimate the probability of heart disease.",
    technologies: ["Machine learning", "Classification"],
    tags: [],
    role: "",
    result: "",
    status: "Project",
    year: "",
    cover: "/projects/heart.webp",
  },
  {
    name: "Autonomous Medical Nurse Robot",
    links: {},
    signature: "nurse",
    accent: "#85e4fd",
    category: "Robotics",
    description: "Indoor clinical transport",
    story:
      "An autonomous robotic vehicle uses local control for transport inside clinical environments.",
    technologies: ["Edge control"],
    tags: ["Embedded & IoT"],
    role: "",
    result: "",
    status: "Project",
    year: "",
    cover: "/projects/nurse.webp",
  },
  {
    name: "Smart Home Automation Ecosystem",
    links: {},
    signature: "home",
    accent: "#ffbd85",
    category: "Embedded & IoT",
    description: "Connected lighting, climate and power",
    story:
      "A central hub connects multiple nodes for environmental control, automated lighting and remote power management.",
    technologies: ["IoT", "Home automation"],
    tags: [],
    role: "",
    result: "",
    status: "Project",
    year: "",
    cover: "/projects/home.webp",
  },
  {
    name: "IoT Agricultural Plant Monitoring System",
    links: {
      github: "https://github.com/Malak-elatfy/iot-plant-watering-system",
      demo: "https://drive.google.com/drive/folders/1AT5TVUavne64shoGyvjUhc_rTersQqr5?usp=drive_link",
    },
    signature: "plant",
    accent: "#a0ed72",
    category: "Embedded & IoT",
    description: "Soil moisture and nutrient monitoring",
    story:
      "A multi-sensor farming module tracks moisture and nitrogen, phosphorus and potassium levels in soil.",
    technologies: ["Moisture sensing", "NPK sensing"],
    tags: [],
    role: "",
    result: "",
    status: "Project",
    year: "",
    cover: "/projects/plant.webp",
  },
  {
    name: "IoT Urban Air Pollution Monitoring System",
    links: {
      github: "https://github.com/Malak-elatfy/iot-air-pollution-monitoring-system",
      demo: "https://drive.google.com/drive/folders/1t-VKCVJeGFcyJKoDiDrb2yESHa_LDjY1?usp=drive_link",
    },
    signature: "urban",
    accent: "#72cedf",
    category: "Embedded & IoT",
    description: "Distributed air-quality monitoring",
    story:
      "Environmental sensor nodes log particulate concentrations and air quality indices across an urban setting.",
    technologies: ["PM2.5", "PM10", "AQI"],
    tags: [],
    role: "",
    result: "",
    status: "Project",
    year: "",
    cover: "/projects/urban.webp",
  },
  {
    name: "Hand & Body Motion Hazard Detector",
    links: {
      github: "https://github.com/Malak-elatfy/Hand-body-detector",
      demo: "https://drive.google.com/drive/folders/1G1k1kQf3AXK9J8cZuAv-eMzwYe4mK7qq?usp=drive_link",
    },
    signature: "motion",
    accent: "#62e9ce",
    category: "AI & Data",
    description: "Assistive motion detection",
    story:
      "Computer vision tracks hand and body movement to help identify hazards for people with motor disabilities.",
    technologies: ["Computer vision"],
    tags: [],
    role: "",
    result: "",
    status: "Project",
    year: "",
    cover: "/projects/motion.webp",
  },
  {
    name: "Smart WiFi-Controlled Wheelchair",
    links: {},
    signature: "chair",
    accent: "#ce9bff",
    category: "Embedded & IoT",
    description: "Accessible mobility with remote controls",
    story: "A web interface lets the user control a wheelchair remotely over WiFi.",
    technologies: ["WiFi", "Web controls"],
    tags: ["Robotics"],
    role: "",
    result: "",
    status: "Project",
    year: "",
    cover: "/projects/chair.webp",
  },
  {
    name: "Let's Code & Learn",
    links: {},
    signature: "learn",
    accent: "#69bcff",
    category: "Software",
    description: "Visual programming for children",
    story:
      "A gamified web learning environment introduces programming fundamentals through Scratch.",
    technologies: ["Scratch"],
    tags: [],
    role: "",
    result: "",
    status: "Project",
    year: "",
    cover: "/projects/learn.webp",
  },
  {
    name: "Super Scratch Maker",
    links: {
      github: "https://github.com/Malak-elatfy/Super-Scratch-maker",
      demo: "https://drive.google.com/drive/folders/1tBdRku3FiAbO7AEJTdIeb7YIt5T8NY38?usp=drive_link",
    },
    signature: "maker",
    accent: "#f694d9",
    category: "Software",
    description: "Make and play games",
    story:
      "Children can build games in Make mode or choose a ready-made game with different difficulty levels in Play mode.",
    technologies: ["Scratch"],
    tags: [],
    role: "",
    result: "",
    status: "Project",
    year: "",
    cover: "/projects/maker.webp",
  },
  {
    name: "StatScope",
    links: {
      github: "https://github.com/Malak-elatfy/state-scope",
    },
    signature: "stats",
    accent: "#619eff",
    category: "AI & Data",
    description: "Statistical analysis and probability",
    story:
      "A Tkinter desktop tool for confidence intervals and hypothesis tests on means, variances and proportions. It supports CSV data and a simulated demo dataset.",
    technologies: ["Python", "Tkinter", "pandas", "NumPy", "SciPy", "Matplotlib"],
    tags: ["Software"],
    role: "",
    result: "",
    status: "Source available",
    year: "",
    cover: "/projects/stats.webp",
  },
  {
    name: "Virtual Process Manager",
    links: {
      github: "https://github.com/Malak-elatfy/process-manager",
    },
    signature: "process",
    accent: "#be98ff",
    category: "Software",
    description: "Process management dashboard",
    story: "A visual dashboard for viewing processes and system resource usage.",
    technologies: [],
    tags: [],
    role: "",
    result: "",
    status: "Source available",
    year: "",
    cover: "/projects/process.webp",
  },
  {
    name: "University Course Enrollment System",
    links: {
      github: "https://github.com/Malak-elatfy/university-course-enrollment",
    },
    signature: "enrollment",
    accent: "#ffc974",
    category: "Software",
    description: "Course enrollment dashboard",
    story: "A university dashboard for managing course enrollment.",
    technologies: [],
    tags: [],
    role: "",
    result: "",
    status: "Source available",
    year: "",
    cover: "/projects/enrollment.webp",
  },
];
export const tracks = [
  [
    "Programming",
    "Data Analysis",
    "Machine Learning",
    "AI Applications",
    "RAG & LLMs",
    "Agentic AI",
    "Intelligent AI Products",
  ],
  [
    "Robotics",
    "Arduino",
    "Sensors",
    "Embedded Programming",
    "IoT",
    "ESP8266 / ESP32",
    "LoRa & Mesh",
    "Smart Wearables",
  ],
  [
    "Innovation Competitions",
    "Idea Development",
    "Business Models",
    "Market Validation",
    "Product Development",
    "Startup Founder",
    "Product Strategy",
  ],
];
export const links = [
  [7, 2, 3, 3, 1, 5, 1],
  [6, 4, 6, 4, 4, 4, 0, 0],
  [3, 1, 0, 1, 0, 1, 0],
];
export const timeline = [
  {
    year: 2020,
    stage: "The Initiation",
    skills: "Scratch · Visual programming · Arduino · Embedded programming",
    projects: [],
    experience: "",
    milestones: [],
  },
  {
    year: 2021,
    stage: "First Trophies",
    skills: "Creative problem solving · Line-following robotics",
    projects: [],
    experience: "",
    milestones: [
      {
        title: "Creative Child Festival · 1st place in Egypt and the Middle East",
        category: "Winner",
      },
      {
        title: "Robot Challenge Egypt · 1st place in Programming with a line-following robot",
        category: "Winner",
      },
    ],
  },
  {
    year: 2022,
    stage: "Sustainability Drive",
    skills:
      "Sustainable development · SDG leadership · Scientific research · Embedded systems · HTML / CSS · PHP",
    projects: [10],
    experience: "University of Missouri & Egyptian Ministry of Planning",
    milestones: [
      {
        title: "Start Your Future / Pioneers 2030 · 1st nationwide, Best Project for SDGs",
        category: "Winner",
      },
      {
        title: "Arab Council for the Gifted and Talented · 1st Place Runner-Up",
        category: "Runner-up",
      },
      {
        title: "BASEF Finals · Bibliotheca Alexandrina, following ISEF qualification",
        category: "Scientific research · Embedded systems · Finalist",
      },
      {
        title: "Official representation of Egypt at the UN Climate Change Conference (COP27)",
        category: "Representation",
      },
    ],
  },
  {
    year: 2023,
    stage: "IoT & Core Scaling",
    skills: "Solar filtration · Sensor integration · Python · IoT",
    projects: [4],
    experience: "Discovery Ambassadors Team",
    milestones: [
      {
        title: "ISEF / BASEF · National semi-finalist",
        category: "Semi-finalist",
      },
      {
        title: "AtmosSmart · Solar air purification and sensor integration",
        category: "Project",
      },
      {
        title: "Climathon Hackathon · Innovation Hacker",
        category: "Participant",
      },
    ],
  },
  {
    year: 2024,
    stage: "Robotic Championship & Incubation",
    skills: "Robotics · IoT dashboards · Deep learning fundamentals · EV3 · Assistive technology",
    projects: [4],
    experience: "NVIDIA Deep Learning Institute · Green Aura",
    milestones: [
      {
        title: "RoboCupJunior Egypt · EV3 Rescue Maze, 2nd place & First Superteam",
        category: "Robotics",
      },
      {
        title: "Ebhar Misr · Technology, Top 8 nationwide",
        category: "Technology",
      },
      {
        title: "ISEF / BASEF Finals · Third consecutive year on the competition circuit",
        category: "Finalist",
      },
      {
        title: "RoboCupJunior · Qualified for the World Finals in Germany",
        category: "Qualification",
      },
    ],
  },
  {
    year: 2025,
    stage: "Incubation & Global Nomination",
    skills: "AI simulation · Game development · Innovation",
    projects: [3],
    experience: "Horus University Egypt · InnovEgypt",
    milestones: [
      {
        title:
          "NASA International Space Apps Challenge · Lumina-X Space Simulation, 2nd locally & Global Nominee",
        category: "Global nominee",
      },
      {
        title: "InnovEgypt · TIEC / ITIDA · Top Achiever",
        category: "Training",
      },
      {
        title: "UGRF, Nile University · National Finalist in Sustainable Development",
        category: "Finalist",
      },
    ],
  },
  {
    year: 2026,
    stage: "Present",
    skills:
      "RAG · Time-series analysis · Agentic workflows · Business modeling · n8n · Full-stack development · Data engineering · Digital logic · Product management · Digital marketing",
    projects: [0, 1, 2, 5, 11, 12, 13],
    experience:
      "ITIDA / TIEC · Attijariwafa Bank Egypt · Rally-HUE · DEPI · Sprints × Microsoft · Freelancing",
    milestones: [
      {
        title: "DevOpsDays Cairo · Sanad AI, Top 10 student teams",
        category: "Top 10",
      },
      {
        title: "Rally Egypt Entrepreneurship Competition · National Semi-Finalist",
        category: "Semi-finalist",
      },
      {
        title: "Global Entrepreneurship Festival (GEF) · Qualified to pitch, Nov 6–8",
        category: "Pitch selection",
      },
      {
        title: "IEEE CASS Student Design Competition",
        category: "Finalist",
      },
      {
        title: "FinYology · FinTech Got Talent — FIKR, gamified financial literacy platform",
        category: "Top 4 teams",
      },
      { title: "Red Stone Competition · Embedded systems", category: "Finalist" },
    ],
  },
];
export const experience = [
  [
    [
      "Aug 17 – Oct 15, 2026",
      "ITIDA / TIEC",
      "Data Analysis Intern",
      "At the TIEC Innovation Hub in Smart Village, Cairo, I worked with senior researchers on generative AI, LLMs and agentic AI, running experiments and interpreting results for publications and presentations.",
    ],
    [
      "August 2026",
      "Attijariwafa Bank Egypt",
      "AI Major & IT Department · Summer Intern",
      "Co-built an LLM-powered retrieval-augmented generation system.",
    ],
    [
      "June 2026",
      "FlyRank AI",
      "AI Marketing Intern",
      "Connected AI marketing concepts to real job-market use cases.",
    ],
    [
      "Sept 2025 – July 2029",
      "Horus University Egypt",
      "Faculty of Artificial Intelligence",
      "Level 2 · GPA: Very Good · New Damietta, Egypt · Expected graduation July 2029",
    ],
    ["2026", "Digital Egypt Pioneers Initiative (DEPI)", "Data Engineering Intern"],
    ["2026", "Independent work", "Freelancing"],
  ],
  [
    ["Nov – Dec 2026", "MCC, HUE", "Autonomous Robotics Speaker"],
    ["Oct 2026 – Present", "Rally-HUE", "Head of Business Development"],
    ["From Sept 2025", "iCareer", "Ambassador"],
    ["From Sept 2024", "Engineering Science Sphere Society", "Vice Head of Engineering"],
    ["Mar 2024 – Mar 2025", "Green Aura Sustainability Initiative", "Head of Multimedia"],
    [
      "Dec 2023 – June 2026",
      "Discovery Ambassadors Team",
      "Head Graphic Designer · STEM.org and Innovate STEM certified",
    ],
  ],
  [
    ["November 2026", "DEDI Bootcamp", "Mansoura · UNDP"],
    ["Oct 3–5, 2026", "Techne Summit", "Attendee"],
    [
      "September 2026",
      "TechTank Hackathon",
      "Creativa Damietta · Rally Startup Festival attendee, Sept 30",
    ],
    [
      "July – Sept 2026",
      "Future Entrepreneurship Sessions",
      "American Center, U.S. Embassy · ASPIRE",
    ],
    [
      "August 2026",
      "DMZ Cairo",
      "Pre-Incubation Program · Also participated in Instant AI Hackathon",
    ],
    ["July 2026", "AI for Medical Applications", "Certificate"],
    ["Mar 8–18, 2026", "Rally Acceleration Program", "HUE · 12 hours"],
    ["2025", "InnovEgypt", "TIEC / ITIDA · Certified Technological Innovator, 45-hour bootcamp"],
    ["2024", "NVIDIA Deep Learning Institute", "Fundamentals of Deep Learning · September"],
    ["2024", "Ebhar Misr", "Graduate & Innovator"],
    [
      "2022",
      "Sustainable Development & SDGs Leadership",
      "University of Missouri & Egyptian Ministry of Planning",
    ],
    ["", "Young Researcher Program", "Ministry of Education"],
    ["2026", "Sprints × Microsoft", "Advanced AI & Machine Learning · Certificate"],
    ["2026", "Sprints × Microsoft", "Digital Marketing"],
  ],
];
export const skills = [
  [
    "AI & Machine Learning",
    "Predictive modeling · Deep learning basics · Prompt engineering · n8n · Claude API · RAG · FastAPI · Streamlit",
    "NVIDIA deep learning training → NASA Space Apps → RAG at Attijariwafa Bank",
    1,
  ],
  [
    "Data Science & Analytics",
    "Data engineering · NumPy · SymPy · Matplotlib · Chroma · SQLite",
    "From numerical methods to quality-checking lake observations for NASA Space Apps.",
    2,
  ],
  [
    "Embedded Systems & IoT",
    "Digital logic · Arduino · NodeMCU · ESP32 · LoRa · ESP-Mesh · Circuit planning · 3D enclosure design",
    "Sensor dashboards in AtmosSmart → offline-first mesh design in Raqeeb.",
    0,
  ],
  [
    "Software Development",
    "Python · Django · PyQt5 · Tkinter · C / C++ · JavaScript · HTML / CSS · PHP · Java · Scratch",
    "Building desktop tools and connecting a C++ application to a web interface.",
    9,
  ],
  [
    "Robotics",
    "Sensor integration · Obstacle detection · Embedded programming",
    "From Rescue Maze competition to speaking on autonomous robotics at HUE.",
    6,
  ],
  [
    "Entrepreneurship & Product",
    "Product management · Design thinking · Business Model Canvas · Market validation · Feasibility · Financial modeling · Go-to-market · Pitching · Project management",
    "InnovEgypt training → Rally acceleration → wearable business modeling.",
    0,
  ],
  [
    "Research & Problem Solving",
    "Scientific methods · Academic and technical writing · LaTeX · Overleaf · APA · BibTeX",
    "Research experiments at TIEC and automating evidence reviews.",
    5,
  ],
  [
    "Marketing & Leadership",
    "Digital marketing · AI marketing · Brand identity · Photoshop · Illustrator · UI/UX concepts · Motion design · Content creation · Partnerships · Events · Team leadership",
    "From graphic design at Discovery Ambassadors to cross-functional business development at Rally-HUE.",
    1,
  ],
] as const;
export const socials = [
  "https://github.com/Malak-elatfy",
  "https://www.linkedin.com/in/malak-elatfy-168915328",
  "mailto:malakelatfy75@gmail.com",
];
export const nav = [
  "Home",
  "About",
  "Journey",
  "Projects",
  "Startups",
  "Skills",
  "Achievements",
  "Experience",
  "Contact",
];
export const roles = ["AI Engineer", "Embedded Systems Builder", "Startup Founder"];
export const ventures = [
  {
    id: 1,
    model:
      "A proposed B2B2C model through universities and incubators. The platform reached the top 10 student teams at DevOpsDays Cairo 2026.",
    flow: ["Idea intake", "Retrieval + Claude", "Readiness & matching"],
  },
  {
    id: 0,
    model:
      "Proposed hardware sales, school packages and SaaS behavioral reports. Estimated bill of materials: 990–1,297 EGP. Retail target: 2,999 EGP, with modeled break-even around 112 units. Refined during Rally acceleration.",
    flow: ["Motion + location", "Emergency logic", "Offline mesh alerts"],
  },
];
export const undatedAward = "ICEAlex Hackathon · Top 75 of 300 teams";
export const approach = ["Learn", "Experiment", "Engineer", "Validate", "Build", "Impact"];
export const bio = [
  "I started with robots. Getting a sensor to respond to a real obstacle taught me something I still bring to every project: test the idea where it needs to work.",
  "Today I study AI and Data Science at Horus University Egypt. My work moves between intelligent software, connected hardware and research — from visualizing exoplanets with NASA data to designing a wearable that can send alerts without Wi-Fi.",
  "As a founder and business development lead at Rally-HUE, I work with others to ask a different set of questions. Who needs this? What would it cost? What should we test next?",
];

export const roleDetails = [
  "I build AI simulations, research agents and retrieval systems.",
  "I connect sensors, microcontrollers and offline networks in wearable devices.",
  "I turn ideas into product designs and test their business assumptions.",
];
export const trackNames = ["AI Engineering", "Embedded Systems", "Entrepreneurship"];
// Each lane references the source records, not the general skill roadmap.
export type YearPoint =
  | { topic: string; detail: string }
  | { project: number }
  | { award: number }
  | { experience: [number, number] };
type Chapter = {
  line: string;
  lanes: [YearPoint[], YearPoint[], YearPoint[]];
  shared: YearPoint[];
};
export const chapters: Record<number, Chapter> = {
  "2020": {
    line: "From Scratch blocks to my first Arduino logic.",
    lanes: [
      [
        {
          topic: "Scratch",
          detail: "Visual programming fundamentals and block-based logic.",
        },
      ],
      [
        {
          topic: "Arduino",
          detail: "First steps in hardware logic and embedded programming.",
        },
      ],
      [],
    ],
    shared: [],
  },
  "2021": {
    line: "A robot followed a line. My first trophies followed.",
    lanes: [
      [],
      [
        {
          award: 1,
        },
      ],
      [],
    ],
    shared: [
      {
        award: 0,
      },
    ],
  },
  "2022": {
    line: "Climate action moved from a web platform to COP27.",
    lanes: [
      [
        {
          project: 10,
        },
      ],
      [
        {
          award: 2,
        },
      ],
      [
        {
          award: 0,
        },
      ],
    ],
    shared: [
      {
        award: 1,
      },
      {
        experience: [2, 10],
      },
      {
        award: 3,
      },
    ],
  },
  "2023": {
    line: "An idea for cleaner air became connected hardware.",
    lanes: [
      [
        {
          topic: "Python",
          detail: "Advanced programming and core software development.",
        },
      ],
      [
        {
          project: 4,
        },
        {
          topic: "IoT systems",
          detail: "Embedded programming and connected sensor networks.",
        },
      ],
      [
        {
          award: 2,
        },
      ],
    ],
    shared: [
      {
        award: 0,
      },
      {
        experience: [1, 5],
      },
    ],
  },
  "2024": {
    line: "Robots navigated mazes. I started exploring deep learning.",
    lanes: [
      [
        {
          experience: [2, 8],
        },
      ],
      [
        {
          award: 0,
        },
        {
          project: 4,
        },
        {
          award: 1,
        },
        {
          award: 2,
        },
        {
          experience: [2, 9],
        },
        {
          award: 3,
        },
      ],
      [
        {
          topic: "Ebhar Misr incubation",
          detail: "Two weeks developing assistive devices for people with disabilities.",
        },
      ],
    ],
    shared: [
      {
        experience: [1, 3],
      },
      {
        experience: [1, 4],
      },
    ],
  },
  "2025": {
    line: "From robot mazes to the search for exoplanets.",
    lanes: [
      [
        {
          project: 3,
        },
        {
          award: 0,
        },
        {
          experience: [0, 3],
        },
      ],
      [],
      [
        {
          award: 1,
        },
        {
          experience: [2, 7],
        },
      ],
    ],
    shared: [
      {
        award: 2,
      },
      {
        experience: [1, 2],
      },
    ],
  },
  "2026": {
    line: "Research met real-world needs, from lake data to safety wearables.",
    lanes: [
      [
        {
          topic: "n8n · Agentic AI & ML research",
          detail: "Engineering n8n workflows and researching and developing AI/ML models.",
        },
        {
          experience: [2, 12],
        },
        { experience: [0, 4] },
        { project: 2 },
        {
          project: 5,
        },
        {
          project: 1,
        },
        {
          experience: [0, 0],
        },
        {
          experience: [0, 1],
        },
        {
          experience: [0, 2],
        },
        {
          experience: [2, 5],
        },
      ],
      [
        {
          project: 0,
        },
        { project: 12 },
        { project: 13 },
        { award: 5 },
        {
          experience: [1, 0],
        },
        {
          award: 3,
        },
      ],
      [
        {
          project: 11,
        },
        { award: 4 },
        { topic: "Product management", detail: "Product development and business strategy." },
        { experience: [2, 13] },
        { project: 1 },
        {
          project: 0,
        },
        {
          award: 0,
        },
        {
          award: 1,
        },
        {
          award: 2,
        },
        {
          experience: [1, 1],
        },
        {
          experience: [2, 6],
        },
        {
          experience: [2, 4],
        },
        {
          experience: [2, 3],
        },
      ],
    ],
    shared: [
      {
        experience: [0, 5],
      },
      {
        topic: "Advanced full-stack development",
        detail: "Enterprise automation integrations.",
      },
      {
        experience: [2, 0],
      },
      {
        experience: [2, 1],
      },
      {
        experience: [2, 2],
      },
    ],
  },
};
export const photos: Record<number, [string, string][]> = {
  "2020": [["/journey/initiation-2020.webp", "Initiation Certificate 2020"]],
  "2021": [
    ["/journey/rc-egypt-2021.webp", "RC Egypt 2021 — Robot Challenge National Championship"],
  ],
  "2022": [
    ["/journey/tv-interview-2022.webp", "TV Interview — Egyptian National Channel 2022"],
    ["/journey/missouri.webp", "University of Missouri & SDGs Certificate"],
    ["/projects/pioneers.webp", "Start Your Future · Pioneers 2030"],
  ],
  "2023": [["/journey/solar-purifier-2024.webp", "Solar Purifier ISEF Project Display Board"]],
  "2024": [
    [
      "/journey/rcj-trophies-2024.webp",
      "RoboCup Egypt 2024 — First SuperTeam & Second Place Trophies",
    ],
    ["/journey/rcj-second.webp", "RoboCupJunior Egypt 2024 — Second Place Certificate"],
    ["/journey/basef-2024.webp", "BASEF 2024 Finals"],
    ["/journey/pitch-2024.webp", "Ebhar Misr Incubation — Project Pitch"],
    ["/projects/green.webp", "Green Aura"],
    ["/projects/nvidia.webp", "NVIDIA · Fundamentals of Deep Learning"],
  ],
  "2025": [
    ["/journey/nasa-2025-photo.webp", "NASA Space Apps Challenge — Global Nomination"],
    ["/journey/ugrf.webp", "UGRF Finalist Certificate — Nile University"],
    ["/projects/innov.webp", "InnovEgypt"],
  ],
  "2026": [
    ["/journey/rally-egypt-2026.webp", "Rally Egypt 2026 — Entrepreneurship Competition"],
    ["/journey/image.webp", "Rally Acceleration Program — Certificate of Completion"],
    ["/projects/devops.webp", "DevOpsDays Cairo"],
    ["/projects/medical-ai.webp", "AI for Medical Applications"],
    ["/projects/rally-head.webp", "Head of Business Development · Rally-HUE"],
  ],
};
