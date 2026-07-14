"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, Image as ImageIcon } from "lucide-react";
import { GALLERY_DATA, GalleryMedia } from "@/data/gallery";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Hackathons", "Workshops", "Keynotes", "Team Outings", "Exhibitions"] as const;

export function MasonryGallery() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryMedia | null>(null);

  const filteredMedia = activeTab === "All"
    ? GALLERY_DATA
    : GALLERY_DATA.filter((m) => m.category === activeTab);

  return (
    <section className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-bold text-pink-400 uppercase tracking-widest px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20">
            Moments & Memories
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Chapter <span className="gradient-text-electric">Masonry Gallery</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl">
            Visual highlights from midnight hackathon coding sprints, expert keynotes, technical bootcamps, and award ceremonies.
          </p>

          {/* Filter Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full glass-card border border-white/10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200",
                  activeTab === cat
                    ? "bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-md shadow-pink-500/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Pinterest Masonry Grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filteredMedia.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                onClick={() => setLightboxItem(item)}
                className="break-inside-avoid glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-pink-500/50 transition-all cursor-pointer relative group"
              >
                <div className={cn("relative w-full overflow-hidden bg-slate-900", item.aspectRatio)}>
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                    <span className="text-[10px] font-bold text-pink-400 uppercase tracking-widest">{item.category}</span>
                    <h4 className="text-sm font-bold text-white mt-1">{item.title}</h4>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2">{item.caption}</p>
                  </div>
                  <div className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Preview Modal */}
        <AnimatePresence>
          {lightboxItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxItem(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full glass-card rounded-3xl overflow-hidden border border-white/10 relative p-4"
              >
                <button
                  onClick={() => setLightboxItem(null)}
                  className="absolute top-6 right-6 p-2.5 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 z-20"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative w-full max-h-[75vh] rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center">
                  <img
                    src={lightboxItem.imageUrl}
                    alt={lightboxItem.title}
                    className="max-h-[75vh] w-auto object-contain rounded-2xl"
                  />
                </div>

                <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-pink-400 uppercase tracking-wider">{lightboxItem.category} • {lightboxItem.date}</span>
                    <h3 className="text-lg font-bold text-white mt-0.5">{lightboxItem.title}</h3>
                    <p className="text-xs text-slate-300 mt-1">{lightboxItem.caption}</p>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
