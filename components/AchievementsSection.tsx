"use client";

import { motion } from "framer-motion";
import { Award, Trophy, BookOpen, Briefcase, Sparkles, Star } from "lucide-react";
import { ACHIEVEMENTS_DATA } from "@/data/achievements";

export function AchievementsSection() {
  return (
    <section className="py-24 relative overflow-hidden cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
            Student Excellence & Laurels
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Hall of <span className="gradient-text-electric">Achievements</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl">
            Celebrating national hackathon podiums, research paper indexings in IEEE Xplore, placements at Tier-1 tech giants, and regional chapter awards.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ACHIEVEMENTS_DATA.map((ach) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative w-full h-48 overflow-hidden bg-slate-900">
                  <img
                    src={ach.image}
                    alt={ach.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-wider shadow-lg">
                    {ach.badge}
                  </span>

                  <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-blue-600/80 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider">
                    {ach.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-amber-400 transition-colors">
                    {ach.title}
                  </h3>
                  
                  <p className="text-xs font-semibold text-blue-400 mt-1">
                    Achievers: {ach.winnerName}
                  </p>

                  <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between text-xs text-slate-400 border-t border-white/5 mt-4">
                <span>{ach.event}</span>
                <span className="font-mono-num font-bold text-amber-400">{ach.year}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
