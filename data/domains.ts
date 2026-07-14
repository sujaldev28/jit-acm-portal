export interface DomainItem {
  id: string;
  title: string;
  iconName: string;
  description: string;
  skills: string[];
  leadName: string;
  activeProjectsCount: number;
  gradient: string;
}

export const DOMAINS_DATA: DomainItem[] = [
  {
    id: "domain-web",
    title: "Web Development",
    iconName: "Globe",
    description: "Architecting scalable web solutions, progressive web apps, micro-frontends, and modern full-stack web architectures.",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "GraphQL"],
    leadName: "Devendra Patil",
    activeProjectsCount: 8,
    gradient: "from-blue-600 to-indigo-600"
  },
  {
    id: "domain-aiml",
    title: "AI & Machine Learning",
    iconName: "Cpu",
    description: "Exploring deep neural networks, natural language processing, LLMs, computer vision algorithms, and predictive analytics.",
    skills: ["PyTorch", "TensorFlow", "Scikit-Learn", "OpenCV", "LangChain", "Transformers"],
    leadName: "Ananya Deshmukh",
    activeProjectsCount: 12,
    gradient: "from-purple-600 to-pink-600"
  },
  {
    id: "domain-cyber",
    title: "Cyber Security & CTF",
    iconName: "ShieldCheck",
    description: "Ethical hacking, threat intelligence, penetration testing, cryptographic protocols, and Capture-The-Flag competitions.",
    skills: ["Wireshark", "Metasploit", "Burp Suite", "Reverse Engineering", "Cryptography"],
    leadName: "Siddharth Verma",
    activeProjectsCount: 5,
    gradient: "from-emerald-600 to-teal-600"
  },
  {
    id: "domain-cp",
    title: "Competitive Programming",
    iconName: "Code2",
    description: "Solving algorithmic problems, graph algorithms, dynamic programming, and representing JIT in ACM ICPC & CodeChef sprints.",
    skills: ["C++20", "Data Structures", "Algorithms", "Graph Theory", "Number Theory"],
    leadName: "Aarav Sharma",
    activeProjectsCount: 15,
    gradient: "from-amber-500 to-red-600"
  },
  {
    id: "domain-cloud",
    title: "Cloud & DevOps",
    iconName: "Cloud",
    description: "Container orchestration, CI/CD pipelines, serverless computing, infrastructure as code, and multi-cloud architecture.",
    skills: ["Docker", "Kubernetes", "AWS", "GitHub Actions", "Terraform"],
    leadName: "Siddharth Verma",
    activeProjectsCount: 6,
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    id: "domain-iot",
    title: "IoT & Hardware Automation",
    iconName: "Radio",
    description: "Connecting smart devices, microcontrollers, embedded C++ systems, and real-time edge computing solutions.",
    skills: ["ESP32", "Raspberry Pi", "Arduino", "MQTT", "Embedded Rust"],
    leadName: "Rohan Kulkarni",
    activeProjectsCount: 4,
    gradient: "from-indigo-600 to-purple-600"
  },
  {
    id: "domain-uiux",
    title: "UI/UX Design & Product",
    iconName: "Palette",
    description: "Designing beautiful, human-centered digital experiences, wireframes, high-fidelity prototypes, and design systems.",
    skills: ["Figma", "Design Systems", "Prototyping", "User Research", "Framer"],
    leadName: "Ketan Mehta",
    activeProjectsCount: 9,
    gradient: "from-pink-500 to-rose-600"
  },
  {
    id: "domain-opensource",
    title: "Open Source Engineering",
    iconName: "GitBranch",
    description: "Fostering community contributions, Git workflows, participating in GSOC, Hacktoberfest, and building open tooling.",
    skills: ["Git", "GitHub Workflows", "Licensing", "Documentation", "Community PRs"],
    leadName: "Priya Patel",
    activeProjectsCount: 10,
    gradient: "from-cyan-600 to-teal-500"
  }
];
