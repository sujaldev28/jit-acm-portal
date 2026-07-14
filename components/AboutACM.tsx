"use client";

import { motion } from "framer-motion";
import { Globe, Award, BookOpen, Users, Lightbulb, Target, Sparkles } from "lucide-react";

export function AboutACM() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-900/30 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold text-blue-500 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Global Legacy & Local Impact
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            About <span className="gradient-text-blue-purple">ACM & JIT Chapter</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl">
            The Association for Computing Machinery (ACM) is the world's largest educational and scientific computing society, connecting computing educators, researchers, and professionals.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Col 1: ACM Global & Chapter Story */}
          <div className="flex flex-col gap-6">
            <div className="glass-card p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-blue-500/40 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center text-blue-400 mb-6">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Global ACM Mission</h3>
              <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                ACM delivers resources that advance computing as a science and a profession. ACM provides the industry's premier Digital Library and serves its members and the computing profession with leading-edge publications, conferences, and career resources.
              </p>
              <div className="mt-6 flex items-center gap-4 text-xs font-semibold text-blue-400">
                <span>100,000+ Global Members</span>
                <span>•</span>
                <span>190+ Countries</span>
              </div>
            </div>

            <div className="glass-card p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-purple-500/40 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-purple-600/20 flex items-center justify-center text-purple-400 mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">JIT Chapter Objectives</h3>
              <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                Established at Jhulelal Institute of Technology, Nagpur, our chapter serves as a incubator for computing talent. We bridge the gap between academic theory and industry reality by conducting bootcamps, hosting hackathons, and publishing research.
              </p>
            </div>
          </div>

          {/* Col 2: Interactive Timeline / Roadmap Card */}
          <div className="glass-card p-8 sm:p-10 rounded-3xl border border-white/10 flex flex-col gap-8 relative">
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>Chapter Annual Growth Roadmap</span>
            </h3>

            <div className="flex flex-col gap-6 relative before:absolute before:top-2 before:bottom-2 before:left-3.5 before:w-0.5 before:bg-slate-800">
              
              {/* Point 1 */}
              <div className="flex items-start gap-4 relative">
                <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-lg shadow-blue-500/50">
                  1
                </div>
                <div>
                  <h4 className="text-base font-bold text-foreground">Semester 1: Technical Skill Accelerator</h4>
                  <p className="text-xs text-muted-foreground mt-1">Bootcamps covering Web Dev, Git/GitHub, Python, DSA, and Figma UX workflows for first and second year coders.</p>
                </div>
              </div>

              {/* Point 2 */}
              <div className="flex items-start gap-4 relative">
                <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-lg shadow-indigo-500/50">
                  2
                </div>
                <div>
                  <h4 className="text-base font-bold text-foreground">Semester 2: Flagship Hack-Matrix & CTF</h4>
                  <p className="text-xs text-muted-foreground mt-1">36-hour continuous hackathon bringing coders across Maharashtra to solve hardware, AI, and cloud challenges.</p>
                </div>
              </div>

              {/* Point 3 */}
              <div className="flex items-start gap-4 relative">
                <div className="w-7 h-7 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-lg shadow-purple-500/50">
                  3
                </div>
                <div>
                  <h4 className="text-base font-bold text-foreground">Semester 3: Research & Open Source Sprint</h4>
                  <p className="text-xs text-muted-foreground mt-1">Guiding students to author papers indexed in IEEE Xplore and contribute to open source repositories.</p>
                </div>
              </div>

              {/* Point 4 */}
              <div className="flex items-start gap-4 relative">
                <div className="w-7 h-7 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-lg shadow-emerald-500/50">
                  4
                </div>
                <div>
                  <h4 className="text-base font-bold text-foreground">Semester 4: Placement & SDE Mentorship</h4>
                  <p className="text-xs text-muted-foreground mt-1">Mock interviews, system design drills, and alumni networking with engineers at Tier-1 companies.</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
