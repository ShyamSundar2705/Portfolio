// All page content lives here. Components read from these objects and never hardcode copy.
// Voice (tasteskill copy-voice.md): technical-dry; the projects and tools by name, the mechanism in
// verb-led sentences, no adjectives about Shyam himself.

export interface Site {
  title: string;
  description: string;
  ogDescription: string;
  url: string;
  themeColor: string;
  shareImage: string;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  github: string;
  linkedin: string;
  email: string;
  location: string;
  resumeUrl: string;
  resumeLabel: string;
  mainAction: string;
}

export interface NavMenuLink {
  label: string;
  line: string;
  href: string;
}

export interface NavMenuColumn {
  label: string;
  links: NavMenuLink[];
}

export interface NavLink {
  label: string;
  href: string;
  menu?: {
    columns: NavMenuColumn[];
    card: { href: string; title: string; line: string; note: { title: string; time: string; body: string } };
  };
}

export interface HeroThread {
  initials: string;
  tone: string;
  name: string;
  time: string;
  line: string;
  active?: boolean;
}

export interface Hero {
  pill: { label: string; more: string; href: string };
  h1: string;
  lead: string;
  windowLabel: string;
  window: {
    title: string;
    detail: string;
    right: string;
    search: string;
    threads: HeroThread[];
    said: string;
    tool: string;
    note: string;
    noteMeta: string;
    actions: [string, string];
  };
}

export interface SectionHead {
  id: string;
  h2: string;
  muted?: string;
  lead?: string;
}

export type ProjectVisual =
  | { kind: "search"; query: string; group: string; rows: { title: string; meta: string }[] }
  | {
      kind: "stat";
      label: string;
      range: string;
      value: number;
      from: number;
      delta: string;
      sub: string;
      bars: number[];
      axis: [string, string, string];
    }
  | { kind: "notify"; items: { title: string; time: string; body: string; avatar?: string }[] }
  | { kind: "toggles"; title: string; count: string; rows: { label: string; sub: string; on: boolean }[] };

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  cardTitle: string;
  body: string;
  tech: string[];
  github: string;
  visualLabel: string;
  visual: ProjectVisual;
}

export interface DiagramNode {
  label: string;
  icon: string;
  sub?: string;
  meta?: string;
  done?: boolean;
}

export interface Architecture extends SectionHead {
  facts: string[];
  link: { label: string; href: string };
  diagram: { alt: string; input: DiagramNode; core: DiagramNode; lanes: DiagramNode[] };
}

export interface SkillItem {
  name: string;
  icon: string;
}

