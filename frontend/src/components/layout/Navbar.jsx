import { Link, useNavigate } from "react-router-dom";
import { LogOut, CircleUserRound } from "lucide-react";
import useAuth from "../../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return <header className="flex items-center justify-between gap-4 px-5 h-16 bg-black/80 backdrop-blur-xl border-b border-white/10 sticky top-0 z-30">
    <Link to="/dashboard" className="font-bold text-emerald-300">CodeAI</Link>
    <Link to="/profile" className="ml-auto flex min-w-0 items-center gap-2 text-sm"><CircleUserRound size={18}/><span className="truncate">{user.name}</span></Link>
    <button className="inline-flex items-center gap-2 text-xs hover:text-emerald-300 whitespace-nowrap" onClick={()=>{logout(); navigate("/login");}}><LogOut size={15}/> Sign out</button>
  </header>;
}
