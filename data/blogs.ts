export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  category: 'AI & ML' | 'Web Dev' | 'Cyber Security' | 'Career & Interview' | 'Open Source';
  date: string;
  readTime: string;
  banner: string;
  slug: string;
  content: string;
}

export const BLOGS_DATA: BlogArticle[] = [
  {
    id: "blog-1",
    title: "Mastering Next.js 15 App Router & Server Actions in 2026",
    excerpt: "Comprehensive guide to leveraging Next.js 15 capabilities including React 19 async transitions, streaming server components, and optimized database queries.",
    author: {
      name: "Devendra Patil",
      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=300",
      role: "Technical Lead @ JIT ACM"
    },
    category: "Web Dev",
    date: "July 10, 2026",
    readTime: "7 min read",
    banner: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    slug: "mastering-nextjs-15-app-router",
    content: "Next.js 15 introduces paradigm shifts in web development..."
  },
  {
    id: "blog-2",
    title: "Cracking Tier-1 SDE Interviews: From DSA to System Design",
    excerpt: "Roadmap, curated problem sets, and behavioral strategies that helped 18 JIT ACM members land top software engineer offers.",
    author: {
      name: "Aarav Sharma",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300",
      role: "ACM Chairperson & Incoming SDE @ Microsoft"
    },
    category: "Career & Interview",
    date: "June 28, 2026",
    readTime: "12 min read",
    banner: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    slug: "cracking-sde-interviews-dsa-system-design",
    content: "Preparing for tech interviews requires consistency over intensity..."
  },
  {
    id: "blog-3",
    title: "Building Fine-Tuned Local LLMs with PyTorch & Hugging Face",
    excerpt: "Step-by-step practical walk-through on quantizing and fine-tuning open source language models on custom domain datasets.",
    author: {
      name: "Ananya Deshmukh",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300",
      role: "AI Lead @ JIT ACM"
    },
    category: "AI & ML",
    date: "June 14, 2026",
    readTime: "9 min read",
    banner: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    slug: "building-fine-tuned-local-llms",
    content: "Open-source large language models have transformed AI deployment..."
  },
  {
    id: "blog-4",
    title: "Zero-Trust Architecture for Cloud Native Microservices",
    excerpt: "Understanding mutual TLS, identity verification, service meshes, and secret management in modern Kubernetes deployments.",
    author: {
      name: "Siddharth Verma",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300",
      role: "DevOps & CyberSec Lead"
    },
    category: "Cyber Security",
    date: "May 30, 2026",
    readTime: "8 min read",
    banner: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    slug: "zero-trust-architecture-cloud-native",
    content: "Perimeter security is obsolete. Zero-Trust requires continuous validation..."
  }
];
