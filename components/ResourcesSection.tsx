"use client";

import { motion } from "framer-motion";
import { 
  FileSpreadsheet, 
  MapPin, 
  Presentation, 
  FileCode, 
  Shield, 
  Download, 
  ExternalLink,
  BookOpen
} from "lucide-react";
import { RESOURCES_DATA } from "@/data/resources";

const ICON_MAP: Record<string, any> = {
  FileSpreadsheet,
  MapPin,
  Presentation,
  FileCode,
  Shield,
};

export function ResourcesSection() {
  return (
    <section className="py-24 relative overflow-hidden cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Curated Learning Assets
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Student <span className="gradient-text-blue-purple">Resource Vault</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl">
            Access practice problem sheets, full-stack roadmap blueprints, IEEE LaTeX templates, workshop slides, and cybersecurity cheat sheets.
          </p>
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESOURCES_DATA.map((res) => {
            const IconComp = ICON_MAP[res.iconName] || BookOpen;

            return (
              <motion.div
                key={res.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="glass-card p-6 rounded-3xl border border-white/10 hover:border-blue-500/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center text-blue-400">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-bold text-blue-400 uppercase tracking-wider">
                      {res.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground group-hover:text-blue-400 transition-colors">
                    {res.title}
                  </h3>

                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {res.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {res.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono-num text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">
                    By <strong>{res.authorOrSource}</strong>
                  </span>

                  <a
                    href={res.link}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 hover:shadow-lg transition-all"
                  >
                    <span>Access Asset</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
