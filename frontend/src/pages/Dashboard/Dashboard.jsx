import { Link } from "react-router-dom";
import { ArrowRight, Brain, Code2, FileText, Trophy, CheckCircle2, Sparkles, Flame, Target, Clock } from "lucide-react";
import StatsGrid from "../../components/dashboard/StatsGrid";
import useAuth from "../../hooks/useAuth";

const activity = [
  { label: "Solved Two Sum",         sub: "Easy · Array",          time: "2h ago",  icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { label: "Resume analyzed",        sub: "ATS Score: 91",          time: "5h ago",  icon: FileText,     color: "text-violet-400",  bg: "bg-violet-500/10" },
  { label: "AI interview session",   sub: "Google · SDE-1",         time: "1d ago",  icon: Brain,        color: "text-indigo-400",  bg: "bg-indigo-500/10" },
  { label: "Joined Weekly Contest",  sub: "Rank #42 / 310",         time: "2d ago",  icon: Trophy,       color: "text-amber-400",   bg: "bg-amber-500/10"  },
];

const quickLinks = [
  { to: "/problems",  label: "Problems",     desc: "500+ questions",    icon: Code2,   color: "text-indigo-400",  bg: "bg-indigo-500/10 border-indigo-500/15"  },
  { to: "/resume",    label: "Resume",       desc: "ATS scoring",       icon: FileText, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/15" },
  { to: "/ai",        label: "AI Assistant", desc: "Hints & reviews",   icon: Brain,   color: "text-violet-400",  bg: "bg-violet-500/10 border-violet-500/15"  },
  { to: "/contest",   label: "Contests",     desc: "Live & upcoming",   icon: Trophy,  color: "text-amber-400",   bg: "bg-amber-500/10 border-amber-500/15"    },
];

const todayGoals = [
  { label: "Solve 3 problems", done: true  },
  { label: "AI code review",   done: true  },
  { label: "Update resume",    done: false },
  { label: "Mock interview",   done: false },
];

export default function Dashboard() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "there";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[12px] text-[#62627a] font-medium mb-1">{greeting} 👋</p>
          <h1 className="text-[28px] font-black text-white tracking-tight">{firstName}'s Dashboard</h1>
          <p className="text-[#62627a] mt-1 text-sm">Here's how your placement prep is going</p>
        </div>
        <div className="flex items-center gap-2 bg-[#0f0f14] border border-[#222230] rounded-xl px-4 py-2.5">
          <Flame size={16} className="text-orange-400" />
          <span className="text-sm font-semibold text-white">7 day streak</span>
        </div>
      </div>

      {/* Stats */}
      <StatsGrid />

      {/* Banner */}
      <div className="relative rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#3730a3] via-[#4f46e5] to-[#7c3aed]" />
        <div className="absolute inset-0 opacity-20" style={{backgroundImage:"linear-gradient(rgba(255,255,255,0.15) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.15) 1px,transparent 1px)",backgroundSize:"30px 30px"}} />
        <div className="absolute -right-16 -top-16 w-56 h-56 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -right-8 bottom-0 w-40 h-40 bg-violet-400/20 rounded-full blur-2xl" />
        <div className="relative px-8 py-8 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white/90 text-[11px] font-medium mb-3">
              <Sparkles size={11} /> Keep the streak going
            </div>
            <h2 className="text-[22px] font-black text-white tracking-tight">Continue your prep journey</h2>
            <p className="mt-1.5 text-indigo-200 text-[13px] leading-relaxed max-w-md">
              Practice coding, improve your resume, and ace interviews with AI guidance.
            </p>
            <div className="mt-5 flex gap-3">
              <Link to="/problems" className="bg-white text-indigo-700 hover:bg-indigo-50 px-5 py-2.5 rounded-xl font-semibold text-[13px] transition-all shadow-lg">
                Start solving
              </Link>
              <Link to="/ai" className="border border-white/30 hover:bg-white/10 text-white px-5 py-2.5 rounded-xl text-[13px] font-medium transition-all">
                Open AI Assistant
              </Link>
            </div>
          </div>
          <div className="hidden lg:flex flex-col gap-2 flex-shrink-0">
            {["Two Sum — Solved ✓", "Resume — 91 ATS ✓", "Interview — Ready →"].map((t, i) => (
              <div key={i} className="bg-white/10 backdrop-blur border border-white/15 rounded-xl px-4 py-2.5 text-white/90 text-[12px] font-medium min-w-[190px]">
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Two column */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Activity */}
        <div className="lg:col-span-2 bg-[#0f0f14] border border-[#222230] rounded-2xl overflow-hidden">
          <div className="flex justify-between items-center px-6 py-4 border-b border-[#1d1d26]">
            <div>
              <h3 className="text-[14px] font-bold text-white">Recent Activity</h3>
              <p className="text-[11px] text-[#62627a] mt-0.5">Your last 4 actions</p>
            </div>
            <button className="text-[12px] text-indigo-400 hover:text-indigo-300 font-medium transition-colors">View all →</button>
          </div>
          <div className="divide-y divide-[#1d1d26]">
            {activity.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-4 px-6 py-4 hover:bg-white/2 transition-colors group cursor-default">
                  <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={16} className={item.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-white">{item.label}</p>
                    <p className="text-[11px] text-[#62627a] mt-0.5">{item.sub}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-[#3a3a50]">{item.time}</span>
                    <ArrowRight size={13} className="text-[#3a3a50] group-hover:text-[#62627a] transition-colors" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Today's goals */}
          <div className="bg-[#0f0f14] border border-[#222230] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#1d1d26] flex items-center gap-2">
              <Target size={15} className="text-indigo-400" />
              <h3 className="text-[14px] font-bold text-white">Today's Goals</h3>
              <span className="ml-auto text-[11px] text-[#62627a]">2/4 done</span>
            </div>
            <div className="p-4 space-y-2">
              {todayGoals.map((g) => (
                <div key={g.label} className={`flex items-center gap-3 p-3 rounded-xl ${g.done ? "bg-emerald-500/6 border border-emerald-500/15" : "bg-[#16161d] border border-[#222230]"}`}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${g.done ? "bg-emerald-500 border-emerald-500" : "border-[#2e2e40]"}`}>
                    {g.done && <CheckCircle2 size={11} className="text-white" />}
                  </div>
                  <span className={`text-[12px] font-medium ${g.done ? "text-emerald-400 line-through decoration-emerald-600" : "text-[#a1a1b5]"}`}>{g.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick access */}
          <div className="bg-[#0f0f14] border border-[#222230] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#1d1d26]">
              <h3 className="text-[14px] font-bold text-white">Quick Access</h3>
            </div>
            <div className="p-3 space-y-1.5">
              {quickLinks.map(({ to, label, desc, icon: Icon, color, bg }) => (
                <Link key={label} to={to}
                  className="flex items-center gap-3 rounded-xl border border-[#1d1d26] hover:border-[#2e2e40] p-3 hover:bg-[#16161d] transition-all group">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${bg}`}>
                    <Icon size={15} className={color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold text-white">{label}</p>
                    <p className="text-[10px] text-[#62627a]">{desc}</p>
                  </div>
                  <ArrowRight size={13} className="text-[#3a3a50] group-hover:text-[#62627a] transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-[#0f0f14] border border-[#222230] rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <Clock size={15} className="text-indigo-400" />
          <h3 className="text-[14px] font-bold text-white">Today's Progress</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { label: "Problems Solved", val: "12 / 20", pct: 60,  color: "from-indigo-500 to-violet-500" },
            { label: "Interview Prep",  val: "60%",     pct: 60,  color: "from-emerald-500 to-teal-400" },
            { label: "AI Sessions",     val: "3 / 5",   pct: 60,  color: "from-violet-500 to-purple-400" },
            { label: "Resume Score",    val: "91 / 100", pct: 91, color: "from-amber-500 to-orange-400" },
          ].map((p) => (
            <div key={p.label}>
              <div className="flex justify-between text-[12px] mb-2">
                <span className="text-[#a1a1b5] font-medium">{p.label}</span>
                <span className="text-white font-bold">{p.val}</span>
              </div>
              <div className="h-1.5 bg-[#1d1d26] rounded-full overflow-hidden">
                <div className={`h-full rounded-full bg-gradient-to-r ${p.color} transition-all duration-700`} style={{ width: `${p.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
