export interface EventItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Flagship' | 'Upcoming' | 'Past';
  date: string;
  time: string;
  venue: string;
  description: string;
  banner: string;
  speaker?: {
    name: string;
    role: string;
    company: string;
    avatar: string;
  };
  registrationUrl?: string;
  status: 'Registration Open' | 'Upcoming' | 'Completed';
  tags: string[];
}

export const EVENTS_DATA: EventItem[] = [
  {
    id: "event-1",
    title: "HACK-MATRIX 2026",
    subtitle: "36-Hour National Flagship Hackathon",
    category: "Flagship",
    date: "August 28 - 30, 2026",
    time: "09:00 AM IST",
    venue: "JIT Central Campus Auditorium & Hybrid",
    description: "Build futuristic solutions across AI, Web3, Smart Cities, and Open Hardware. Over ₹1.5 Lakhs in cash prizes, direct mentorship from industry experts, and internship opportunities for top coders.",
    banner: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200",
    speaker: {
      name: "Vikram Singhania",
      role: "Staff AI Engineer",
      company: "Google Cloud",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300"
    },
    registrationUrl: "https://forms.gle/hack-matrix-2026",
    status: "Registration Open",
    tags: ["Hackathon", "AI/ML", "Web3", "National Level", "Mentorship"]
  },
  {
    id: "event-2",
    title: "Quantum Computing & Qiskit Fundamentals",
    subtitle: "Hands-on Masterclass with IBM Quantum Researchers",
    category: "Upcoming",
    date: "September 12, 2026",
    time: "02:00 PM - 05:00 PM IST",
    venue: "Lab 402 & Live Stream",
    description: "Understand quantum gates, superposition, entanglement, and write your first quantum circuit using Qiskit. Certificates awarded by ACM JIT.",
    banner: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=1200",
    speaker: {
      name: "Dr. Rajesh Varma",
      role: "Quantum Research Lead",
      company: "IBM Quantum Network",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300"
    },
    registrationUrl: "https://forms.gle/quantum-masterclass",
    status: "Registration Open",
    tags: ["Quantum", "Qiskit", "Research", "Workshop"]
  },
  {
    id: "event-3",
    title: "CODE-STORM v4.0",
    subtitle: "Annual Competitive Programming Sprint",
    category: "Flagship",
    date: "July 05, 2026",
    time: "06:00 PM IST",
    venue: "Online on CodeChef Platform",
    description: "High-octane 3-hour algorithmic programming challenge rated for global college participants. Tested over 450+ coders across 50 institutes.",
    banner: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200",
    speaker: {
      name: "Sharad Nair",
      role: "Grandmaster (Candidate)",
      company: "CodeChef / ACM ICPC Regionalist",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300"
    },
    status: "Completed",
    tags: ["Competitive Programming", "Algorithms", "Global Rating"]
  },
  {
    id: "event-4",
    title: "Next.js 15 & Full-Stack AI Apps",
    subtitle: "Building Serverless AI Powered SaaS",
    category: "Past",
    date: "May 18, 2026",
    time: "10:00 AM IST",
    venue: "Seminar Hall 2",
    description: "An intensive bootcamp covering Next.js App Router, Tailwind CSS, OpenAI APIs, and Vector DB integrations.",
    banner: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200",
    status: "Completed",
    tags: ["Web Dev", "Next.js", "AI Integration", "Bootcamp"]
  },
  {
    id: "event-5",
    title: "CyberSec Conquest: CTF 2026",
    subtitle: "Capture The Flag Cybersecurity Tournament",
    category: "Past",
    date: "March 22, 2026",
    time: "11:00 AM IST",
    venue: "Cyber Security Lab",
    description: "Ethical hacking challenges spanning cryptography, web exploitation, reverse engineering, and digital forensics.",
    banner: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200",
    status: "Completed",
    tags: ["Cybersecurity", "CTF", "Ethical Hacking", "Forensics"]
  }
];
