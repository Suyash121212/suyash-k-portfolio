// The text of the About and Projects sections of the home page.

export const ABOUT = {
  heading: ["Developer", "by craft."],
  paragraphs: [
    "I'm Suyash Kakade, a software developer who enjoys turning rough ideas into products that feel quick, clear and dependable.",
    "I work across the whole stack: shaping the interface people touch, the services behind it and the data underneath, and I care about code that the next person can read without a guide.",
  ],
  focus: [
    { title: "Web applications", text: "Interfaces that load fast and stay easy to use." },
    { title: "APIs and services", text: "Plain, predictable back ends that are simple to build on." },
    { title: "Quality", text: "Tests, reviews and small releases that keep things stable." },
  ],
  education: [
    {
      institution: "Vishwakarma Institute of Information Technology, Pune",
      degree: "Bachelor of Technology",
      field: "Computer Engineering",
      year: "2023 – 2027",
      grade: "8.9 CGPA",
      highlights: [
        "Data Structures and Algorithms, Operating System",
        "Database Management System, Computer Networks, OOP",
      ],
    },
    {
      institution: "Dnyansamvardhini Junior College, Shirwal",
      degree: "Higher Secondary Certificate (HSC)",
      field: "Science",
      year: "2021 – 2023",
      grade: "87.67%",
      highlights: [
        "Achievement or activity here",
      ],
    },
  ],
  techCategories: [
    {
      category: "Frontend",
      items: ["React", "TypeScript", "Tailwind CSS", "Responsive UI"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "REST APIs", "AI Integration"],
    },
    {
      category: "Database",
      items: ["PostgreSQL", "Prisma", "MongoDB", "Schema Design"],
    },
    {
      category: "Programming Languages",
      items: ["Java", "JavaScript", "TypeScript", "SQL"],
    },
    {
      category: "Cloud & Deployment",
      items: ["Docker", "AWS","Vercel", "Render", "CI Basics"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "VS Code", "Postman"],
    },
  ],
};

export type Project = {
  title: string;
  kind: string;
  year: string;
  text: string;
  tags: string[];
  github: string;
  /** Background class of the card's coloured panel. */
  tone: string;
};

export const PROJECTS: Project[] = [
  {
    title: "IPSecure Legal",
    kind: "Web app",
    year: "2026",
    text: "An IPR management platform that allows users to submit and manage patent, copyright, and consultation applications with dedicated workflows for users, administrators, and authorities.",
    tags: ["ReactJS", "ExpressJS", "MongoDB"],
    github: "https://github.com/Suyash121212/ipr-project",
    tone: "bg-ea-peach",
  },
  {
    title: "SmartCity",
    kind: "Web app",
    year: "2026",
    text: "An AI-powered civic issue reporting platform that allows citizens to report problems like potholes, garbage, and infrastructure damage by uploading images, which AI analyzes to extract issue details.",
    tags: ["React", "ExpressJS", "PostgreSql","Gemini API"],
    github: "https://github.com/Suyash121212/SmartCity",
    tone: "bg-ea-sage",
  },
  {
    title: "PairCode",
    kind: "Tool",
    year: "2026",
    text: "A real-time collaborative interview platform where interviewers and candidates can join a shared coding room, write and execute code together, and receive AI-powered coding hints and reviews.",
    tags: ["SocketIO", "PostgreSQL", "Redis Pub/Sub","Al Analysis"],
    github: "https://github.com/Suyash121212/PairCode",
    tone: "bg-ea-lilac",
  },
  {
    title: "E-WMEAP",
    kind: "SecurityTool",
    year: "2025",
    text: "An automated web security assessment platform that scans websites for security misconfigurations and vulnerabilities, identifies potential attack chains, generates proof-of-concept exploits, and produces detailed security reports.",
    tags: ["Shodan API", "AlienVault OTX", "AbuseIPDB"],
    github: "https://github.com/Suyash121212/E-WMEAP",
    tone: "bg-ea-sky",
  },
];
