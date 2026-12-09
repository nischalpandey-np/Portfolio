// Single source of truth for personal details. Everything here is shown on
// the site, so keep it factual — the copy is written from this data.

export const profile = {
  name: "Nischal Pandey",
  role: "Junior Full-Stack Developer",
  location: "Kathmandu, Nepal",
  timeZone: "Asia/Kathmandu",
  phone: "+977 9766305007",
  email: "fsd.nischal@gmail.com",
  portrait: "/nischal-portrait.webp",
  links: [
    { label: "GitHub", href: "https://github.com/nischalpandey-np", handle: "nischalpandey-np" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nischalpandey/", handle: "in/nischalpandey" },
  ],
};

// Reverse-chronological. `end: null` means ongoing.
export const timeline = [
  {
    kind: "Work",
    title: "Junior Full-Stack Developer",
    org: "Zilfox Technologies",
    start: "Aug 10, 2026",
    end: "Nov 10, 2026",
    summary:
      "Worked on Zilfox's SaaS products, Hostro and Servora, supporting full-stack product workflows. Managed Zilfox's official social media channels, supported digital marketing, and created promotional posters and AI-generated videos.",
  },
  {
    kind: "Work",
    title: "Frontend Developer Intern (React)",
    org: "Rahudoom",
    start: "Jul 1, 2026",
    end: "Aug 1, 2026",
    summary:
      "Built static websites with integrated admin panels using React. Used React libraries, including routing and animation tools, to implement navigation and interactive user experiences.",
  },
  {
    kind: "Study",
    title: "BSc CSIT",
    org: "Metropolitan College, Kathmandu",
    start: "2025",
    end: null,
    summary:
      "BSc in Computer Science and Information Technology. Certifications: System Design Fundamentals (freeCodeCamp), Developing AI Applications with Flask (IBM/Coursera), Prompt Engineering for LLMs (freeCodeCamp), and Fundamentals of Cloud Computing (5Minutes Engineering).",
  },
];

// Tools used day to day that aren't tied to a specific listed project.
export const alsoUsing = [
  "JavaScript",
  "Python",
  "C/C++",
  "HTML5",
  "CSS3",
  "REST APIs",
  "MySQL",
  "PostgreSQL",
  "Git",
  "GitHub",
  "VS Code",
  "Vercel",
  "Netlify",
  "Railway",
  "Render",
];

export const learning = ["Docker", "AWS", "Redis", "GraphQL", "tRPC"];
