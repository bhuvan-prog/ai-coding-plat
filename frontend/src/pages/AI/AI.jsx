import { useState } from "react";
import toast from "react-hot-toast";
import { Lightbulb, ClipboardCheck, BookOpen, Gauge, Bug, Rocket, Sparkles, Copy, Check } from "lucide-react";
import { explainCode, reviewCode, getHint, optimizeCode, debugCode, analyzeComplexity } from "../../services/aiService";

const actions = [
  { key:"hint",       label:"Hint",       icon:Lightbulb,       color:"text-amber-400",  bg:"bg-amber-500/8 border-amber-500/20 hover:bg-amber-500/15 hover:border-amber-500/35" },
  { key:"review",     label:"Review",     icon:ClipboardCheck,  color:"text-emerald-400", bg:"bg-emerald-500/8 border-emerald-500/20 hover:bg-emerald-500/15 hover:border-emerald-500/35" },
  { key:"explain",    label:"Explain",    icon:BookOpen,         color:"text-emerald-400",bg:"bg-emerald-500/8 border-emerald-500/20 hover:bg-emerald-500/15 hover:border-emerald-500/35" },
  { key:"complexity", label:"Complexity", icon:Gauge,            color:"text-emerald-400", bg:"bg-emerald-500/8 border-emerald-500/20 hover:bg-emerald-500/15 hover:border-emerald-500/35" },
  { key:"debug",      label:"Debug",      icon:Bug,              color:"text-red-400",    bg:"bg-red-500/8 border-red-500/20 hover:bg-red-500/15 hover:border-red-500/35" },
  { key:"optimize",   label:"Optimize",   icon:Rocket,           color:"text-blue-400",   bg:"bg-blue-500/8 border-blue-500/20 hover:bg-blue-500/15 hover:border-blue-500/35" },
];

export default function AI() {
  const [problem, setProblem] = useState("");
  const [code, setCode]       = useState("");
  const [result, setResult]   = useState("");
  const [loading, setLoading] = useState(false);
  const [active, setActive]   = useState(null);
  const [copied, setCopied]   = useState(false);

  async function run(type) {
    try {
      setLoading(true); setActive(type); setResult("");
      let res;
      switch (type) {
        case "hint":       res = await getHint(problem, code);       setResult(res.hint); break;
        case "review":     res = await reviewCode(problem, code);     setResult(res.review); break;
        case "explain":    res = await explainCode(code);             setResult(res.explanation); break;
        case "complexity": res = await analyzeComplexity(code);       setResult(res.analysis); break;
        case "debug":      res = await debugCode(code);               setResult(res.debug); break;
        case "optimize":   res = await optimizeCode(code);            setResult(res.optimization); break;
      }
      toast.success("Done");
    } catch (error) { toast.error(error.response?.data?.message || "AI request failed. Try again."); }
    finally { setLoading(false); }
  }

  function copyResult() {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const textareaClass = "w-full bg-[#050b08] border border-[#16291f] rounded-xl p-4 text-[13px] text-white placeholder-[#819e8d] outline-none focus:border-emerald-500/40 transition-all resize-none";

  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-[28px] font-black text-white tracking-tight flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
            <Sparkles size={15} className="text-white" />
          </div>
          AI Coding Assistant
        </h1>
        <p className="text-[#90ab9c] mt-1.5 text-sm">Paste your problem and code, then pick the help you need</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Inputs */}
        <div className="space-y-4">
          <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-5">
            <label className="block text-[11px] font-bold text-[#90ab9c] uppercase tracking-widest mb-3">Problem Statement</label>
            <textarea value={problem} onChange={e => setProblem(e.target.value)}
              placeholder="Describe the coding problem you're solving…"
              rows={4} className={textareaClass} />
          </div>

          <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-5">
            <label className="block text-[11px] font-bold text-[#90ab9c] uppercase tracking-widest mb-3">Your Code</label>
            <textarea value={code} onChange={e => setCode(e.target.value)}
              placeholder="Paste your code here…"
              rows={7} className={`${textareaClass} font-mono text-[12px]`} />
          </div>

          {/* Action buttons */}
          <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-5">
            <label className="block text-[11px] font-bold text-[#90ab9c] uppercase tracking-widest mb-4">Choose Action</label>
            <div className="grid grid-cols-3 gap-2.5">
              {actions.map(({ key, label, icon: Icon, color, bg }) => (
                <button key={key} onClick={() => run(key)} disabled={loading}
                  className={`flex flex-col items-center gap-2 py-4 rounded-xl border transition-all disabled:opacity-40 ${bg} ${active === key && loading ? "ring-1 ring-current scale-95" : "hover:scale-[1.02]"}`}>
                  <Icon size={20} className={color} />
                  <span className={`text-[11px] font-semibold ${color}`}>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Response */}
        <div className="bg-[#09120e] border border-[#20372c] rounded-2xl overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#16291f]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[13px] font-bold text-white">AI Response</span>
              {active && !loading && (
                <span className="text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded-full capitalize">{active}</span>
              )}
            </div>
            {result && (
              <button onClick={copyResult}
                className="flex items-center gap-1.5 text-[11px] text-[#90ab9c] hover:text-[#b7cdc0] transition-colors">
                {copied ? <><Check size={12} className="text-emerald-400" /><span className="text-emerald-400">Copied</span></> : <><Copy size={12} />Copy</>}
              </button>
            )}
          </div>

          <div className="flex-1 p-5 overflow-y-auto min-h-[400px]">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 rounded-full border-2 border-[#20372c]" />
                  <div className="absolute inset-0 rounded-full border-2 border-t-emerald-500 animate-spin" />
                  <div className="absolute inset-2 rounded-full bg-emerald-500/10" />
                </div>
                <div>
                  <p className="text-[13px] font-medium text-[#b7cdc0]">AI is thinking…</p>
                  <p className="text-[11px] text-[#90ab9c] mt-1">This usually takes a few seconds</p>
                </div>
              </div>
            ) : result ? (
              <pre className="whitespace-pre-wrap text-[13px] text-[#c4c4d4] leading-7 font-sans">{result}</pre>
            ) : (
              <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Sparkles size={22} className="text-emerald-400" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#b7cdc0]">Ready to assist</p>
                  <p className="text-[12px] text-[#90ab9c] mt-1 max-w-[240px]">Paste your code and choose an action above to get started</p>
                </div>
                <div className="flex flex-wrap justify-center gap-2 mt-2">
                  {actions.map(({ key, label, color }) => (
                    <span key={key} className={`text-[10px] font-medium px-2.5 py-1 rounded-full bg-white/4 border border-white/8 ${color}`}>{label}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
