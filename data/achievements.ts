export interface AchievementItem {
  id: string;
  title: string;
  category: 'Hackathon' | 'Research Paper' | 'Award' | 'Placement' | 'Certification';
  winnerName: string;
  event: string;
  year: string;
  description: string;
  badge: string;
  image: string;
}

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: "ach-1",
    title: "1st Prize - Smart India Hackathon 2025 (Hardware Domain)",
    category: "Hackathon",
    winnerName: "Team CyberKshatriya (Aarav, Ananya, Devendra & Team)",
    event: "Smart India Hackathon Grand Finale",
    year: "2025",
    description: "Built an AI-powered smart grid load prediction device that bagged ₹1,00,000 cash prize under the Ministry of Power category.",
    badge: "1st Place Gold",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ach-2",
    title: "IEEE Xplore Research Publication on Deep Transformer Models",
    category: "Research Paper",
    winnerName: "Ananya Deshmukh & Prof. Swapnesh Tater",
    event: "International Conference on Computational Intelligence",
    year: "2026",
    description: "Published paper titled 'Optimized Vision Transformers for Real-Time Satellite Image Segmentation' indexed in IEEE Xplore digital library.",
    badge: "IEEE Xplore",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ach-3",
    title: "ACM ICPC Regional Finalists 2025",
    category: "Hackathon",
    winnerName: "Team AlgoKnights",
    event: "ACM ICPC Amritapuri Regional Contest",
    year: "2025",
    description: "Ranked Top 25 out of over 3,000 teams across India in competitive algorithmic problem solving.",
    badge: "ACM ICPC Regionalist",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ach-4",
    title: "Record Placements in Tier-1 Tech Giants",
    category: "Placement",
    winnerName: "18 ACM Core Members",
    event: "Placement Drive 2025-26",
    year: "2026",
    description: "Chapter members secured software engineering roles at Microsoft, Google, AWS, and Persistent Systems with CTC packages up to 28 LPA.",
    badge: "Tier-1 Hired",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ach-5",
    title: "Best ACM Student Chapter Award - Central India Region",
    category: "Award",
    winnerName: "JIT ACM Student Chapter",
    event: "ACM India Annual Convention",
    year: "2025",
    description: "Recognized as the most proactive student chapter for organizing impactful technical bootcamps, workshops, and open-source initiatives.",
    badge: "Best Chapter Trophy",
    image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=800"
  }
];
