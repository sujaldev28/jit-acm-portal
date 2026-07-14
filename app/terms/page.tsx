export const metadata = {
  title: "Terms of Service | JIT ACM Student Chapter",
  description: "Terms and conditions for utilizing JIT ACM digital platform and event services.",
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-6">Terms of Service</h1>
      <p className="text-sm text-slate-400 mb-8">Last Updated: July 2026</p>
      
      <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-6 text-sm text-muted-foreground leading-relaxed">
        <h2 className="text-lg font-bold text-white">1. Student Conduct Code</h2>
        <p>
          Members and hackathon participants must adhere to professional ethics, zero-plagiarism policies, fair competitive coding practices, and respect peer developers during workshops and CTF sprints.
        </p>

        <h2 className="text-lg font-bold text-white">2. Open Source Licensing</h2>
        <p>
          Code repositories maintained under JIT ACM GitHub org are governed by open source licenses (MIT / Apache 2.0). Attribution to JIT ACM student authors is required when reusing codebase assets.
        </p>

        <h2 className="text-lg font-bold text-white">3. Certificate Verification</h2>
        <p>
          Certificates issued by JIT ACM contain unique cryptographic hashes. Fraudulent alteration or duplication of chapter badges will lead to immediate membership revocation.
        </p>
      </div>
    </div>
  );
}
