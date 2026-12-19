import { Brain, Code2, Trophy, FileText, Star, TrendingUp } from "lucide-react";

const stats = [
  { label: "Practice", value: "01" },
  { label: "Review", value: "02" },
  { label: "Repeat", value: "03" },
];

const features = [
  { icon: Code2,    title: "Coding Problems",  desc: "Practice with sample inputs and outputs" },
  { icon: Brain,    title: "AI Code Review",         desc: "Instant hints, debug & optimize" },
  { icon: FileText, title: "Resume Analyzer",        desc: "ATS scoring & skill gap insights" },
  { icon: Trophy,   title: "Live Contests",          desc: "Compete and climb the leaderboard" },
];

export default function AuthHero() {
  return (
    <div className="hidden lg:flex flex-col justify-center w-[52%] px-16 relative overflow-hidden bg-[#040a07] border-r border-[#101e18]">
      {/* Background glows */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-emerald-600/8 rounded-full blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-600/6 rounded-full blur-[100px]" />
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.025]" style={{backgroundImage:"linear-gradient(#b7cdc0 1px,transparent 1px),linear-gradient(90deg,#b7cdc0 1px,transparent 1px)",backgroundSize:"40px 40px"}} />

      <div className="relative z-10">
        {/* Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-8">
          <Star size={11} fill="currentColor" /> Interview preparation
        </div>

        <h1 className="text-[42px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
          Your AI partner<br />
          for{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-emerald-400 to-emerald-400 bg-clip-text text-transparent">
            landing the offer
          </span>
        </h1>

        <p className="mt-5 text-[15px] text-[#90ab9c] leading-relaxed max-w-sm">
          Practice coding, sharpen your resume, simulate real interviews, and compete — all in one AI-powered platform.
        </p>

        {/* Stats */}
        <div className="mt-8 flex gap-6">
          {stats.map(s => (
            <div key={s.label}>
              <p className="text-xl font-bold text-white">{s.value}</p>
              <p className="text-xs text-[#90ab9c] mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-[#101e18]" />

        {/* Features */}
        <div className="space-y-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-[#101e18] border border-[#20372c] flex items-center justify-center flex-shrink-0 group-hover:border-emerald-500/30 group-hover:bg-emerald-500/8 transition-all">
                <Icon size={17} className="text-emerald-400" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#e1e1f5]">{title}</p>
                <p className="text-[11px] text-[#90ab9c] mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
