"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Globe, 
  Cpu, 
  ShieldCheck, 
  Code2, 
  Cloud, 
  Radio, 
  Palette, 
  GitBranch,
  ChevronDown,
  ChevronUp,
  FolderKanban,
  UserCheck
} from "lucide-react";
import { DOMAINS_DATA, DomainItem } from "@/data/domains";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, any> = {
  Globe,
  Cpu,
  ShieldCheck,
  Code2,
  Cloud,
  Radio,
  Palette,
  GitBranch,
};

export function DomainsSection() {
  const [expandedId, setExpandedId] = useState<string | null>("domain-aiml");

  return (
    <section className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            Specialized Tech Domains
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Specialized <span className="gradient-text-cyan-emerald">Computer Science Guilds</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl">
            Choose your domain track, build real-world applications under student domain leads, and participate in technical research projects.
          </p>
        </div>

        {/* Domain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DOMAINS_DATA.map((domain) => {
            const IconComp = ICON_MAP[domain.iconName] || Globe;
            const isExpanded = expandedId === domain.id;

            return (
              <motion.div
                key={domain.id}
                layout
                whileHover={{ y: -4 }}
                className={cn(
                  "glass-card p-6 rounded-3xl border border-white/10 transition-all flex flex-col justify-between cursor-pointer",
                  isExpanded ? "border-cyan-500/50 bg-slate-900/90 ring-1 ring-cyan-500/30" : "hover:border-white/20"
                )}
                onClick={() => setExpandedId(isExpanded ? null : domain.id)}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={cn("w-12 h-12 rounded-2xl bg-gradient-to-tr flex items-center justify-center text-white shadow-lg", domain.gradient)}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1">
                      <FolderKanban className="w-3.5 h-3.5" />
                      <span>{domain.activeProjectsCount} Repos</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground">{domain.title}</h3>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {domain.description}
                  </p>

                  {/* Skills Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {domain.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono-num text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expandable Details */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Lead: <strong>{domain.leadName}</strong></span>
                  </div>

                  <button className="p-1 rounded-lg hover:bg-white/10 text-cyan-400">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
