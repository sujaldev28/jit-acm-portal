"use client";

import { PARTNERS_DATA } from "@/data/partners";

export function PartnersSection() {
  return (
    <section className="py-16 relative overflow-hidden bg-slate-950/80 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Technology Partners & Ecosystem Sponsors
          </span>
        </div>

        {/* Logo Marquee Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 items-center">
          {PARTNERS_DATA.map((partner) => (
            <div
              key={partner.name}
              className="glass-card p-5 rounded-2xl border border-white/5 flex flex-col items-center justify-center grayscale hover:grayscale-0 hover:border-blue-500/40 hover:scale-105 transition-all duration-300 group cursor-pointer"
            >
              <span className="text-lg font-black tracking-tight text-slate-300 group-hover:text-blue-400 transition-colors">
                {partner.name}
              </span>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">
                {partner.category}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
