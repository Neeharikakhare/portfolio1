export const profile = {
  name: "Neeharika Khare",
  roles: [
    "Computer Science Student",
    "Full Stack Developer",
    "AI & ML Enthusiast",
    "Future SAP BTP Developer",
    "B.Tech CSE Undergraduate",
  ],
  location: "Bhopal, India",
  phone: "+91 7000841781",
  email: "neehrikakhare98@gmail.com",
  linkedin: "https://linkedin.com/in/neeharika-khare-aa5214338",
  github: "https://github.com/Neeharikakhare",
  summary:
    "Computer Science undergraduate (B.Tech, 2027) with hands-on full-stack development experience across React.js, Node.js, MongoDB, and Python, and a strong foundation in databases, data structures, and problem-solving. Quick learner with practical exposure to end-to-end application design, workflow automation, and cloud-hosting concepts. Seeking to begin a career on SAP Business Technology Platform (SAP BTP), applying strong analytical thinking, coding fundamentals, and a builder's mindset to enterprise cloud application development.",
};

export const education = [
  {
    degree: "B.Tech, Computer Science Engineering",
    school: "Sagar Institute of Research and Technology, Bhopal",
    period: "Expected July 2027",
    detail: "Coursework spanning data structures, algorithms, databases, and full-stack development.",
  },
  {
    degree: "12th Grade (CBSE) — 85%",
    school: "MLB Girls School, Bhopal",
    period: "Jan 2023",
    detail: "",
  },
  {
    degree: "10th Grade (CBSE) — 91%",
    school: "MLB Girls School, Bhopal",
    period: "Jan 2022",
    detail: "",
  },
];

export const skillGroups = [
  {
    label: "Programming & Core CS",
    skills: [
      { name: "Python", level: 80 },
      { name: "JavaScript", level: 85 },
      { name: "C", level: 70 },
      { name: "C++", level: 70 },
      { name: "Data Structures & Algorithms", level: 65 },
    ],
  },
  {
    label: "Web & Full-Stack",
    skills: [
      { name: "React.js", level: 88 },
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 80 },
      { name: "REST APIs", level: 82 },
      { name: "HTML / CSS", level: 90 },
    ],
  },
  {
    label: "Databases & Cloud",
    skills: [
      { name: "MongoDB", level: 82 },
      { name: "MySQL", level: 70 },
      { name: "AWS Elastic Beanstalk", level: 60 },
      { name: "SAP BTP (Learning)", level: 40 },
    ],
  },
  {
    label: "Data & Tools",
    skills: [
      { name: "Power BI", level: 65 },
      { name: "Machine Learning (Basics)", level: 55 },
      { name: "Git / GitHub", level: 85 },
    ],
  },
];

export const softSkills = [
  { name: "Project Management",       icon: "🗂️" },
  { name: "Adaptability to Change",   icon: "🔄" },
  { name: "Customer Orientation",     icon: "🤝" },
  { name: "Collaboration",            icon: "👥" },
  { name: "Team Building",            icon: "🏗️" },
  { name: "Calm Under Pressure",      icon: "🧘" },
  { name: "Communication Skills",     icon: "💬" },
  { name: "Creative Thinking",        icon: "💡" },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;

  stack: string[];
  theme: "forest" | "violet" | "cyan" | "amber" | "rose" | "teal";
  features: string[];
  bullets: string[];
  github?: string;
};

