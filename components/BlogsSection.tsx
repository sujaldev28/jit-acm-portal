"use client";

import { motion } from "framer-motion";
import { BookOpen, Clock, ArrowRight, User } from "lucide-react";
import { BLOGS_DATA } from "@/data/blogs";
import Link from "next/link";

export function BlogsSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            Technical Insights & Research
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Articles & <span className="gradient-text-cyan-emerald">Knowledge Hub</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl">
            In-depth engineering tutorials, SDE interview guides, AI fine-tuning walk-throughs, and cybersecurity architecture written by student leads.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BLOGS_DATA.map((article) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-emerald-500/40 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Banner */}
                <div className="relative w-full h-44 overflow-hidden bg-slate-900">
                  <img
                    src={article.banner}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-emerald-600/90 text-white font-bold text-[10px] uppercase tracking-wider">
                    {article.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-2">
                    <span>{article.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-emerald-400" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-foreground group-hover:text-emerald-400 transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              {/* Author Footer */}
              <div className="p-5 pt-0 mt-2 flex items-center justify-between border-t border-white/5 pt-3">
                <div className="flex items-center gap-2">
                  <img src={article.author.avatar} alt={article.author.name} className="w-7 h-7 rounded-full object-cover border border-emerald-500/30" />
                  <span className="text-xs font-semibold text-slate-300">{article.author.name}</span>
                </div>

                <Link
                  href="/blogs"
                  className="p-2 rounded-xl bg-slate-900 text-slate-400 group-hover:text-white group-hover:bg-emerald-600 transition-all"
                  aria-label="Read article"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
