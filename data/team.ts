export interface TeamMember {
  id: string;
  name: string;
  position: string;
  category: 'Faculty' | 'Core' | 'Technical' | 'Design' | 'Management' | 'PR' | 'Content';
  branch: string;
  year: string;
  image: string;
  linkedin?: string;
  github?: string;
  email?: string;
  bio?: string;
}

export const FACULTY_COORDINATOR = {
  name: "Prof. Swapnesh Tater",
  position: "Faculty Sponsor & Chapter Convener",
  department: "Department of Computer Science & Engineering",
  experience: "12+ Years in CS Education & AI Research",
  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
  message: "At JIT ACM Student Chapter, our mission is to cultivate a relentless passion for innovation, technical mastery, and collaborative learning. We empower students to transform abstract computational theories into high-impact real-world solutions.",
  linkedin: "https://linkedin.com",
  email: "swapnesh.tater@jitnagpur.edu.in"
};

export const TEAM_MEMBERS: TeamMember[] = [
  // Faculty
  {
    id: "fac-1",
    name: "Prof. Swapnesh Tater",
    position: "Faculty Sponsor",
    category: "Faculty",
    branch: "CSE Dept",
    year: "Faculty",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com",
    email: "swapnesh.tater@jitnagpur.edu.in"
  },
  {
    id: "fac-2",
    name: "Dr. Narendra Bawane",
    position: "Principal & ACM Patron",
    category: "Faculty",
    branch: "Administration",
    year: "Principal",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com"
  },

  // Core
  {
    id: "core-1",
    name: "Aarav Sharma",
    position: "Chairperson",
    category: "Core",
    branch: "CSE",
    year: "4th Year",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    email: "aarav.sharma@jitnagpur.edu.in",
    bio: "Full-Stack architect and competitive programming enthusiast."
  },
  {
    id: "core-2",
    name: "Ananya Deshmukh",
    position: "Vice Chairperson",
    category: "Core",
    branch: "AI & Data Science",
    year: "4th Year",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    email: "ananya.d@jitnagpur.edu.in",
    bio: "AI Researcher passionate about Computer Vision and Deep Learning."
  },
  {
    id: "core-3",
    name: "Rohan Kulkarni",
    position: "General Secretary",
    category: "Core",
    branch: "CSE",
    year: "3rd Year",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    email: "rohan.k@jitnagpur.edu.in"
  },
  {
    id: "core-4",
    name: "Priya Patel",
    position: "Treasurer",
    category: "Core",
    branch: "IT",
    year: "3rd Year",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com",
    email: "priya.p@jitnagpur.edu.in"
  },

  // Technical
  {
    id: "tech-1",
    name: "Devendra Patil",
    position: "Technical Head",
    category: "Technical",
    branch: "CSE",
    year: "3rd Year",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    email: "dev.patil@jitnagpur.edu.in"
  },
  {
    id: "tech-2",
    name: "Siddharth Verma",
    position: "Cloud & DevOps Lead",
    category: "Technical",
    branch: "CSE",
    year: "3rd Year",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com",
    github: "https://github.com"
  },
  {
    id: "tech-3",
    name: "Neha Joshi",
    position: "AI/ML Lead",
    category: "Technical",
    branch: "AI & DS",
    year: "3rd Year",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com",
    github: "https://github.com"
  },

  // Design
  {
    id: "des-1",
    name: "Ketan Mehta",
    position: "Design Head",
    category: "Design",
    branch: "CSE",
    year: "3rd Year",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com"
  },
  {
    id: "des-2",
    name: "Tanvi Rao",
    position: "UI/UX Lead",
    category: "Design",
    branch: "IT",
    year: "2nd Year",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com"
  },

  // Management & PR
  {
    id: "mg-1",
    name: "Yash Agarwal",
    position: "Management Lead",
    category: "Management",
    branch: "CSE",
    year: "3rd Year",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com"
  },
  {
    id: "pr-1",
    name: "Simran Kaur",
    position: "PR & Communications Head",
    category: "PR",
    branch: "IT",
    year: "3rd Year",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com"
  },
  {
    id: "cnt-1",
    name: "Aditya Roy",
    position: "Content Lead",
    category: "Content",
    branch: "CSE",
    year: "2nd Year",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
    linkedin: "https://linkedin.com"
  }
];
