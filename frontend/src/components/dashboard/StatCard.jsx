export default function StatCard({ title, value, icon, trend, color = "indigo" }) {
  const colors = {
    indigo:  { ring: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",  glow: "shadow-emerald-500/10" },
    emerald: { ring: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", glow: "shadow-emerald-500/10" },
    amber:   { ring: "bg-amber-500/10 text-amber-400 border-amber-500/20",    glow: "shadow-amber-500/10" },
    violet:  { ring: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",  glow: "shadow-emerald-500/10" },
  };
  const c = colors[color] ?? colors.indigo;
  return (
    <div className={`bg-[#09120e] border border-[#20372c] rounded-2xl p-5 hover:border-[#365445] transition-all duration-200 shadow-lg ${c.glow}`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${c.ring}`}>
          {icon}
        </div>
        {trend && (
          <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
            {trend}
          </span>
        )}
      </div>
      <div className="text-[30px] font-black text-white leading-none tracking-tight">{value}</div>
      <div className="text-[12px] text-[#90ab9c] mt-1.5 font-medium">{title}</div>
    </div>
  );
}
