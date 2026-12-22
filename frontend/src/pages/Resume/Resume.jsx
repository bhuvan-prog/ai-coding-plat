import { useState } from "react";
import toast from "react-hot-toast";
import { Upload, FileText, CheckCircle2, XCircle, Star, Sparkles, BarChart2 } from "lucide-react";
import { analyzeResume } from "../../services/resumeService";
import useAuth from "../../hooks/useAuth";

export default function Resume() {
  const { user } = useAuth();
  const [file, setFile]     = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);

  async function upload() {
    if (!file) { toast.error("Choose a PDF or DOCX first"); return; }
    if (file.size > 4900000) { toast.error("Select a file smaller than 4.9 MB"); return; }
    const form = new FormData();
    form.append("resume", file);
    form.append("user_id", user.id);
    try {
      setLoading(true);
      const res = await analyzeResume(form);
      setResult(res.analysis);
      toast.success(res.analysis.practice ? "Section checklist ready" : "Resume analyzed successfully");
    } catch (e) {
      toast.error(e.response?.data?.message || "Analysis failed");
    } finally { setLoading(false); }
  }

  const score  = result?.ats_score ?? 0;
  const sColor = score >= 75 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444";
  const sText  = score >= 75 ? "text-emerald-400" : score >= 50 ? "text-amber-400" : "text-red-400";
  const offset = 251.2 - (251.2 * score) / 100;

  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-[28px] font-black text-white tracking-tight flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <FileText size={15} className="text-white" />
          </div>
          Resume Analyzer
        </h1>
        <p className="text-[#90ab9c] mt-1.5 text-sm">Upload your resume for an instant ATS score and skill gap analysis</p>
      </div>

      <div className="grid lg:grid-cols-[420px_1fr] gap-5 items-start">
        {/* Upload */}
        <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-6 space-y-4">
          <label
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) setFile(f); }}
            className={`flex flex-col items-center justify-center gap-4 border-2 border-dashed rounded-2xl py-14 cursor-pointer transition-all ${dragging ? "border-emerald-500/60 bg-emerald-500/5" : "border-[#20372c] hover:border-emerald-500/35 hover:bg-emerald-500/3"}`}>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${dragging ? "bg-emerald-500/20 border border-emerald-500/30" : "bg-[#101e18] border border-[#20372c]"}`}>
              <Upload size={24} className={dragging ? "text-emerald-400" : "text-[#819e8d]"} />
            </div>
            <div className="text-center">
              <p className="text-[13px] font-semibold text-white">{file ? file.name : "Drop your resume here"}</p>
              <p className="text-[11px] text-[#90ab9c] mt-1">PDF or DOCX · Max 4.9 MB · Or click to browse</p>
            </div>
            <input type="file" accept=".pdf,.docx" onChange={e => setFile(e.target.files[0])} className="hidden" />
          </label>

          {file && (
            <div className="flex items-center gap-3 bg-[#101e18] border border-[#20372c] rounded-xl px-4 py-3">
              <div className="w-8 h-8 rounded-lg bg-red-500/15 border border-red-500/20 flex items-center justify-center">
                <FileText size={14} className="text-red-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-white truncate">{file.name}</p>
                <p className="text-[10px] text-[#90ab9c]">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <button onClick={() => setFile(null)} className="text-[#819e8d] hover:text-red-400 text-lg leading-none transition-colors">×</button>
            </div>
          )}

          <p className="text-xs text-[var(--text-2)] mb-3">Analysis sends extracted text to the configured AI gateway and model provider. Your report is saved in Profile. Remove sensitive details before uploading.</p>
          <button onClick={upload} disabled={loading || !file}
            className="w-full py-3 rounded-xl text-[13px] font-bold bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2">
            {loading
              ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Analyzing…</>
              : <><Sparkles size={15} /> Analyze Resume</>}
          </button>

          {/* Tips */}
          <div className="bg-[#050b08] border border-[#16291f] rounded-xl p-4 space-y-2">
            <p className="text-[11px] font-bold text-[#90ab9c] uppercase tracking-widest">Tips for higher ATS score</p>
            {["Use standard section headings", "Include keywords from job postings", "Avoid tables and graphics", "Use bullet points for achievements"].map(t => (
              <div key={t} className="flex items-start gap-2">
                <CheckCircle2 size={11} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-[11px] text-[#90ab9c]">{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        {result ? (
          <div className="space-y-4">
            {/* Score card */}
            <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-6 flex items-center gap-6">
              <div className="relative w-28 h-28 flex-shrink-0">
                <svg width="112" height="112" viewBox="0 0 100 100" className="-rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#16291f" strokeWidth="8" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke={sColor} strokeWidth="8"
                    strokeDasharray="251.2" strokeDashoffset={offset} strokeLinecap="round"
                    style={{transition:"stroke-dashoffset 1s ease"}} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-[26px] font-black ${sText}`}>{score}</span>
                  <span className="text-[10px] text-[#819e8d] font-medium">/ 100</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <BarChart2 size={16} className="text-emerald-400" />
                  <h2 className="text-[16px] font-black text-white">{result.practice ? "Section checklist" : "ATS Score"}</h2>
                </div>
                <p className="text-[13px] text-[#b7cdc0] leading-relaxed max-w-sm">{result.summary}</p>
                <div className="mt-3 flex gap-2">
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${score >= 75 ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : score >= 50 ? "bg-amber-500/10 border-amber-500/20 text-amber-400" : "bg-red-500/10 border-red-500/20 text-red-400"}`}>
                    {score >= 75 ? "Excellent" : score >= 50 ? "Good" : "Needs work"}
                  </span>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-5">
                <h3 className="text-[12px] font-bold text-white mb-4 flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-emerald-400" /> Skills Found
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(result.skills || []).map(s => (
                    <span key={s} className="px-3 py-1 bg-emerald-500/8 border border-emerald-500/18 text-emerald-400 text-[11px] font-semibold rounded-full">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-5">
                <h3 className="text-[12px] font-bold text-white mb-4 flex items-center gap-2">
                  <XCircle size={14} className="text-red-400" /> Missing Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(result.missing_skills || []).map(s => (
                    <span key={s} className="px-3 py-1 bg-red-500/8 border border-red-500/18 text-red-400 text-[11px] font-semibold rounded-full">{s}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Strengths + Improvements */}
            {(result.strengths?.length > 0 || result.improvements?.length > 0) && (
              <div className="grid md:grid-cols-2 gap-4">
                {result.strengths?.length > 0 && (
                  <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-5">
                    <h3 className="text-[12px] font-bold text-white mb-4 flex items-center gap-2">
                      <Star size={14} className="text-amber-400" /> Strengths
                    </h3>
                    <ul className="space-y-2.5">
                      {result.strengths.map((s, i) => (
                        <li key={i} className="text-[12px] text-[#b7cdc0] flex gap-2 leading-relaxed">
                          <span className="text-amber-400 flex-shrink-0 mt-0.5">✦</span>{s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {result.improvements?.length > 0 && (
                  <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-5">
                    <h3 className="text-[12px] font-bold text-white mb-4 flex items-center gap-2">
                      <FileText size={14} className="text-emerald-400" /> Improvements
                    </h3>
                    <ul className="space-y-2.5">
                      {result.improvements.map((s, i) => (
                        <li key={i} className="text-[12px] text-[#b7cdc0] flex gap-2 leading-relaxed">
                          <span className="text-emerald-400 flex-shrink-0 mt-0.5">→</span>{s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-[#09120e] border border-[#20372c] rounded-2xl flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-teal-500/10 border border-emerald-500/20 flex items-center justify-center mb-5">
              <FileText size={28} className="text-emerald-400" />
            </div>
            <p className="text-[14px] font-semibold text-[#b7cdc0]">Upload your resume to begin</p>
            <p className="text-[12px] text-[#819e8d] mt-1.5 max-w-xs">We'll analyze it for ATS compatibility, skill gaps, and improvement areas</p>
          </div>
        )}
      </div>
    </div>
  );
}
