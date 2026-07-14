"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  Tag,
  X
} from "lucide-react";
import { EVENTS_DATA, EventItem } from "@/data/events";
import { cn } from "@/lib/utils";

export function EventsSection() {
  const [activeTab, setActiveTab] = useState<'All' | 'Flagship' | 'Upcoming' | 'Past'>('All');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const filteredEvents = activeTab === 'All'
    ? EVENTS_DATA
    : EVENTS_DATA.filter((e) => e.category === activeTab);

  return (
    <section className="py-24 relative overflow-hidden cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Hackathons & Masterclasses
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Flagship Events & <span className="gradient-text-blue-purple">Workshops</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl">
            From 36-hour coding hackathons to quantum computing sessions and rated CP contests, explore our upcoming and past events.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 flex items-center gap-2 p-1.5 rounded-full glass-card border border-white/10">
            {(['All', 'Flagship', 'Upcoming', 'Past'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-5 py-2 rounded-full text-xs font-bold transition-all duration-200",
                  activeTab === tab
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-blue-500/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                {tab} Events
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Event List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <motion.div
              key={event.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-blue-500/40 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Event Banner */}
                <div className="relative w-full h-48 overflow-hidden bg-slate-900">
                  <img
                    src={event.banner}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  <span className={cn(
                    "absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md shadow-md",
                    event.status === 'Registration Open' ? "bg-emerald-500/90 text-white shadow-emerald-500/30" : "bg-slate-800/90 text-slate-300"
                  )}>
                    {event.status}
                  </span>

                  <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-blue-600/80 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider">
                    {event.category}
                  </span>
                </div>

                {/* Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-blue-400 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs font-medium text-blue-400 mt-1">{event.subtitle}</p>

                  <p className="text-xs text-muted-foreground mt-3 leading-relaxed line-clamp-3">
                    {event.description}
                  </p>

                  {/* Metadata Chips */}
                  <div className="mt-4 flex flex-col gap-2 text-xs text-muted-foreground pt-3 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>{event.venue}</span>
                    </div>
                  </div>

                  {/* Speaker Details */}
                  {event.speaker && (
                    <div className="mt-4 flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5">
                      <img
                        src={event.speaker.avatar}
                        alt={event.speaker.name}
                        className="w-9 h-9 rounded-full object-cover border border-blue-500/30"
                      />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-foreground">{event.speaker.name}</span>
                        <span className="text-[10px] text-muted-foreground">{event.speaker.role} @ {event.speaker.company}</span>
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {event.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-md bg-slate-800/80 text-[10px] font-mono-num text-slate-300">
                        #{tag}
                      </span>
                    ))}
                  </div>

                </div>
              </div>

              {/* Card Footer Action */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedEvent(event)}
                  className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-blue-600 hover:border-blue-600 hover:text-white text-xs font-bold text-slate-300 transition-all flex items-center justify-center gap-2"
                >
                  <span>View Details & Schedule</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Modal Overlay for Event Detail */}
        <AnimatePresence>
          {selectedEvent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-card max-w-2xl w-full rounded-3xl p-6 sm:p-8 border border-white/10 max-h-[90vh] overflow-y-auto relative"
              >
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6">
                  <img src={selectedEvent.banner} alt={selectedEvent.title} className="w-full h-full object-cover" />
                </div>

                <span className="px-3 py-1 rounded-full bg-blue-600/80 text-[10px] font-bold text-white uppercase tracking-wider">
                  {selectedEvent.category}
                </span>

                <h3 className="text-2xl font-bold text-foreground mt-2">{selectedEvent.title}</h3>
                <p className="text-sm font-semibold text-blue-400 mt-1">{selectedEvent.subtitle}</p>

                <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                  {selectedEvent.description}
                </p>

                <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/5 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-500 font-medium block">Date & Time</span>
                    <strong className="text-foreground">{selectedEvent.date} ({selectedEvent.time})</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Venue Location</span>
                    <strong className="text-foreground">{selectedEvent.venue}</strong>
                  </div>
                </div>

                {selectedEvent.registrationUrl && (
                  <div className="mt-8">
                    <a
                      href={selectedEvent.registrationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-sm shadow-lg shadow-blue-500/30"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>Proceed to Official Registration Form</span>
                    </a>
                  </div>
                )}

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
