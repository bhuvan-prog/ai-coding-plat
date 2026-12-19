export default function Badge({ children, variant = "default" }) {
  const v = {
    default:  "bg-white/5 text-[#b7cdc0] border border-white/8",
    easy:     "bg-emerald-500/12 text-emerald-400 border border-emerald-500/25",
    medium:   "bg-amber-500/12 text-amber-400 border border-amber-500/25",
    hard:     "bg-red-500/12 text-red-400 border border-red-500/25",
    indigo:   "bg-emerald-500/12 text-emerald-400 border border-emerald-500/25",
    active:   "bg-emerald-500/12 text-emerald-400 border border-emerald-500/25",
    upcoming: "bg-blue-500/12 text-blue-400 border border-blue-500/25",
    ended:    "bg-white/5 text-[#90ab9c] border border-white/8",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium tracking-wide ${v[variant] ?? v.default}`}>
      {children}
    </span>
  );
}
