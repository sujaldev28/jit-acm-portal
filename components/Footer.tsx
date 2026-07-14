"use client";

import Link from "next/link";
import { 
  Mail, 
  MapPin, 
  Phone, 
  Send, 
  Heart,
  Globe,
  Award
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="relative bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800/80 overflow-hidden">
      {/* Background Decorative Lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1 & 2: Chapter Details */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/20">
                <span className="text-lg font-extrabold">ACM</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">JIT ACM Student Chapter</h3>
                <p className="text-xs text-slate-400">Jhulelal Institute of Technology, Nagpur</p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mt-1">
              Empowering future computer science leaders through hands-on technical bootcamps, competitive coding sprints, cutting-edge AI research, and global collaboration.
            </p>

            <div className="flex items-center gap-3 mt-2">
              <a
                href="https://github.com/jitacm"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-blue-500/50 transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/company/jit-acm"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-blue-500/50 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/jitacm"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-blue-500/50 transition-colors"
                aria-label="Twitter"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/jitacm"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-blue-500/50 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 3: Quick Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="flex flex-col gap-2 text-sm text-slate-400">
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">About ACM & Chapter</Link></li>
              <li><Link href="/team" className="hover:text-blue-400 transition-colors">Executive Committee</Link></li>
              <li><Link href="/events" className="hover:text-blue-400 transition-colors">Events & Hackathons</Link></li>
              <li><Link href="/projects" className="hover:text-blue-400 transition-colors">Open Source Showcase</Link></li>
              <li><Link href="/blogs" className="hover:text-blue-400 transition-colors">Tech Articles & Insights</Link></li>
              <li><Link href="/gallery" className="hover:text-blue-400 transition-colors">Photo & Video Gallery</Link></li>
            </ul>
          </div>

          {/* Col 4: Resources */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Student Resources</h4>
            <ul className="flex flex-col gap-2 text-sm text-slate-400">
              <li><Link href="/resources" className="hover:text-blue-400 transition-colors">DSA 180 Problem Sheet</Link></li>
              <li><Link href="/resources" className="hover:text-blue-400 transition-colors">Full-Stack Web Roadmaps</Link></li>
              <li><Link href="/resources" className="hover:text-blue-400 transition-colors">IEEE / ACM Latex Template</Link></li>
              <li><Link href="/resources" className="hover:text-blue-400 transition-colors">CTF Security Cheat Sheet</Link></li>
              <li><Link href="/contact#faq" className="hover:text-blue-400 transition-colors">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          {/* Col 5: Newsletter & Address */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Stay Connected</h4>
            <p className="text-xs text-slate-400">
              Subscribe to the JIT ACM monthly newsletter for event drops & code sprints.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-1 mt-1">
              <input
                type="email"
                placeholder="Enter college email"
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                aria-label="Subscribe"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="flex flex-col gap-1.5 mt-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Off Koradi Road, Lonara, Nagpur, Maharashtra - 441111</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <span>acm@jitnagpur.edu.in</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} JIT ACM Student Chapter. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-400 transition-colors">Terms of Service</Link>
            <span className="flex items-center gap-1">
              Built with <Heart className="w-3 h-3 text-red-500 fill-red-500 inline" /> by JIT ACM Tech Team
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
