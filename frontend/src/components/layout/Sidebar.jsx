import { NavLink } from "react-router-dom";
import { LayoutDashboard, Code2, Brain, FileText, MessageSquare, Trophy, User, Zap } from "lucide-react";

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
    <aside className="workspace-nav w-[220px] h-screen bg-[#050b08] border-r border-[#101e18] fixed left-0 top-0 flex flex-col z-40">
      {/* Logo */}
      <div className="px-5 py-5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30 flex-shrink-0">
          <Zap size={15} className="text-white" fill="white" />
        </div>
        <div>
          <p className="text-[13px] font-bold text-white leading-none">CodeAI</p>
          <p className="text-[10px] text-[#90ab9c] mt-0.5 leading-none">Workspace</p>
        </div>
      </div>

      <div className="mx-4 h-px bg-[#101e18]" />

      {/* Nav */}
      <nav className="flex-1 px-2.5 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-[9px] font-semibold text-[#819e8d] uppercase tracking-[0.12em] px-3 pb-2 pt-1">Main menu</p>
        {menus.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] transition-all duration-150 relative group ${
                  isActive
                    ? "bg-emerald-500/14 text-emerald-400 font-medium"
                    : "text-[#90ab9c] hover:text-[#c4c4d4] hover:bg-white/4"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-emerald-400 rounded-full" />
                  )}
                  <Icon size={16} className={isActive ? "text-emerald-400" : "text-[#819e8d] group-hover:text-[#b7cdc0]"} />
                  {item.title}
                  {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-80" />}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

    </aside>
  );
}
