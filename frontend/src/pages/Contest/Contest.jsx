import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Trophy, Calendar, Clock, Users, ArrowRight, Zap } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import { getContests, registerContest } from "../../services/contestService";
import Loader from "../../components/ui/Loader";
import Badge from "../../components/ui/Badge";

const statusVariant = { Active: "active", Upcoming: "upcoming", Ended: "ended" };
const diffVariant   = { Easy: "easy", Medium: "medium", Hard: "hard" };

const statusDot = {
  Active:   "bg-emerald-400",
  Upcoming: "bg-blue-400",
  Ended:    "bg-[#3a3a50]",
};

export default function Contest() {
  const [contests, setContests] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [registering, setRegistering] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    getContests().then(setContests).catch(() => toast.error("Failed to load contests")).finally(() => setLoading(false));
  }, []);

  async function register(id) {
    try {
      setRegistering(id);
      await registerContest({ contest_id: id, user_id: user.id });
      toast.success("Registered successfully!");
    } catch { toast.error("Registration failed"); }
    finally { setRegistering(null); }
  }

  if (loading) return <Loader text="Loading contests…" />;

  const active   = contests.filter(c => c.status === "Active");
  const upcoming = contests.filter(c => c.status === "Upcoming");
  const ended    = contests.filter(c => c.status === "Ended");

  return (
    <div className="space-y-8 max-w-7xl">
      <div>
        <h1 className="text-[28px] font-black text-white tracking-tight flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
            <Trophy size={15} className="text-white" />
          </div>
          Coding Contests
        </h1>
        <p className="text-[#62627a] mt-1.5 text-sm">Compete with others and climb the leaderboard</p>
      </div>

      {contests.length === 0 ? (
        <div className="bg-[#0f0f14] border border-[#222230] rounded-2xl flex flex-col items-center justify-center py-24 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#16161d] border border-[#222230] flex items-center justify-center mb-4">
            <Calendar size={22} className="text-[#3a3a50]" />
          </div>
          <p className="text-[#a1a1b5] font-semibold">No contests yet</p>
          <p className="text-[#3a3a50] text-sm mt-1">Check back soon for new contests</p>
        </div>
      ) : (
        <>
          {active.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <h2 className="text-[13px] font-bold text-white uppercase tracking-widest">Live Now</h2>
              </div>
              <div className="grid lg:grid-cols-2 gap-4">
                {active.map(c => <ContestCard key={c.id} contest={c} onRegister={register} registering={registering} />)}
              </div>
            </section>
          )}
          {upcoming.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <h2 className="text-[13px] font-bold text-white uppercase tracking-widest">Upcoming</h2>
              </div>
              <div className="grid lg:grid-cols-2 gap-4">
                {upcoming.map(c => <ContestCard key={c.id} contest={c} onRegister={register} registering={registering} />)}
              </div>
            </section>
          )}
          {ended.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#3a3a50]" />
                <h2 className="text-[13px] font-bold text-[#62627a] uppercase tracking-widest">Ended</h2>
              </div>
              <div className="grid lg:grid-cols-2 gap-4 opacity-60">
                {ended.map(c => <ContestCard key={c.id} contest={c} onRegister={register} registering={registering} ended />)}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

function ContestCard({ contest: c, onRegister, registering, ended }) {
  return (
    <div className={`bg-[#0f0f14] border rounded-2xl p-6 flex flex-col transition-all duration-200 ${
      c.status === "Active" ? "border-emerald-500/25 hover:border-emerald-500/40" :
      c.status === "Upcoming" ? "border-[#222230] hover:border-[#2e2e40]" :
      "border-[#1d1d26]"
    }`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 min-w-0 pr-3">
          <h3 className="text-[15px] font-bold text-white leading-tight">{c.title}</h3>
        </div>
        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
          <Badge variant={statusVariant[c.status] ?? "default"}>{c.status}</Badge>
          <Badge variant={diffVariant[c.difficulty] ?? "default"}>{c.difficulty}</Badge>
        </div>
      </div>

      <p className="text-[12px] text-[#62627a] leading-relaxed flex-1 mb-5">{c.description}</p>

      <div className="flex items-center gap-4 mb-5 text-[11px] text-[#62627a]">
        {c.duration && (
          <div className="flex items-center gap-1.5"><Clock size={11} className="text-[#3a3a50]" />{c.duration} min</div>
        )}
        <div className="flex items-center gap-1.5"><Users size={11} className="text-[#3a3a50]" />Open</div>
      </div>

      {ended ? (
        <button className="w-full py-2.5 rounded-xl text-[12px] font-semibold bg-[#16161d] border border-[#222230] text-[#62627a]">
          View Results
        </button>
      ) : c.status === "Active" ? (
        <button onClick={() => onRegister(c.id)} disabled={registering === c.id}
          className="w-full py-2.5 rounded-xl text-[12px] font-bold bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2">
          <Zap size={13} /> {registering === c.id ? "Registering…" : "Join Now"}
        </button>
      ) : (
        <button onClick={() => onRegister(c.id)} disabled={registering === c.id}
          className="w-full py-2.5 rounded-xl text-[12px] font-bold bg-indigo-500 hover:bg-indigo-600 disabled:opacity-60 text-white shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2">
          <ArrowRight size={13} /> {registering === c.id ? "Registering…" : "Register"}
        </button>
      )}
    </div>
  );
}