export const projects: Project[] = [
  {
    slug: "timetable",
    name: "College Timetable Management System",
    tagline: "Enterprise-style scheduling platform built on PostgreSQL & React",
    stack: ["React.js", "Node.js", "PostgreSQL", "Express.js", "Vercel", "Render"],
    theme: "forest",
    features: [
      "Faculty Management",
      "Subjects Catalogue",
      "Faculty–Subject Mapping",
      "Timetable Generator",
      "AI Substitute Finder",
      "Excel Bulk Import",
    ],
    bullets: [
      "Architected and built a full-stack enterprise-style web application with five modules mirroring real institutional workflow automation.",
      "Designed the complete data model (5 PostgreSQL tables) and REST API layer, and implemented a greedy constraint-based auto-scheduling algorithm to generate clash-free timetables across 14 cohorts.",
      "Built a three-tier priority engine for intelligent faculty substitution and a grouped Excel bulk-import pipeline — delivering a fully working, deployment-ready build.",
    ],
    github: "https://github.com/Neeharikakhare/new_timetable",
  },
  {
    slug: "faircheck-ai",
    name: "FairCheck AI",
    tagline: "AI-powered bias detection for structured datasets",
    stack: ["Python", "Streamlit", "Google Gemini AI"],
    theme: "violet",
    features: [
      "CSV dataset ingestion",
      "Automated fairness scoring",
      "Gemini-powered recommendations",
      "Real-time stakeholder reports",
      "Compliance-ready output",
    ],
    bullets: [
      "Built an AI-powered bias detection platform that analyzes structured CSV datasets and generates automated fairness scores and recommendations for business decisions.",
      "Developed a real-time reporting interface enabling non-technical stakeholders to interpret AI fairness analysis, bridging the gap between technical output and business understanding.",
      "Designed an end-to-end data pipeline covering ingestion, fairness scoring, and insight delivery — reducing manual review effort for compliance teams.",
    ],
    github: "https://github.com/Neeharikakhare",
  },
  {
    slug: "cropcast",
    name: "CropCast",
    tagline: "ML-powered crop yield prediction for agri-businesses",
    stack: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Machine Learning"],
    theme: "teal",
    features: [
      "Crop yield prediction model",
      "EDA & feature engineering",
      "Multi-variable dataset analysis",
      "Visual insight summaries",
      "Supply chain planning support",
    ],
    bullets: [
      "Developed a crop yield prediction model using historical agricultural data to help farmers and agri-businesses make informed planting and procurement decisions.",
      "Performed exploratory data analysis (EDA) and feature engineering on multi-variable datasets including soil quality, rainfall, and temperature to identify key yield drivers.",
      "Translated model predictions into actionable insights presented through clear visual summaries, supporting supply chain planning for agricultural stakeholders.",
    ],
    github: "https://github.com/Neeharikakhare",
  },
  {
    slug: "sentimentsense",
    name: "SentimentSense",
    tagline: "NLP sentiment classifier with 85%+ accuracy",
    stack: ["Python", "NLP", "Scikit-learn", "TF-IDF", "Machine Learning"],
    theme: "amber",
    features: [
      "Positive / Negative / Neutral classification",
      "TF-IDF vectorization",
      "Text preprocessing pipeline",
      "Structured sentiment reports",
      "Social media & feedback analysis",
    ],
    bullets: [
      "Built a sentiment analysis model to classify customer feedback and social media data into positive, negative, and neutral categories with 85%+ accuracy.",
      "Applied text preprocessing, TF-IDF vectorization, and classification algorithms to extract business-relevant signals from unstructured text data.",
      "Generated structured sentiment reports to support product teams and marketing analysts in measuring customer satisfaction and campaign performance.",
    ],
    github: "https://github.com/Neeharikakhare/SentimentSense",
  },
  {
    slug: "civicsetu",
    name: "CivicSetu",
    tagline: "Smart governance platform for civic issue reporting",
    stack: ["React.js", "Node.js", "MongoDB"],
    theme: "cyan",
    features: [
      "Real-time complaint tracking",
      "Geolocation tagging",
      "Admin analytics dashboard",
      "Image-based reporting",
      "Resolution trend analysis",
    ],
    bullets: [
      "Designed and developed a civic issue reporting platform with real-time complaint tracking, geolocation tagging, and status dashboards for municipal workflow management.",
      "Built a complaint analytics dashboard providing administrators with data summaries and resolution trends, enabling faster prioritization and resource allocation.",
      "Implemented image-based reporting to reduce manual data entry and improve accuracy of issue categorization for government response teams.",
    ],
    github: "https://github.com/Neeharikakhare",
  },
  {
    slug: "studyagents",
    name: "StudyAgents",
    tagline: "Student productivity platform with AI-driven resource management",
    stack: ["React.js", "UI/UX Design", "Figma"],
    theme: "rose",
    features: [
      "Centralized academic resource hub",
      "Course-wise task management",
      "Human-centered UI/UX design",
      "Student workflow optimization",
      "Context-switching reduction",
    ],
    bullets: [
      "Designed a student productivity platform with centralized academic resource management, reducing context-switching for students managing multiple courses.",
      "Conducted user requirement analysis and translated student workflow pain points into functional UI features, applying human-centered design principles.",
      "Delivered wireframes, prototypes, and a component-driven React frontend with a focus on intuitive navigation and accessibility.",
    ],
    github: "https://github.com/Neeharikakhare/studyagent",
  },
  {
    slug: "budgetflow",
    name: "BudgetFlow",
    tagline: "Personal finance tracker with smart expense categorization",
    stack: ["React.js", "Node.js", "MongoDB", "Chart.js"],
    theme: "forest",
    features: [
      "Income & expense logging",
      "Smart auto-categorization",
      "Monthly budget limits",
      "Interactive spending charts",
      "CSV export",
    ],
    bullets: [
      "Built a full-stack personal finance tracker that auto-categorizes transactions and visualizes monthly spending patterns through interactive Chart.js dashboards.",
      "Implemented budget-limit alerts and a recurring transaction engine to help users proactively manage their financial goals.",
      "Designed a clean, mobile-first UI with dark-mode support and one-click CSV export for offline analysis.",
    ],
    github: "https://github.com/Neeharikakhare",
  },
  {
    slug: "quizforge",
    name: "QuizForge",
    tagline: "AI quiz generator that turns notes into practice tests",
    stack: ["Python", "FastAPI", "Google Gemini AI", "React.js"],
    theme: "violet",
    features: [
      "Paste-or-upload notes ingestion",
      "Gemini-powered question generation",
      "Multiple-choice & short-answer modes",
      "Instant score & explanation feedback",
      "History & progress tracking",
    ],
    bullets: [
      "Built an AI-powered quiz generation tool that converts raw study notes into structured multiple-choice and short-answer tests using Google Gemini AI.",
      "Developed a FastAPI backend with streaming responses so questions appear instantly as Gemini generates them, improving perceived performance.",
      "Implemented a session-history module tracking quiz scores over time, giving students a measurable view of their revision progress.",
    ],
    github: "https://github.com/Neeharikakhare",
  },
];

