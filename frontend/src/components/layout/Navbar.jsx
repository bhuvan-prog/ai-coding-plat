import { Search, Bell, ChevronDown, Settings } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="h-14 bg-[#07070a]/85 backdrop-blur-2xl border-b border-[#16161d] flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3a3a50]" size={14} />
        <input
          placeholder="Search problems, contests…"
          className="bg-[#0f0f14] border border-[#222230] rounded-lg pl-9 pr-4 py-2 text-sm outline-none w-64 text-[#f1f1f5] placeholder-[#3a3a50] focus:border-indigo-500/50 focus:bg-[#0f0f18] transition-all"
        />
      </div>

      <div className="flex items-center gap-2">
        <button className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-[#3a3a50] hover:text-[#a1a1b5] transition-all">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full ring-1 ring-[#07070a]" />
        </button>
        <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-[#3a3a50] hover:text-[#a1a1b5] transition-all">
          <Settings size={16} />
        </button>

        <div className="w-px h-5 bg-[#222230] mx-1" />

        <button
          onClick={handleLogout}
          className="flex items-center gap-2.5 hover:bg-white/4 rounded-xl px-2 py-1.5 transition-all group"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-[11px] font-bold text-white shadow-md shadow-indigo-500/20">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-[12px] font-medium text-[#f1f1f5] leading-tight">{user?.name || "User"}</p>
            <p className="text-[10px] text-[#62627a] leading-tight capitalize">{user?.role || "member"}</p>
          </div>
          <ChevronDown size={12} className="text-[#3a3a50] group-hover:text-[#62627a] transition-colors" />
        </button>
      </div>
    </header>
  );
}
