import { Link } from "react-router-dom";
import { Zap, Code2, FileText, Brain, MessageSquare, Trophy, ArrowRight, CheckCircle, Star, Users, TrendingUp, Shield } from "lucide-react";

const features = [
  { icon: Code2,        title: "Coding Problems",   desc: "500+ curated problems from Easy to Hard with AI-powered hints.", color: "text-indigo-400", glow: "from-indigo-500/20 to-indigo-500/0", border: "border-indigo-500/15" },
  { icon: FileText,     title: "Resume Analyzer",   desc: "AI-powered ATS scoring, skill gap analysis, and improvement tips.", color: "text-emerald-400", glow: "from-emerald-500/20 to-emerald-500/0", border: "border-emerald-500/15" },
  { icon: Brain,        title: "AI Assistant",      desc: "Get hints, code reviews, complexity analysis and debugging.", color: "text-violet-400", glow: "from-violet-500/20 to-violet-500/0", border: "border-violet-500/15" },
  { icon: MessageSquare,title: "Interview Prep",    desc: "AI-generated questions for any company and role.", color: "text-amber-400", glow: "from-amber-500/20 to-amber-500/0", border: "border-amber-500/15" },
];

const stats = [
  { icon: Users,      value: "50,000+", label: "Active learners" },
  { icon: Code2,      value: "500+",    label: "Coding problems" },
  { icon: TrendingUp, value: "92%",     label: "Interview success" },
  { icon: Shield,     value: "4.9★",    label: "User rating" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#07070a] text-[#f1f1f5] overflow-x-hidden">
      {/* Nav */}
      <nav className="flex justify-between items-center px-8 lg:px-16 py-4 border-b border-[#16161d] sticky top-0 bg-[#07070a]/90 backdrop-blur-2xl z-50">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Zap size={14} className="text-white" fill="white" />
          </div>
          <span className="font-bold text-[15px] text-white">CodeAI</span>
        </div>
        <div className="flex gap-2">
          <Link to="/login" className="px-4 py-2 rounded-xl border border-[#222230] hover:border-[#2e2e40] text-[#a1a1b5] hover:text-[#f1f1f5] text-sm font-medium transition-all">
            Sign in
          </Link>
          <Link to="/register" className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all shadow-lg shadow-indigo-500/25">
            Get started free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-24 pb-20 px-6 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-indigo-500/6 rounded-full blur-[120px]" />
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-violet-500/5 rounded-full blur-[80px]" />
        <div className="absolute top-10 right-1/4 w-48 h-48 bg-blue-500/5 rounded-full blur-[80px]" />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.02]" style={{backgroundImage:"linear-gradient(#a1a1b5 1px,transparent 1px),linear-gradient(90deg,#a1a1b5 1px,transparent 1px)",backgroundSize:"50px 50px"}} />

        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/8 text-indigo-400 text-[11px] font-medium tracking-wide mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            AI-POWERED CODING PLATFORM
          </div>

          <h1 className="text-[56px] lg:text-[72px] font-black leading-[0.95] tracking-[-0.04em] text-white mb-6">
            Crack coding
            <br />
            interviews with{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              AI
            </span>
          </h1>

          <p className="text-[17px] text-[#62627a] max-w-xl mx-auto leading-relaxed mb-10">
            Practice problems, analyze your resume, simulate real interviews, and compete in contests — all in one AI-enhanced platform.
          </p>

          <div className="flex justify-center gap-3 flex-wrap">
            <Link to="/register" className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-7 py-3.5 rounded-xl font-semibold text-sm transition-all shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/35 hover:-translate-y-0.5">
              Start for free <ArrowRight size={15} />
            </Link>
            <Link to="/login" className="inline-flex items-center gap-2 border border-[#222230] hover:border-[#2e2e40] bg-[#0f0f14] hover:bg-[#16161d] text-[#a1a1b5] hover:text-[#f1f1f5] px-7 py-3.5 rounded-xl font-medium text-sm transition-all">
              Sign in
            </Link>
          </div>

          {/* Trust line */}
          <div className="mt-10 flex items-center justify-center gap-6 flex-wrap">
            {["AI-powered hints", "ATS resume scoring", "Mock interviews", "Live contests", "Progress analytics"].map(p => (
              <div key={p} className="flex items-center gap-1.5 text-[#62627a] text-[12px]">
                <CheckCircle size={13} className="text-indigo-400" />
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="bg-[#0f0f14] border border-[#222230] rounded-2xl p-6 text-center hover:border-[#2e2e40] transition-all">
              <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon size={18} className="text-indigo-400" />
              </div>
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-[12px] text-[#62627a] mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="text-center mb-14">
          <p className="text-[11px] font-semibold text-indigo-400 uppercase tracking-widest mb-3">Everything you need</p>
          <h2 className="text-4xl font-black text-white tracking-tight">One platform, endless growth</h2>
          <p className="text-[#62627a] mt-3 text-base">Every tool you need to go from beginner to job-ready.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className={`group relative bg-[#0f0f14] border ${f.border} rounded-2xl p-7 overflow-hidden hover:border-opacity-40 hover:-translate-y-0.5 transition-all duration-300 cursor-default`}>
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl ${f.glow} rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.glow} border ${f.border} flex items-center justify-center mb-5`}>
                  <Icon size={20} className={f.color} />
                </div>
                <h3 className="text-[15px] font-bold text-white mb-2">{f.title}</h3>
                <p className="text-[13px] text-[#62627a] leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 pb-28">
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700" />
          <div className="absolute inset-0 opacity-30" style={{backgroundImage:"linear-gradient(rgba(255,255,255,0.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.1) 1px,transparent 1px)",backgroundSize:"30px 30px"}} />
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="relative px-10 py-16 text-center">
            <p className="text-[11px] font-semibold text-indigo-200 uppercase tracking-widest mb-3">Get started today</p>
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Ready to ace your next interview?</h2>
            <p className="text-indigo-200 text-base mb-8 max-w-md mx-auto">Join 50,000+ developers who are preparing smarter with CodeAI.</p>
            <Link to="/register" className="inline-flex items-center gap-2 bg-white text-indigo-700 hover:bg-indigo-50 px-8 py-3.5 rounded-xl font-bold text-sm transition-all shadow-xl hover:-translate-y-0.5">
              Create free account <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