export const certifications = [
  {
    name: "AWS — Solutions Architecture",
    issuer: "Forage",
    detail: "Designed a scalable hosting architecture using Elastic Beanstalk",
  },
  {
    name: "Data Visualization: Empowering Business with Effective Insights",
    issuer: "Tata (Forage)",
    detail: "",
  },
  {
    name: "Cyber Job Simulation",
    issuer: "Deloitte Australia (Forage)",
    detail: "Investigated data breaches and suspicious activity",
  },
  {
    name: "Introduction to Prompt Engineering for Generative AI",
    issuer: "LinkedIn Learning",
    detail: "",
  },
  {
    name: "Intensive Course on Industry-Relevant Technical Skills",
    issuer: "Google",
    detail: "",
  },
];

export const achievements = [
  {
    title: "Winner, DevFest Bhopal 2025",
    detail: "Secured first place in a competitive tech hackathon among student developers.",
  },
  {
    title: "Participant, OpenAI Academy × NxtWave Regional Buildathon",
    detail: "Developed an AI-powered project under competitive constraints.",
  },
  {
    title: "Technical Workshops & Masterclasses",
    detail: "Active participant in sessions focused on modern web technologies and AI tools.",
  },
  {
    title: "AI-Powered Digital Content Creator",
    detail: "Created digital content and event posters using AI tools (Nano Banana) for college tech events.",
  },
];

export const hackathons = [
  {
    name: "Supernova Hacks",
    result: "Participant",
    description: "Competed in Supernova Hacks, building innovative solutions under time-constrained hackathon conditions.",
    icon: "🚀",
  },
  {
    name: "Smart India Hackathon 2025",
    result: "Participant",
    description: "Participated in SIH 2025 — India's biggest student innovation platform — developing tech-driven solutions for real government problem statements.",
    icon: "🇮🇳",
  },
  {
    name: "Hack2Skill India Hackathon",
    result: "Participant",
    description: "Took part in Hack2Skill's national-level hackathon, applying full-stack and AI skills to build scalable prototypes in a competitive environment.",
    icon: "⚡",
  },
];

export const languages = [
  { name: "Hindi", level: "Native" },
  { name: "English", level: "Intermediate — B1" },
];
