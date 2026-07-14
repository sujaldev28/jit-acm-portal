export interface ResourceItem {
  id: string;
  title: string;
  category: 'Study Sheets' | 'Roadmaps' | 'Session Slides' | 'Code Repos' | 'Practice Sites' | 'Research Paper Tools';
  description: string;
  link: string;
  iconName: string;
  fileSize?: string;
  authorOrSource: string;
  tags: string[];
}

export const RESOURCES_DATA: ResourceItem[] = [
  {
    id: "res-1",
    title: "ACM JIT Ultimate DSA 180-Days Roadmap & Sheet",
    category: "Study Sheets",
    description: "Curated 180 topic-wise problems spanning Arrays, Trees, DP, Graphs, and Segment Trees with video hints.",
    link: "https://github.com/jitacm/dsa-ultimate-sheet",
    iconName: "FileSpreadsheet",
    fileSize: "PDF / Notion",
    authorOrSource: "ACM CP Team",
    tags: ["DSA", "C++", "Interview Prep"]
  },
  {
    id: "res-2",
    title: "Full-Stack Web Architect Roadmap (2026 Edition)",
    category: "Roadmaps",
    description: "Visual roadmap covering HTML/CSS foundations, TypeScript, React, Next.js App Router, DB Sharding, and Caching.",
    link: "https://roadmap.sh/full-stack",
    iconName: "MapPin",
    authorOrSource: "JIT Web Domain",
    tags: ["Web Dev", "Roadmap", "Fullstack"]
  },
  {
    id: "res-3",
    title: "Next.js 15 & Server-Side AI Integration Workshop Deck",
    category: "Session Slides",
    description: "Official presentation deck, codebase starter template, and slide resources from JIT ACM Bootcamp.",
    link: "https://github.com/jitacm/nextjs-ai-bootcamp-slides",
    iconName: "Presentation",
    fileSize: "Slide Deck",
    authorOrSource: "Devendra Patil",
    tags: ["Next.js", "Slides", "AI Starter"]
  },
  {
    id: "res-4",
    title: "IEEE / ACM Latex Research Paper Template Package",
    category: "Research Paper Tools",
    description: "Standardized Overleaf LaTeX starter template optimized for college research papers and ACM publications.",
    link: "https://overleaf.com/latex/templates/acm-conference-proceedings-primary-article-template",
    iconName: "FileCode",
    fileSize: "Zip / Overleaf",
    authorOrSource: "ACM Digital Library",
    tags: ["Research", "LaTeX", "IEEE"]
  },
  {
    id: "res-5",
    title: "CyberSec Capture-The-Flag Cheat Sheet & Tooling List",
    category: "Study Sheets",
    description: "Essential terminal commands for GDB, pwntools, Wireshark filters, Volatility, and Cryptanalysis.",
    link: "https://github.com/jitacm/ctf-cheatsheets",
    iconName: "Shield",
    fileSize: "Markdown",
    authorOrSource: "CyberSec Lead",
    tags: ["Security", "CTF", "Command Cheat Sheet"]
  }
];
