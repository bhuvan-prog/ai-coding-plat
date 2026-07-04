import { NavLink } from "react-router-dom";
import { LayoutDashboard, Code2, Brain, FileText, MessageSquare, Trophy, User, Zap, Sparkles } from "lucide-react";

const menus = [
  { title: "Dashboard",    path: "/dashboard", icon: LayoutDashboard },
  { title: "Problems",     path: "/problems",  icon: Code2 },
  { title: "AI Assistant", path: "/ai",        icon: Brain },
  { title: "Resume",       path: "/resume",    icon: FileText },
  { title: "Interview",    path: "/interview", icon: MessageSquare },
  { title: "Contests",     path: "/contest",   icon: Trophy },
  { title: "Profile",      path: "/profile",   icon: User },
];

export default function Sidebar() {
  return (
    <aside className="w-[220px] h-screen bg-[#0a0a0f] border-r border-[#16161d] fixed left-0 top-0 flex flex-col z-40">
      {/* Logo */}
      <div className="px-5 py-5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0">
          <Zap size={15} className="text-white" fill="white" />
        </div>
        <div>
          <p className="text-[13px] font-bold text-white leading-none">CodeAI</p>
          <p className="text-[10px] text-[#62627a] mt-0.5 leading-none">Pro Platform</p>
        </div>
      </div>

      <div className="mx-4 h-px bg-[#16161d]" />

      {/* Nav */}
      <nav className="flex-1 px-2.5 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-[9px] font-semibold text-[#3a3a50] uppercase tracking-[0.12em] px-3 pb-2 pt-1">Main menu</p>
        {menus.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] transition-all duration-150 relative group ${
                  isActive
                    ? "bg-indigo-500/14 text-indigo-400 font-medium"
                    : "text-[#62627a] hover:text-[#c4c4d4] hover:bg-white/4"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-indigo-400 rounded-full" />
                  )}
                  <Icon size={16} className={isActive ? "text-indigo-400" : "text-[#3a3a50] group-hover:text-[#a1a1b5]"} />
                  {item.title}
                  {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 opacity-80" />}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Pro card */}
      <div className="p-3">
        <div className="rounded-xl bg-gradient-to-br from-indigo-500/12 to-violet-500/8 border border-indigo-500/18 p-3.5">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles size={13} className="text-indigo-400" />
            <p className="text-[12px] font-semibold text-indigo-300">Upgrade to Pro</p>
          </div>
          <p className="text-[11px] text-[#62627a] leading-relaxed">Unlock unlimited AI sessions & analytics</p>
          <button className="mt-3 w-full bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 text-indigo-300 text-[11px] font-medium py-1.5 rounded-lg transition-all">
            Learn more →
          </button>
        </div>
      </div>
    </aside>
  );
}
