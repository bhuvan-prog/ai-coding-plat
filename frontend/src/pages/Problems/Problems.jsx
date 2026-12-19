import { useEffect, useMemo, useState } from "react";
import { Search, ArrowRight, Code2, Filter, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { getProblems } from "../../services/problemService";
import Loader from "../../components/ui/Loader";
import Badge from "../../components/ui/Badge";

const diffMap = { Easy: "easy", Medium: "medium", Hard: "hard" };
const tagColors = {
  "Array": "bg-blue-500/8 text-blue-400 border-blue-500/15",
  "Hash Map": "bg-emerald-500/8 text-emerald-400 border-emerald-500/15",
  "Stack": "bg-orange-500/8 text-orange-400 border-orange-500/15",
  "Dynamic Programming": "bg-pink-500/8 text-pink-400 border-pink-500/15",
  "Two Pointers": "bg-teal-500/8 text-teal-400 border-teal-500/15",
  "Binary Search": "bg-cyan-500/8 text-cyan-400 border-cyan-500/15",
};
const tagColor = (tag) => tagColors[tag] ?? "bg-white/5 text-[#90ab9c] border-white/8";

export default function Problems() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");

  useEffect(() => {
    getProblems().then(setProblems).catch(console.error).finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => problems.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) &&
    (difficulty === "All" || p.difficulty === difficulty)
  ), [problems, search, difficulty]);

  const counts = useMemo(() => ({
    All: problems.length,
    Easy: problems.filter(p => p.difficulty === "Easy").length,
    Medium: problems.filter(p => p.difficulty === "Medium").length,
    Hard: problems.filter(p => p.difficulty === "Hard").length,
  }), [problems]);

  if (loading) return <Loader text="Loading problems…" />;

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div>
        <h1 className="text-[28px] font-black text-white tracking-tight">Problems</h1>
        <p className="text-[#90ab9c] mt-1 text-sm">Solve coding interview questions and track your progress</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#819e8d]" size={14} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search problems…"
            className="w-full bg-[#09120e] border border-[#20372c] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-[#819e8d] outline-none focus:border-emerald-500/50 transition-all" />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", "Easy", "Medium", "Hard"].map(d => (
            <button key={d} onClick={() => setDifficulty(d)}
              className={`px-2 sm:px-4 py-2.5 rounded-xl text-[12px] font-semibold border transition-all ${
                difficulty === d
                  ? d === "Easy" ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                    : d === "Medium" ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                    : d === "Hard" ? "bg-red-500/15 border-red-500/30 text-red-400"
                    : "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                  : "bg-[#09120e] border-[#20372c] text-[#90ab9c] hover:border-[#365445] hover:text-[#b7cdc0]"
              }`}>
              {d} <span className="opacity-60 ml-1">{counts[d]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#09120e] border border-[#20372c] rounded-2xl overflow-hidden">
        {/* Head */}
        <div className="hidden lg:grid grid-cols-[1fr_130px_160px_110px] px-6 py-3 border-b border-[#16291f] bg-[#050b08]">
          {["Problem", "Difficulty", "Tags", ""].map((h, i) => (
            <div key={i} className="text-[10px] font-semibold text-[#819e8d] uppercase tracking-widest flex items-center gap-1.5">
              {i === 0 && <Filter size={10} />}{h}
            </div>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#101e18] border border-[#20372c] flex items-center justify-center mb-4">
              <Code2 size={22} className="text-[#819e8d]" />
            </div>
            <p className="text-[#b7cdc0] font-semibold">No problems found</p>
            <p className="text-[#819e8d] text-sm mt-1">Try a different search or filter</p>
          </div>
        ) : (
          <div className="divide-y divide-[#16291f]">
            {filtered.map((problem, idx) => (
              <div key={problem.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] gap-y-2 lg:grid-cols-[1fr_130px_160px_110px] px-4 lg:px-6 py-4 hover:bg-white/2 transition-colors group items-center">
                <div className="flex items-center gap-3 min-w-0 max-lg:col-span-2">
                  <span className="text-[11px] text-[#819e8d] font-mono w-5 flex-shrink-0">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="text-[13px] font-semibold text-white break-words min-w-0">{problem.title}</span>
                </div>
                <div><Badge variant={diffMap[problem.difficulty] ?? "default"}>{problem.difficulty}</Badge></div>
                <div className="hidden lg:flex flex-wrap gap-1">
                  {(problem.tags || "").split(",").slice(0, 2).map(t => t.trim()).filter(Boolean).map(tag => (
                    <span key={tag} className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${tagColor(tag)}`}>{tag}</span>
                  ))}
                </div>
                <div>
                  <Link to={`/problems/${problem.id}`}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/20 hover:border-emerald-500 px-3.5 py-1.5 rounded-lg transition-all duration-200">
                    Solve <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        {filtered.length > 0 && (
          <div className="px-6 py-3 border-t border-[#16291f] bg-[#050b08] flex items-center gap-2">
            <CheckCircle size={12} className="text-emerald-400" />
            <span className="text-[11px] text-[#90ab9c]">Showing {filtered.length} of {problems.length} problems</span>
          </div>
        )}
      </div>
    </div>
  );
}
