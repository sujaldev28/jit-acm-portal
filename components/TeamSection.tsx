"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { TEAM_MEMBERS, TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Faculty", "Core", "Technical", "Design", "Management", "PR", "Content"] as const;

export function TeamSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredMembers = activeCategory === "All"
    ? TEAM_MEMBERS
    : TEAM_MEMBERS.filter((m) => m.category === activeCategory);

  return (
    <section className="py-24 relative overflow-hidden cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Leadership & Visionaries
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Executive <span className="gradient-text-blue-purple">Committee</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl">
            Meet the passionate faculty sponsors and student leads driving innovation, technical bootcamps, and creative excellence at JIT ACM.
          </p>

          {/* Category Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full glass-card border border-white/10 max-w-3xl">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200",
                  activeCategory === cat
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Member Cards Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredMembers.map((member) => (
              <motion.div
                key={member.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6 }}
                className="glass-card p-6 rounded-3xl border border-white/10 hover:border-blue-500/50 transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-5 bg-slate-900 border border-white/5">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                    
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-blue-600/80 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider">
                      {member.category}
                    </span>
                  </div>

                  {/* Member Info */}
                  <h3 className="text-lg font-bold text-foreground group-hover:text-blue-400 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-blue-400 mt-0.5">{member.position}</p>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground mt-2 pt-2 border-t border-white/5">
                    <span>{member.branch}</span>
                    <span>{member.year}</span>
                  </div>

                  {member.bio && (
                    <p className="text-xs text-muted-foreground mt-2 italic line-clamp-2">
                      "{member.bio}"
                    </p>
                  )}
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10">
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-colors"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <LinkedinIcon className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {member.github && (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500/50 transition-colors"
                      aria-label={`${member.name} GitHub`}
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-purple-400 hover:border-purple-500/50 transition-colors"
                      aria-label={`${member.name} Email`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
