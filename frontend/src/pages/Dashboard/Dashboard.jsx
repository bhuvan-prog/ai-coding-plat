import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Brain, Code2, FileText, Trophy, MessagesSquare } from "lucide-react";
import api from "../../api/axios";
import useAuth from "../../hooks/useAuth";
import { getUserSubmissions } from "../../services/submissionService";
import { getProblems } from "../../services/problemService";

const tools = [
  ["/problems", Code2, "Problem library", "Solve coding challenges"],
  ["/ai", Brain, "AI assistant", "Review a solution"],
  ["/interview", MessagesSquare, "Mock interview", "Rehearse your answers"],
  ["/resume", FileText, "Résumé", "Check your skills"],
  ["/contest", Trophy, "Contests", "See upcoming events"]
];

export default function Dashboard() {
  const { user } = useAuth();
  const [state, setState] = useState(null);
  useEffect(() => {
    let active = true;
    Promise.all([api.get("/api/dashboard"), getUserSubmissions(user.id), getProblems()])
      .then(([summary, attempts, problems]) => {
        if (active) setState({ stats: summary.data.data, attempts, problems });
      }).catch(() => { if (active) setState({ error: true }); });
    return () => { active = false; };
  }, [user.id]);
  if (!state) return <p role="status">Loading your workspace…</p>;
  if (state.error) return <button onClick={() => location.reload()}>Couldn’t load your progress. Retry</button>;
  const { stats, attempts, problems } = state;
  const solved = new Set(attempts.filter(a => a.verdict === "Accepted").map(a => a.problem_id));
  const next = problems.find(p => !solved.has(p.id));
  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <section className="hero relative isolate overflow-hidden rounded-3xl border border-emerald-700/40 p-6 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-widest text-emerald-300">Practice dashboard</span>
        <h1 className="mt-4 mb-7 text-3xl sm:text-5xl font-bold tracking-tight break-words">Welcome, {user.name.split(" ")[0]}</h1>
        <Link className="inline-flex items-center gap-3 rounded-xl bg-emerald-300 text-black px-5 py-3 font-semibold" to={next ? "/problems/"+next.id : "/problems"}>
          {next ? "Try " + next.title : "Explore problems"} <ArrowUpRight size={18}/>
        </Link>
      </section>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[["Solved",solved.size],["Submissions",stats.submissions],["Contests",stats.contests],["Latest résumé score",stats.ats_score ?? "—"]].map(([label,value]) =>
          <div className="panel p-5" key={label}><p className="text-sm text-[var(--text-2)]">{label}</p><p className="mt-3 text-3xl font-semibold tabular-nums">{value}</p></div>)}
      </div>
      <div className="grid lg:grid-cols-5 gap-5">
        <section className="panel p-6 lg:col-span-3">
          <h2 className="text-lg font-semibold mb-4">Recent submissions</h2>
          {!attempts.length && <p className="text-sm text-[var(--text-2)]">Submit your first solution to see your results here.</p>}
          {attempts.slice(0,6).map(a => <Link key={a.id} to={"/problems/"+a.problem_id} className="flex justify-between items-center border-t border-white/10 py-4 text-sm hover:text-emerald-300">
            <span>{problems.find(p=>p.id===a.problem_id)?.title || "Problem "+a.problem_id}<small className="block text-[var(--text-3)] mt-1">{a.language} · {new Date(a.created_at).toLocaleDateString()}</small></span>
            <span className={a.verdict==="Accepted"?"text-emerald-300":"text-amber-300"}>{a.verdict}</span>
          </Link>)}
        </section>
        <section className="panel p-5 lg:col-span-2">
          {tools.map(([path,Icon,title,description]) => <Link key={path} to={path} className="flex gap-4 p-3 rounded-xl items-center hover:bg-emerald-400/10">
            <Icon className="text-emerald-300" size={19}/><span className="text-sm font-semibold">{title}<small className="block mt-1 font-normal text-[var(--text-2)]">{description}</small></span><ArrowUpRight size={15} className="ml-auto"/>
          </Link>)}
        </section>
      </div>
    </div>
  );
}
