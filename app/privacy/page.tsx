export const metadata = {
  title: "Privacy Policy | JIT ACM Student Chapter",
  description: "Privacy policy documentation for JIT ACM Student Chapter website and member services.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-6">Privacy Policy</h1>
      <p className="text-sm text-slate-400 mb-8">Last Updated: July 2026</p>
      
      <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-6 text-sm text-muted-foreground leading-relaxed">
        <h2 className="text-lg font-bold text-white">1. Data Collection & Usage</h2>
        <p>
          JIT ACM Student Chapter collects information submitted via membership registration forms, event registrations, and direct contact inquiries. This includes your name, institutional email address, department, academic year, and phone number.
        </p>

        <h2 className="text-lg font-bold text-white">2. Purpose of Processing</h2>
        <p>
          Your data is used strictly for organizing student workshops, verifying hackathon participation, processing global ACM member IDs, issuing official certificates, and sending chapter announcements.
        </p>

        <h2 className="text-lg font-bold text-white">3. Third-Party Sharing</h2>
        <p>
          We do not sell, trade, or transfer student personal data to outside commercial entities. Information may only be shared with ACM Global International or Jhulelal Institute of Technology administration for official academic audit purposes.
        </p>
      </div>
    </div>
  );
}
