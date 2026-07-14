"use client";

import Image from "next/image";
import { Quote, Mail, Award, BookOpen } from "lucide-react";
import { LinkedinIcon } from "./SocialIcons";
import { FACULTY_COORDINATOR } from "@/data/team";

export function FacultySection() {
  return (
    <section className="py-20 relative overflow-hidden bg-slate-950/60 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Faculty Photo */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border-2 border-blue-500/40 p-1.5 shadow-2xl shadow-blue-500/20 group">
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <img
                    src={FACULTY_COORDINATOR.image}
                    alt={FACULTY_COORDINATOR.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>

              <h3 className="mt-4 text-xl font-bold text-foreground">{FACULTY_COORDINATOR.name}</h3>
              <p className="text-xs font-semibold text-blue-400">{FACULTY_COORDINATOR.position}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{FACULTY_COORDINATOR.department}</p>
              
              <div className="flex items-center gap-3 mt-4">
                <a
                  href={FACULTY_COORDINATOR.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-all"
                  aria-label="Faculty LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${FACULTY_COORDINATOR.email}`}
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-all"
                  aria-label="Faculty Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Message & Quote */}
            <div className="lg:col-span-8 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-3">
                <Quote className="w-4 h-4" />
                <span>Faculty Mentor's Address</span>
              </div>

              <blockquote className="text-base sm:text-xl font-medium text-foreground italic leading-relaxed">
                "{FACULTY_COORDINATOR.message}"
              </blockquote>

              <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-400" />
                  <span>{FACULTY_COORDINATOR.experience}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-purple-400" />
                  <span>Best Chapter Mentor Award Recipient</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
