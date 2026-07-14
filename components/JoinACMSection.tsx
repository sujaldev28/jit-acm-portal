"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import confetti from "canvas-confetti";
import { 
  Sparkles, 
  CheckCircle2, 
  QrCode, 
  ArrowRight, 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  Code 
} from "lucide-react";

const joinSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid college email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  department: z.string().min(1, "Select your department"),
  academicYear: z.string().min(1, "Select your academic year"),
  domainInterest: z.string().min(1, "Select your domain interest"),
});

type JoinFormData = z.infer<typeof joinSchema>;

export function JoinACMSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<JoinFormData>({
    resolver: zodResolver(joinSchema),
  });

  const onSubmit = async (data: JoinFormData) => {
    // Simulate registration submission
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitted(true);
    
    // Trigger festive celebratory confetti burst
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#3b82f6", "#8b5cf6", "#06b6d4", "#10b981"],
    });

    reset();
  };

  return (
    <section className="py-24 relative overflow-hidden bg-slate-950/60" id="join">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Col: Step Guide & QR Code */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 w-fit">
              Join ACM Community
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Become an Official <span className="gradient-text-blue-purple">JIT ACM Member</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Unlock international student memberships, free workshops, ACM Digital Library privileges, and national hackathon sponsorships.
            </p>

            {/* QR Card */}
            <div className="glass-card p-6 rounded-3xl border border-white/10 flex items-center gap-6">
              <div className="w-28 h-28 bg-white p-2 rounded-2xl shrink-0 flex items-center justify-center shadow-lg">
                {/* QR Visual SVG */}
                <QrCode className="w-full h-full text-slate-950" />
              </div>
              <div>
                <span className="text-xs font-bold text-blue-400 uppercase">Scan to Join Group</span>
                <h4 className="text-base font-bold text-white mt-0.5">Official Student WhatsApp</h4>
                <p className="text-xs text-slate-400 mt-1">Instant updates on code sprints & events.</p>
              </div>
            </div>

            {/* Quick Benefits Checklist */}
            <div className="flex flex-col gap-3 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Verified Global ACM International Membership ID Card</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Direct Access to Tier-1 Senior Placement Referrals</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Certificates of Excellence & Leadership Credits</span>
              </div>
            </div>
          </div>

          {/* Right Col: Registration Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative">
              
              {isSubmitted ? (
                <div className="flex flex-col items-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Application Received!</h3>
                  <p className="text-sm text-slate-300 max-w-md mt-2">
                    Congratulations! Your JIT ACM registration request has been submitted. Check your inbox for confirmation details and WhatsApp invite link.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-white hover:bg-slate-800 transition-colors"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                  <h3 className="text-xl font-bold text-white mb-1">Registration Form</h3>
                  
                  {/* Full Name */}
                  <div>
                    <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Full Name *</label>
                    <div className="relative">
                      <input
                        {...register("fullName")}
                        placeholder="Enter full name"
                        className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                      <User className="w-4 h-4 text-slate-500 absolute right-3.5 top-3.5" />
                    </div>
                    {errors.fullName && <span className="text-[10px] text-red-400 mt-1 block">{errors.fullName.message}</span>}
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-300 mb-1.5 block">College Email *</label>
                      <div className="relative">
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="name@jitnagpur.edu.in"
                          className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                        <Mail className="w-4 h-4 text-slate-500 absolute right-3.5 top-3.5" />
                      </div>
                      {errors.email && <span className="text-[10px] text-red-400 mt-1 block">{errors.email.message}</span>}
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Phone Number *</label>
                      <div className="relative">
                        <input
                          {...register("phone")}
                          placeholder="+91 9876543210"
                          className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                        <Phone className="w-4 h-4 text-slate-500 absolute right-3.5 top-3.5" />
                      </div>
                      {errors.phone && <span className="text-[10px] text-red-400 mt-1 block">{errors.phone.message}</span>}
                    </div>
                  </div>

                  {/* Department & Year */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Department *</label>
                      <select
                        {...register("department")}
                        className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="">Select Branch</option>
                        <option value="CSE">Computer Science & Eng (CSE)</option>
                        <option value="AI_DS">Artificial Intelligence & Data Science</option>
                        <option value="IT">Information Technology (IT)</option>
                        <option value="ETC">Electronics & Telecommunication</option>
                        <option value="MECH">Mechanical / Other</option>
                      </select>
                      {errors.department && <span className="text-[10px] text-red-400 mt-1 block">{errors.department.message}</span>}
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Academic Year *</label>
                      <select
                        {...register("academicYear")}
                        className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="">Select Year</option>
                        <option value="1st Year">1st Year (Fresher)</option>
                        <option value="2nd Year">2nd Year (Sophomore)</option>
                        <option value="3rd Year">3rd Year (Junior)</option>
                        <option value="4th Year">4th Year (Senior)</option>
                      </select>
                      {errors.academicYear && <span className="text-[10px] text-red-400 mt-1 block">{errors.academicYear.message}</span>}
                    </div>
                  </div>

                  {/* Domain Track */}
                  <div>
                    <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Primary Domain Interest *</label>
                    <select
                      {...register("domainInterest")}
                      className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="">Select Primary Domain Track</option>
                      <option value="WebDev">Full-Stack Web Development</option>
                      <option value="AIML">Artificial Intelligence & Machine Learning</option>
                      <option value="CyberSec">Cyber Security & CTF Ethical Hacking</option>
                      <option value="CP">Competitive Programming</option>
                      <option value="CloudDevOps">Cloud Computing & DevOps</option>
                      <option value="UIUX">UI/UX Design & Product</option>
                    </select>
                    {errors.domainInterest && <span className="text-[10px] text-red-400 mt-1 block">{errors.domainInterest.message}</span>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-sm shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:shadow-indigo-500/40 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>{isSubmitting ? "Processing Registration..." : "Submit Membership Application"}</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