export interface Skill {
  category: string;
  items: SkillItem[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface Experience {
  role: string;
  org: string;
  duration: string;
}

export interface Education {
  degree: string;
  college: string;
  year: string;
}

export interface ContactForm extends SectionHead {
  linkedinLabel: string;
  endpoint: string;
  sent: string;
  replyLine: string;
  fields: { name: string; label: string; error: string }[];
}

export interface Closing {
  footerLinks: { aws: string; record: string; skills: string; contact: string };
  h2: string;
  line: string;
  lede: string;
  legal: string;
  trademarks: string;
}

export const site: Site = {
  title: "Shyam Sundar A: full-stack and AI developer in Puducherry",
  description:
    "Final-year IT student who builds FastAPI backends, React apps and LLM tools on AWS. Four projects, each with its code on GitHub.",
  ogDescription: "FastAPI backends, React apps and LLM tools on AWS, with the code on GitHub.",
  url: "https://www.shyamsundar.is-a.dev",
  themeColor: "#0a0d14",
  shareImage: "/share.jpg",
};

export const personal: PersonalInfo = {
  name: "Shyam Sundar A",
  shortName: "Shyam Sundar",
  github: "https://github.com/ShyamSundar2705",
  linkedin: "https://www.linkedin.com/in/arshyamsundar/",
  email: "shyamarunach@gmail.com",
  location: "Puducherry, India",
  resumeUrl: "https://drive.google.com/uc?export=download&id=1JNPCE1fhFuNr3M5tmnOEbv-09lF7hmB6",
  resumeLabel: "Download résumé",
  mainAction: "Send a message",
};

export const navLinks: NavLink[] = [
  {
    label: "Projects",
    href: "#projects",
    menu: {
      columns: [
        {
          label: "AI apps",
          links: [
            { label: "VaidyaScribe", line: "SOAP notes in Tamil and English", href: "#vaidyascribe" },
            { label: "Resume Analyzer", line: "A résumé against a job post", href: "#resume-analyzer" },
          ],
        },
        {
          label: "Apps and devices",
          links: [
            { label: "StudyTrack", line: "Study timer with a leaderboard", href: "#studytrack" },
            { label: "Gesture control", line: "Hand gestures switch the lights", href: "#gesture-control" },
          ],
        },
      ],
      card: {
        href: "#vaidyascribe",
        title: "Hackathon build, 2026",
        line: "VaidyaScribe at Cognizant Technoverse",
        note: { title: "SOAP note ready", time: "now", body: "Consultation 14, signed by the doctor" },
      },
    },
  },
  { label: "AWS", href: "#aws" },
  { label: "Record", href: "#record" },
  { label: "Skills", href: "#skills" },
];

export const hero: Hero = {
  pill: { label: "Cognizant Technoverse 2026", more: "See the build", href: "#vaidyascribe" },
  h1: "Full-stack AI developer, Puducherry",
  lead: "I'm Shyam Sundar, a final-year IT student. I build FastAPI backends, React front ends and LLM tools, and deploy them on AWS.",
  windowLabel:
    "VaidyaScribe turning a Tamil and English consultation into a SOAP note, beside the day's list of consultations",
  window: {
    title: "VaidyaScribe",
    detail: "Consultation 14",
    right: "Tamil · English",
    search: "Search patients",
    threads: [
      { initials: "MR", tone: "#f3c98b", name: "Meena R.", time: "10:42", line: "Fever for three days, body ache", active: true },
      { initials: "KS", tone: "#9fd3b5", name: "Karthik S.", time: "10:20", line: "Follow-up, blood pressure review" },
      { initials: "LV", tone: "#a9c4f0", name: "Lakshmi V.", time: "09:58", line: "Note signed, prescription printed" },
    ],
    said: "Moonu naala kaichal, udambu vali. Fever for three days and body ache.",
    tool: "Writing the SOAP note from the transcript",
    note: "S: fever 3 days, body ache. O: 38.4 °C. A: viral fever. P: paracetamol 650 mg, fluids, review in 3 days.",
    noteMeta: "Draft · SOAP",
    actions: ["Sign", "Edit"],
  },
};

export const codeLinkLabel = "See the code on GitHub";

export const projectsSection: SectionHead = {
  id: "projects",
  h2: "Four projects with their code.",
  muted: "Two AI apps, a phone app and a vision build.",
};

export const projects: Project[] = [
  {
    id: "vaidyascribe",
    title: "VaidyaScribe",
    shortTitle: "VaidyaScribe",
    cardTitle: "Writes clinical notes from a consultation",
    body: "Turns Tamil and English consultations into SOAP notes. Built at Cognizant Technoverse 2026.",
    tech: ["Python", "FastAPI", "LangGraph", "React 19", "Groq API", "Docker", "EC2"],
    github: "https://github.com/ShyamSundar2705/VaidyaScribe",
    visualLabel: "VaidyaScribe's patient search listing three past visits for one patient",
    visual: {
      kind: "search",
      query: "meena fever",
      group: "Past visits",
      rows: [
        { title: "Meena R., fever and body ache", meta: "Today" },
        { title: "Meena R., blood pressure review", meta: "2 Feb" },
        { title: "Meena R., paracetamol 650 mg", meta: "2 Feb" },
      ],
    },
  },
  {
    id: "resume-analyzer",
    title: "AI Resume Analyzer & Job Matcher",
    shortTitle: "Resume Analyzer",
    cardTitle: "Scores a résumé against a job post",
    body: "Lists the skills a résumé matches in a job post, and the gaps. Serverless on AWS.",
    tech: ["React", "AWS Lambda", "S3", "DynamoDB", "API Gateway", "Groq API", "Tailwind CSS"],
    github: "https://github.com/ShyamSundar2705/Resume-Analyzer",
    visualLabel: "The analyzer's match score for a backend intern post, with the missing skills",
    visual: {
      kind: "stat",
      label: "Match with the job post",
      range: "Backend intern",
      value: 72,
      from: 58,
      delta: "3 gaps",
      sub: "Redis, SQL and CI",
      bars: [38, 44, 41, 50, 47, 55, 52, 58, 61, 57, 64, 66, 69, 72],
      axis: ["Upload", "Skills read", "Scored"],
    },
  },
  {
    id: "studytrack",
    title: "StudyTrack",
    shortTitle: "StudyTrack",
    cardTitle: "Ranks a study group as it studies",
    body: "A React Native study timer with streaks and a live group leaderboard over Socket.io.",
    tech: ["React Native", "TypeScript", "Socket.io"],
    github: "https://github.com/ShyamSundar2705/StudyTrack",
    visualLabel: "StudyTrack notifications: a leaderboard change, a twelve-day streak and a saved session",
    visual: {
      kind: "notify",
      items: [
        { title: "Arun passed you", time: "now", body: "DSA group, 3 h 10 min today", avatar: "AK" },
        { title: "12-day streak", time: "1h", body: "Your longest this term" },
      ],
    },
  },
  {
    id: "gesture-control",
    title: "Gesture-Based Home Automation",
    shortTitle: "Gesture control",
    cardTitle: "Switches the lights with a hand gesture",
    body: "OpenCV and MediaPipe read the gesture; an ESP32 switches the device over serial, offline.",
    tech: ["Python", "OpenCV", "MediaPipe", "ESP32"],
    github: "https://github.com/ShyamSundar2705/Gesture_Based_Home_Automation",
    visualLabel: "Four room devices, each switched by its own hand gesture",
    visual: {
      kind: "toggles",
      title: "Living room",
      count: "2 of 3 on",
      rows: [
        { label: "Ceiling light", sub: "Open palm", on: true },
        { label: "Fan", sub: "Two fingers", on: true },
        { label: "Desk lamp", sub: "Closed fist", on: false },
      ],
    },
  },
];

export const architecture: Architecture = {
  id: "aws",
  h2: "Resume Analyzer on 4 AWS services",
  lead: "A résumé comes in through API Gateway. One Lambda function stores the file in S3, asks the Groq API for the skill match and saves the result to DynamoDB.",
  facts: ["No server to keep running", "Results kept per user in DynamoDB", "React and Tailwind CSS on the front end"],
  link: { label: "See the code on GitHub", href: "https://github.com/ShyamSundar2705/Resume-Analyzer" },
  diagram: {
    alt: "A résumé PDF arrives through API Gateway at AWS Lambda, which stores it in S3, scores it with the Groq API and saves the result in DynamoDB.",
    input: { label: "Résumé PDF", icon: "pdf", meta: "API Gateway" },
    core: { label: "AWS Lambda", icon: "logos:aws-lambda" },
    lanes: [
      { label: "Stored", icon: "logos:aws-s3", sub: "S3", done: true },
      { label: "Scored", icon: "groq", sub: "Groq API", done: true },
      { label: "Saved", icon: "logos:aws-dynamodb", sub: "DynamoDB", done: true },
    ],
  },
};

export const recordSection: SectionHead = {
  id: "record",
  h2: "Hackathons, internships and a B.Tech.",
};

export const stats: Stat[] = [
  { value: "4", label: "projects shipped, each on GitHub" },
  { value: "5", label: "hackathons entered" },
  { value: "3", label: "virtual internships finished" },
];

export const experiences: Experience[] = [
  { role: "Prompt Engineering for AI, virtual intern", org: "EduSkills and AICTE", duration: "Jan to Mar 2026" },
  { role: "Python Full Stack Developer, virtual intern", org: "EduSkills Academy", duration: "Oct to Dec 2024" },
  { role: "Cybersecurity, virtual intern", org: "EduSkills, AICTE and Palo Alto Networks", duration: "Apr to Jun 2024" },
];

export const education: Education = {
  degree: "B.Tech Information Technology",
  college: "Sri Manakula Vinayagar Engineering College",
  year: "2023 to 2027",
};

export const skillsSection: SectionHead = {
  id: "skills",
  h2: "33 tools in 7 skill groups.",
  muted: "Languages, frameworks and cloud tools from the four projects.",
};

export const skills: Skill[] = [
  {
    category: "Languages",
    items: [
      { name: "Python", icon: "python" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "C", icon: "file:c" },
      { name: "Java", icon: "java" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "HTML", icon: "logos:html-5" },
      { name: "CSS", icon: "css" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Flask", icon: "flask" },
      { name: "REST APIs", icon: "ui:webhook" },
    ],
  },
  {
    category: "AI & ML",
    items: [
      { name: "LangGraph", icon: "si:langgraph" },
      { name: "Groq API", icon: "groq" },
      { name: "Hugging Face", icon: "hugging-face" },
      { name: "Ollama", icon: "ollama" },
      { name: "Prompting", icon: "ui:message-square-text" },
      { name: "NLP", icon: "ui:languages" },
    ],
  },
  {
    category: "Data & Vision",
    items: [
      { name: "NumPy", icon: "logos:numpy" },
      { name: "Pandas", icon: "logos:pandas-icon" },
      { name: "Scikit-learn", icon: "si:scikitlearn" },
      { name: "OpenCV", icon: "logos:opencv" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS Lambda", icon: "logos:aws-lambda" },
      { name: "S3", icon: "logos:aws-s3" },
      { name: "DynamoDB", icon: "logos:aws-dynamodb" },
      { name: "API Gateway", icon: "logos:aws-api-gateway" },
      { name: "EC2", icon: "logos:aws-ec2" },
      { name: "Docker", icon: "docker" },
    ],
  },
  {
    category: "Tools & Others",
    items: [
      { name: "Git", icon: "logos:git-icon" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "visual-studio-code" },
    ],
  },
];

export const contactForm: ContactForm = {
  id: "message",
  h2: "Write to Shyam about a role",
  lead: "Internships, junior roles or a project you want built. The message goes straight to his inbox; the reply comes by email.",
  linkedinLabel: "See Shyam on LinkedIn",
  endpoint: "https://api.emailjs.com/api/v1.0/email/send-form",
  sent: "Your message is sent. Shyam replies by email.",
  replyLine: "Replies come from Shyam's own address.",
  fields: [
    { name: "from_name", label: "Name", error: "Write your name." },
    { name: "from_email", label: "Email", error: "Write an email address with an @, like name@example.com." },
    { name: "message", label: "Message", error: "Write what the role or project is." },
  ],
};

export const closing: Closing = {
  footerLinks: { aws: "Lambda pipeline", record: "Internships", skills: "Tools", contact: "Message" },
  h2: "Hiring an intern or a junior developer",
  line: "Final-year B.Tech IT student in Puducherry, graduating in 2027.",
  lede: "Full-stack and AI developer in Puducherry.",
  legal: "© 2026 Shyam Sundar A",
  trademarks: "Product names and logos are trademarks of their owners",
};
