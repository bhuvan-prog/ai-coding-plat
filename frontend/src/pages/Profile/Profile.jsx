import api from "../../api/axios";
async function downloadReport(id) {
  try {
    const { data } = await api.get("/api/resume/report/"+id, {responseType:"blob"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(data);
    link.download = "analysis.pdf";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  } catch { window.alert("Report unavailable"); }
}
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { User, Mail, Shield, Code2, FileText, Award, TrendingUp, CheckCircle2, XCircle, Clock } from "lucide-react";
import { getProfile, getResumeHistory, getSubmissions } from "../../services/profileService";
import Loader from "../../components/ui/Loader";
import Badge from "../../components/ui/Badge";

const verdictStyle = {
  "Accepted":     "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  "Wrong Answer": "text-red-400 bg-red-500/10 border-red-500/20",
  "Pending":      "text-[#90ab9c] bg-white/4 border-white/8",
};

export default function Profile() {
  const [profile, setProfile]       = useState(null);
  const [history, setHistory]       = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getProfile();
        const u = data.user;
        setProfile(u);
        const [res, subs] = await Promise.all([
          getResumeHistory(u.id).catch(() => []),
          getSubmissions(u.id).catch(() => []),
        ]);
        setHistory(res);
        setSubmissions(subs);
      } catch { toast.error("Failed to load profile"); }
      finally { setLoading(false); }
    }
    load();
  }, []);

  if (loading) return <Loader text="Loading profile…" />;

  const accepted = submissions.filter(s => s.verdict === "Accepted").length;
  const total = submissions.length;
  const rate = total > 0 ? Math.round((accepted / total) * 100) : 0;

  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-[28px] font-black text-white tracking-tight">Profile</h1>
        <p className="text-[#90ab9c] mt-1 text-sm">Your account and activity history</p>
      </div>

      {/* Profile hero */}
      <div className="bg-[#09120e] border border-[#20372c] rounded-2xl overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-emerald-600/30 via-emerald-600/20 to-emerald-600/10 relative">
          <div className="absolute inset-0 opacity-10" style={{backgroundImage:"linear-gradient(rgba(255,255,255,0.2) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.2) 1px,transparent 1px)",backgroundSize:"20px 20px"}} />
        </div>
        <div className="px-7 pb-6 -mt-10 flex items-end gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-[28px] font-black text-white shadow-xl shadow-emerald-500/25 border-4 border-[#09120e] flex-shrink-0">
            {profile?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div className="pb-1 flex-1">
            <h2 className="text-[20px] font-black text-white">{profile?.name}</h2>
            <div className="flex flex-wrap gap-4 mt-1.5">
              <span className="flex items-center gap-1.5 text-[12px] text-[#90ab9c]"><Mail size={12}/>{profile?.email}</span>
              <span className="flex items-center gap-1.5 text-[12px] text-[#90ab9c] capitalize"><Shield size={12}/>{profile?.role}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Code2,     label: "Submissions",      value: total,     color: "text-emerald-400",  bg: "bg-emerald-500/10 border-emerald-500/20"  },
          { icon: Award,     label: "Accepted",          value: accepted,  color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
          { icon: TrendingUp,label: "Acceptance Rate",   value: `${rate}%`,color: "text-emerald-400",  bg: "bg-emerald-500/10 border-emerald-500/20"  },
        ].map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className="bg-[#09120e] border border-[#20372c] rounded-2xl p-5">
            <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${bg}`}>
              <Icon size={18} className={color} />
            </div>
            <div className="text-[28px] font-black text-white leading-none">{value}</div>
            <div className="text-[12px] text-[#90ab9c] mt-1.5 font-medium">{label}</div>
          </div>
        ))}
      </div>

      {/* Two panels */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Submissions */}
        <div className="bg-[#09120e] border border-[#20372c] rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-[#16291f]">
            <Code2 size={15} className="text-emerald-400" />
            <h3 className="text-[14px] font-bold text-white">Recent Submissions</h3>
            <span className="ml-auto text-[11px] text-[#819e8d] font-medium">{submissions.length} total</span>
          </div>
          {submissions.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[#819e8d] text-sm">No submissions yet</p>
              <p className="text-[#819e8d] text-[11px] mt-1">Start solving problems!</p>
            </div>
          ) : (
            <div className="divide-y divide-[#16291f] max-h-[320px] overflow-y-auto">
              {submissions.slice(0, 15).map((sub, i) => (
                <div key={sub.id ?? i} className="flex items-center justify-between px-6 py-3.5">
                  <div>
                    <p className="text-[13px] font-medium text-white">Problem #{sub.problem_id}</p>
                    <p className="text-[10px] text-[#819e8d] mt-0.5 flex items-center gap-1"><Clock size={9}/>{sub.language ?? "python"}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${verdictStyle[sub.verdict] ?? verdictStyle["Pending"]}`}>
                    {sub.verdict || "Pending"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Resume history */}
        <div className="bg-[#09120e] border border-[#20372c] rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-[#16291f]">
            <FileText size={15} className="text-emerald-400" />
            <h3 className="text-[14px] font-bold text-white">Resume History</h3>
            <span className="ml-auto text-[11px] text-[#819e8d] font-medium">{history.length} analyzed</span>
          </div>
          {history.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[#819e8d] text-sm">No resumes analyzed yet</p>
              <p className="text-[#819e8d] text-[11px] mt-1">Upload your resume to get started</p>
            </div>
          ) : (
            <div className="divide-y divide-[#16291f] max-h-[320px] overflow-y-auto">
              {history.map((item, i) => {
                const score = item.ats_score ?? 0;
                const color = score >= 75 ? "text-emerald-400" : score >= 50 ? "text-amber-400" : "text-red-400";
                const bg    = score >= 75 ? "bg-emerald-500/10 border-emerald-500/20" : score >= 50 ? "bg-amber-500/10 border-amber-500/20" : "bg-red-500/10 border-red-500/20";
                return (
                  <div key={item.id ?? i} className="flex items-center justify-between px-6 py-3.5">
                    <div className="min-w-0 flex-1 pr-3">
                      <p className="text-[13px] font-medium text-white truncate">{item.file_name || `Resume ${i + 1}`}</p>
                      <button className="text-xs text-emerald-300" onClick={()=>downloadReport(item.id)}>Download PDF</button>
                    </div>
                    <span className={`text-[12px] font-bold px-3 py-1 rounded-full border ${bg} ${color} flex-shrink-0`}>
                      ATS {score}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
