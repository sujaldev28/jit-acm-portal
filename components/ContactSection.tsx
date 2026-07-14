"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  MapPin, 
  Mail, 
  Phone, 
  Send, 
  CheckCircle2 
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon } from "./SocialIcons";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSent(true);
    reset();
  };

  return (
    <section className="py-24 relative overflow-hidden cyber-grid" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            Reach Out to Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Contact JIT ACM <span className="gradient-text-cyan-emerald">Team</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl">
            Have questions regarding upcoming hackathons, sponsorship opportunities, workshop inquiries, or student chapter memberships? Connect with our core team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info & Map Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            <div className="glass-card p-8 rounded-3xl border border-white/10 flex flex-col gap-6">
              <h3 className="text-xl font-bold text-white">Campus Information</h3>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Campus Address</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Jhulelal Institute of Technology, Off Koradi Road, Lonara, Nagpur, Maharashtra - 441111
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Official Email</h4>
                  <p className="text-xs text-slate-300 mt-1">acm@jitnagpur.edu.in</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Helpdesk Contact</h4>
                  <p className="text-xs text-slate-300 mt-1">+91 0712 2686000 / +91 9823000000</p>
                </div>
              </div>
            </div>

            {/* Google Map Embedded Iframe Wrapper */}
            <div className="glass-card rounded-3xl overflow-hidden border border-white/10 h-64 relative">
              <iframe
                title="JIT Campus Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.124578132918!2d79.080556!3d21.226389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c7a522222221%3A0x123456789abcdef!2sJhulelal%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale opacity-80 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
            </div>

          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-white/10">
              {sent ? (
                <div className="flex flex-col items-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Delivered!</h3>
                  <p className="text-sm text-slate-300 max-w-md mt-2">
                    Thank you for contacting JIT ACM. Our public relations lead will respond to your inquiry within 24 hours.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-white hover:bg-slate-800 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                  <h3 className="text-xl font-bold text-white">Send Direct Message</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Your Name *</label>
                      <input
                        {...register("name")}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                      {errors.name && <span className="text-[10px] text-red-400 mt-1 block">{errors.name.message}</span>}
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Email Address *</label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                      {errors.email && <span className="text-[10px] text-red-400 mt-1 block">{errors.email.message}</span>}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Subject *</label>
                    <input
                      {...register("subject")}
                      placeholder="e.g. Sponsorship / Event Partnership Inquiry"
                      className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                    {errors.subject && <span className="text-[10px] text-red-400 mt-1 block">{errors.subject.message}</span>}
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Message Details *</label>
                    <textarea
                      {...register("message")}
                      rows={5}
                      placeholder="Write your query or proposal..."
                      className="w-full px-4 py-3 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                    {errors.message && <span className="text-[10px] text-red-400 mt-1 block">{errors.message.message}</span>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-2xl transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? "Sending..." : "Send Message to ACM Team"}</span>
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
