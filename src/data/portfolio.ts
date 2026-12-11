/**
 * Everything on the site that is not a project: who I am, what I know, where I
 * studied. Projects live one folder each under `src/pages/projects/`.
 */

export interface CourseRepo {
  code: string;
  name: string;
  language: string;
  url: string;
}

export const coursework: CourseRepo[] = [
  {
    code: "APBD",
    name: "Database Applications",
    language: "C#",
    url: "https://github.com/JakubSterczewski-University/APBD",
  },
  {
    code: "PCO",
    name: "Cloud Computing Basics",
    language: "Terraform",
    url: "https://github.com/JakubSterczewski-University/PCO",
  },
  {
    code: "NAI",
    name: "Artificial Intelligence Tools",
    language: "Java",
    url: "https://github.com/JakubSterczewski-University/NAI",
  },
  {
    code: "SBD",
    name: "Database Systems",
    language: "T-SQL",
    url: "https://github.com/JakubSterczewski-University/SBD",
  },
  {
    code: "SKJ",
    name: "Network Programming in Java",
    language: "Java",
    url: "https://github.com/JakubSterczewski-University/SKJ",
  },
  {
    code: "TPO",
    name: "Object-Oriented Programming",
    language: "Java",
    url: "https://github.com/JakubSterczewski-University/TPO",
  },
  {
    code: "UTP",
    name: "Advanced Programming Techniques",
    language: "Java",
    url: "https://github.com/JakubSterczewski-University/UTP",
  },
  {
    code: "PPY",
    name: "Python Programming Basics",
    language: "Python",
    url: "https://github.com/JakubSterczewski-University/PPY",
  },
  {
    code: "PRI",
    name: "Information Systems Design",
    language: "Analysis & Design",
    url: "https://github.com/JakubSterczewski-University/PRI",
  },
];

export const profile = {
  name: "Jakub Sterczewski",
  role: "Software Developer",
  location: "Warsaw, Poland",
  email: "jakub.sterczewski6@gmail.com",
  github: "https://github.com/JakubSterczewski",
  githubUniversity: "https://github.com/JakubSterczewski-University",
  linkedin: "https://www.linkedin.com/in/jakubsterczewski",
  /** One sentence. It wraps on its own - do not hand-break it into lines. */
  headline: "Web, mobile and interactive systems.",
  /** Word inside the headline that carries the accent colour. */
  headlineAccent: "interactive",
  intro:
    "I build full-stack products - React and React Native front ends, Next.js services with queues and Postgres behind them, and interactive game systems in UEFN and Verse. I design the interfaces in Figma before I write them, and I run what I ship on my own infrastructure.",
};

export const skillGroups: { label: string; items: string[] }[] = [
  {
    label: "Frontend & Mobile",
    items: [
      "React",
      "React Native",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Expo",
      "HTML & CSS",
    ],
  },
  {
    label: "Backend & Data",
    items: [
      "Node.js",
      "Java",
      "Spring Boot",
      "C#",
      "ASP.NET",
      "PHP",
      "Python",
      "SQL",
      "PostgreSQL",
      "Supabase",
      "Redis",
    ],
  },
  {
    label: "Systems & Cloud",
    items: [
      "C++",
      "Terraform",
      "AWS",
      "Azure",
      "Docker",
      "pm2",
      "Linux",
      "PowerShell",
    ],
  },
  {
    label: "Game Dev & Design",
    items: [
      "UEFN",
      "Verse",
      "Unreal Editor",
      "Figma",
      "Photoshop",
      "Prototyping",
    ],
  },
];

export const education = [
  {
    period: "Oct 2024 – Present",
    school: "Polish-Japanese Academy of Information Technology",
    city: "Warsaw",
    detail: "Computer Science",
  },
];

export const certifications = [
  { date: "May 2023", name: "Microsoft Azure Fundamentals" },
  {
    date: "Apr 2022",
    name: "Microsoft Security, Compliance and Identity Fundamentals",
  },
  { date: "Jan 2022", name: "Microsoft 365 Fundamentals" },
  { date: "Jun 2021", name: "Cisco CCNA" },
];
