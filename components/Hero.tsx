"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GlobeCanvas } from "./GlobeCanvas";
import { 
  ArrowRight, 
  Sparkles, 
  Code2, 
  Users, 
  Calendar, 
  FolderGit2, 
  Trophy,
  ChevronDown
} from "lucide-react";
import { STATS_DATA } from "@/data/stats";

const TYPING_PHRASES = ["Code.", "Create.", "Innovate.", "Together."];

export function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const targetPhrase = TYPING_PHRASES[phraseIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting && currentText !== targetPhrase) {
      timer = setTimeout(() => {
        setCurrentText(targetPhrase.slice(0, currentText.length + 1));
      }, 100);
    } else if (!isDeleting && currentText === targetPhrase) {
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && currentText !== "") {
      timer = setTimeout(() => {
        setCurrentText(targetPhrase.slice(0, currentText.length - 1));
      }, 50);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, phraseIndex]);

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 overflow-hidden cyber-grid">
      {/* 3D Particle Globe Backdrop */}
      <GlobeCanvas />

      {/* Decorative Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 floating-orb-1 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 floating-orb-2 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
          
          {/* Chapter Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-blue-500/30 text-xs font-semibold text-blue-400 mb-6 shadow-lg shadow-blue-500/10"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Official Student Chapter #184920</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">JIT Nagpur</span>
          </motion.div>

          {/* Main Animated Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight max-w-5xl leading-[1.1]"
          >
            <span className="block text-foreground">We Don't Just Learn</span>
            <span className="inline-block h-[1.2em] min-w-[280px] sm:min-w-[420px] text-left gradient-text-blue-purple font-black">
              {currentText}
              <span className="animate-pulse text-indigo-400 font-normal">|</span>
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed font-normal"
          >
            Official <strong className="text-foreground">ACM Student Chapter</strong> of Jhulelal Institute of Technology, Nagpur. Empowering future innovators through coding culture, cutting-edge AI research, national hackathons, and global peer collaboration.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="/contact#join"
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-sm shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Join JIT ACM Chapter</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>

            <Link
              href="/events"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl glass-card border border-slate-700/60 text-foreground font-semibold text-sm hover:bg-white/10 dark:hover:bg-slate-800/80 transition-all"
            >
              <span>Explore Events & Hackathons</span>
            </Link>
          </motion.div>

          {/* Quick Metrics Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-16 w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-3xl glass-card border border-white/10"
          >
            <div className="flex flex-col items-center justify-center p-4 text-center rounded-2xl hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-2 text-blue-400 font-black text-2xl sm:text-3xl font-mono-num">
                <Users className="w-5 h-5" />
                <span>650+</span>
              </div>
              <span className="text-xs font-semibold text-muted-foreground mt-1">Active Coders</span>
            </div>

            <div className="flex flex-col items-center justify-center p-4 text-center rounded-2xl hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-2 text-indigo-400 font-black text-2xl sm:text-3xl font-mono-num">
                <Calendar className="w-5 h-5" />
                <span>45+</span>
              </div>
              <span className="text-xs font-semibold text-muted-foreground mt-1">Events & Bootcamps</span>
            </div>

            <div className="flex flex-col items-center justify-center p-4 text-center rounded-2xl hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-2 text-purple-400 font-black text-2xl sm:text-3xl font-mono-num">
                <FolderGit2 className="w-5 h-5" />
                <span>24+</span>
              </div>
              <span className="text-xs font-semibold text-muted-foreground mt-1">Open Source Projects</span>
            </div>

            <div className="flex flex-col items-center justify-center p-4 text-center rounded-2xl hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-2 text-emerald-400 font-black text-2xl sm:text-3xl font-mono-num">
                <Trophy className="w-5 h-5" />
                <span>18+</span>
              </div>
              <span className="text-xs font-semibold text-muted-foreground mt-1">Hackathon Podiums</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
