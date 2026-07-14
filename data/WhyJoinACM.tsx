"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Users, 
  Trophy, 
  FileCheck2, 
  Building2, 
  Award, 
  BadgeCheck, 
  Terminal, 
  Globe2, 
  UserCheck, 
  Sparkles, 
  TrendingUp 
} from "lucide-react";

const BENEFITS = [
  {
    icon: Code2,
    title: "Competitive Programming",
    desc: "Weekly contests, CodeChef rated rounds, and specialized problem-solving mentorship for ACM ICPC regional qualifiers.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Users,
    title: "Global Student Network",
    desc: "Connect with thousands of student coders, researchers, and tech pioneers across leading institutes in India and globally.",
    gradient: "from-purple-500 to-indigo-500"
  },
  {
    icon: Trophy,
    title: "National Hackathons",
    desc: "Direct entry, team formation support, and funding sponsorships for flagship competitions like Smart India Hackathon.",
    gradient: "from-amber-500 to-orange-500"
  },
  {
    icon: FileCheck2,
    title: "Research Paper Support",
    desc: "Co-author papers with faculty sponsors and get published in ACM Digital Library & IEEE Xplore digital repositories.",
    gradient: "from-emerald-500 to-teal-500"
  },
  {
    icon: Building2,
    title: "Industry Connect",
    desc: "Interactive keynotes with staff engineers from Google, Microsoft, IBM Quantum, JetBrains, and AWS cloud architects.",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    icon: Award,
    title: "Core Leadership Roles",
    desc: "Lead technical, design, PR, and event management teams to build real leadership credentials on your executive resume.",
    gradient: "from-violet-500 to-purple-600"
  },
  {
    icon: BadgeCheck,
    title: "Official ACM Certifications",
    desc: "Receive globally verified certificates of participation and excellence backed by ACM International and JIT College.",
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    icon: Terminal,
    title: "Hands-on Bootcamps",
    desc: "Learn modern tech stacks including Next.js 15, PyTorch AI, Docker, Kubernetes, CyberSec CTF, and WebAuthn.",
    gradient: "from-blue-600 to-indigo-600"
  },
  {
    icon: Globe2,
    title: "Global ACM Digital Library",
    desc: "Unrestricted online access to over 600,000 computing journal articles, conference papers, and technical books.",
    gradient: "from-indigo-500 to-purple-500"
  },
  {
    icon: UserCheck,
    title: "1-on-1 SDE Mentorship",
    desc: "Personalized guidance from JIT ACM alumni currently working as senior developers at Fortune 500 tech companies.",
    gradient: "from-emerald-600 to-green-500"
  },
  {
    icon: Sparkles,
    title: "Portfolio Building",
    desc: "Collaborate on production-grade open source repos with live deployment links to showcase to tech recruiters.",
    gradient: "from-amber-500 to-red-500"
  },
  {
    icon: TrendingUp,
    title: "Career & Placement Surge",
    desc: "Mock interviews, system design whiteboarding drills, and direct referrals for top software engineering offers.",
    gradient: "from-purple-600 to-pink-600"
  }
];

export function WhyJoinACM() {
  return (
    <section className="py-24 relative overflow-hidden cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            Membership Advantages
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Why Join <span className="gradient-text-electric">JIT ACM Chapter?</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl">
            Elevate your engineering journey with unmatched technical exposure, peer learning, leadership credentials, and career growth opportunities.
          </p>
        </div>

        {/* 12-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {BENEFITS.map((benefit, idx) => {
            const IconComponent = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="glass-card p-6 rounded-3xl border border-white/10 hover:border-blue-500/40 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${benefit.gradient} flex items-center justify-center text-white mb-5 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-blue-400 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
