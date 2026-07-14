export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  banner: string;
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  contributorsCount: number;
  starsCount: number;
  featured: boolean;
  isOpenSource: boolean;
  category: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj-1",
    title: "ACM Campus Ecosystem & ERP Portal",
    description: "An end-to-end open-source campus portal providing real-time event registrations, digital certification, QR check-ins, and student achievement tracking.",
    banner: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    githubUrl: "https://github.com/jitacm/campus-ecosystem",
    demoUrl: "https://acm-jit.vercel.app",
    contributorsCount: 14,
    starsCount: 88,
    featured: true,
    isOpenSource: true,
    category: "Full Stack"
  },
  {
    id: "proj-2",
    title: "MediVision: AI Diagnostic Assistant",
    description: "Deep learning computer vision application for automated chest X-ray screening and pathology report generator trained on open medical datasets.",
    banner: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
    techStack: ["PyTorch", "FastAPI", "React", "Docker", "OpenCV"],
    githubUrl: "https://github.com/jitacm/medivision-ai",
    demoUrl: "https://medivision-demo.jit.acm.org",
    contributorsCount: 8,
    starsCount: 142,
    featured: true,
    isOpenSource: true,
    category: "Artificial Intelligence"
  },
  {
    id: "proj-3",
    title: "EcoSmart IoT Energy Monitor",
    description: "Real-time edge IoT sensors connected to MQTT broker for measuring power consumption patterns across campus computer laboratories.",
    banner: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    techStack: ["ESP32", "C++", "MQTT", "Grafana", "Node.js"],
    githubUrl: "https://github.com/jitacm/ecosmart-iot",
    contributorsCount: 6,
    starsCount: 45,
    featured: false,
    isOpenSource: true,
    category: "IoT & Hardware"
  },
  {
    id: "proj-4",
    title: "AlgoVisualizer 3D",
    description: "Interactive WebGL visualizer for complex algorithmic structures, graph search algorithms (Dijkstra, A*), and dynamic programming tables.",
    banner: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800",
    techStack: ["Three.js", "TypeScript", "Canvas API", "Vite"],
    githubUrl: "https://github.com/jitacm/algovisualizer-3d",
    demoUrl: "https://algovis.jitacm.org",
    contributorsCount: 11,
    starsCount: 196,
    featured: true,
    isOpenSource: true,
    category: "Education & Web"
  },
  {
    id: "proj-5",
    title: "ZeroTrust Passkey Authenticator",
    description: "FIDO2 WebAuthn authentication library allowing biometric passwordless login integration for college software projects.",
    banner: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
    techStack: ["WebAuthn", "Node.js", "Rust", "Crypto API"],
    githubUrl: "https://github.com/jitacm/zerotrust-auth",
    contributorsCount: 5,
    starsCount: 67,
    featured: false,
    isOpenSource: true,
    category: "Cyber Security"
  }
];
