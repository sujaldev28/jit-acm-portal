import Link from "next/link";
import { Terminal, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-24 pb-16 px-4 cyber-grid">
      <div className="max-w-md w-full glass-card p-8 sm:p-10 rounded-3xl border border-white/10 text-center flex flex-col items-center">
        <div className="w-16 h-16 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-6">
          <Terminal className="w-8 h-8 animate-pulse" />
        </div>

        <span className="text-xs font-mono-num font-bold text-blue-400 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
          HTTP 404 ERROR
        </span>

        <h1 className="mt-4 text-4xl sm:text-5xl font-black text-foreground font-mono-num">
          Page <span className="gradient-text-blue-purple">Not Found</span>
        </h1>

        <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          The requested route binary path could not be located in our routing server tree. It may have been relocated or moved.
        </p>

        <Link
          href="/"
          className="mt-8 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-lg shadow-blue-500/30 flex items-center gap-2 hover:scale-105 transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Return to JIT ACM Portal</span>
        </Link>
      </div>
    </div>
  );
}
