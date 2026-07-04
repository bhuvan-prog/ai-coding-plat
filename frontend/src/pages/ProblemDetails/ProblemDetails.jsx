import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Editor from "@monaco-editor/react";
import toast from "react-hot-toast";
import { Play, Send, Terminal, CheckCircle2, XCircle, ChevronLeft, Clock, Tag } from "lucide-react";
import { getProblem } from "../../services/problemService";
import { executeCode } from "../../services/executionService";
import { submitCode } from "../../services/submissionService";
import useAuth from "../../hooks/useAuth";
import Loader from "../../components/ui/Loader";
import Badge from "../../components/ui/Badge";

const diffMap = { Easy: "easy", Medium: "medium", Hard: "hard" };

const STARTERS = {
  python:     "# Write your solution here\ndef solution():\n    pass\n",
  cpp:        "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    return 0;\n}\n",
  java:       "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}\n",
  javascript: "// Write your solution here\nfunction solution() {\n\n}\n",
};

export default function ProblemDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState(STARTERS.python);
  const [stdin, setStdin] = useState("");
  const [output, setOutput] = useState(null);
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [testResults, setTestResults] = useState(null);
  const [activeTab, setActiveTab] = useState("description"); // description | testcases

  useEffect(() => {
    getProblem(id).then(data => {
      setProblem(data);
      setCode(data.starter_code || STARTERS.python);
      if (data.test_cases?.length > 0) setStdin(data.test_cases[0].input ?? "");
    }).catch(() => toast.error("Failed to load problem")).finally(() => setLoading(false));
  }, [id]);

  function handleLanguageChange(lang) {
    setLanguage(lang);
    setCode(STARTERS[lang] || "");
    setOutput(null);
    setTestResults(null);
  }

  async function runCode() {
    if (!code.trim()) { toast.error("Write some code first"); return; }
    try {
      setRunning(true); setOutput(null);
      const result = await executeCode({ language, code, stdin });
      setOutput(result);
      result.exit_code === 0 ? toast.success("Ran successfully") : toast.error("Runtime error");
    } catch { toast.error("Execution failed — is the backend running?"); }
    finally { setRunning(false); }
  }

  async function submitSolution() {
    if (!code.trim()) { toast.error("Write some code first"); return; }
    try {
      setSubmitting(true); setTestResults(null);
      const testCases = problem?.test_cases ?? [];
      let allPassed = true;
      const results = [];
      if (testCases.length === 0) {
        const result = await executeCode({ language, code, stdin });
        allPassed = result.exit_code === 0;
        results.push({ passed: allPassed, input: stdin, expected: "(no expected output)", got: result.stdout || result.stderr });
      } else {
        for (const tc of testCases) {
          const result = await executeCode({ language, code, stdin: tc.input ?? "" });
          const got = (result.stdout ?? "").trim();
          const expected = String(tc.expected_output ?? tc.output ?? "").trim();
          const passed = result.exit_code === 0 && got === expected;
          if (!passed) allPassed = false;
          results.push({ passed, input: tc.input, expected, got });
        }
      }
      setTestResults(results);
      const verdict = allPassed ? "Accepted" : "Wrong Answer";
      await submitCode({ user_id: user.id, problem_id: Number(id), language, source_code: code, verdict, output: results.map(r => r.got).join("\n") });
      allPassed ? toast.success("✅ All test cases passed — Accepted!") : toast.error("❌ Some test cases failed");
    } catch { toast.error("Submission failed"); }
    finally { setSubmitting(false); }
  }

  if (loading) return <Loader text="Loading problem…" />;

  return (
    <div className="max-w-7xl space-y-4">
      {/* Back + title */}
      <div>
        <Link to="/problems" className="inline-flex items-center gap-1.5 text-[12px] text-[#62627a] hover:text-[#a1a1b5] transition-colors mb-3">
          <ChevronLeft size={14} /> Back to Problems
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-[22px] font-black text-white tracking-tight">{problem.title}</h1>
          <Badge variant={diffMap[problem.difficulty] ?? "default"}>{problem.difficulty}</Badge>
          {problem.tags && <span className="text-[11px] text-[#62627a] border border-[#222230] px-2.5 py-0.5 rounded-full flex items-center gap-1"><Tag size={10}/>{problem.tags}</span>}
        </div>
      </div>

      <div className="grid lg:grid-cols-[420px_1fr] gap-4">
        {/* Left: description + test cases */}
        <div className="bg-[#0f0f14] border border-[#222230] rounded-2xl overflow-hidden flex flex-col">
          {/* Tabs */}
          <div className="flex border-b border-[#1d1d26]">
            {[["description","Description"], ["testcases","Test Cases"]].map(([k, label]) => (
              <button key={k} onClick={() => setActiveTab(k)}
                className={`flex-1 py-3 text-[12px] font-semibold transition-all ${activeTab === k ? "text-indigo-400 border-b-2 border-indigo-500 bg-indigo-500/5" : "text-[#62627a] hover:text-[#a1a1b5]"}`}>
                {label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {activeTab === "description" ? (
              <p className="whitespace-pre-wrap text-[13px] text-[#a1a1b5] leading-7">{problem.description}</p>
            ) : (
              <div className="space-y-3">
                {(problem.test_cases ?? []).slice(0, 3).map((tc, i) => (
                  <div key={i} className="bg-[#0a0a0f] border border-[#222230] rounded-xl p-4">
                    <p className="text-[10px] font-bold text-[#62627a] uppercase tracking-widest mb-3">Example {i + 1}</p>
                    <div className="space-y-2 font-mono text-[12px]">
                      <div><span className="text-[#62627a]">Input: </span><span className="text-white">{tc.input}</span></div>
                      <div><span className="text-[#62627a]">Output: </span><span className="text-emerald-400">{tc.expected_output ?? tc.output}</span></div>
                    </div>
                  </div>
                ))}
                {(!problem.test_cases || problem.test_cases.length === 0) && (
                  <p className="text-[#62627a] text-sm text-center py-8">No test cases defined</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: editor */}
        <div className="bg-[#0f0f14] border border-[#222230] rounded-2xl overflow-hidden flex flex-col">
          {/* Editor toolbar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#1d1d26] bg-[#0a0a0f]">
            <select value={language} onChange={e => handleLanguageChange(e.target.value)}
              className="bg-[#16161d] border border-[#222230] text-[12px] px-3 py-1.5 rounded-lg text-white outline-none focus:border-indigo-500/50">
              <option value="python">Python</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
              <option value="javascript">JavaScript</option>
            </select>
            <div className="flex gap-2">
              <button onClick={runCode} disabled={running || submitting}
                className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white px-4 py-1.5 rounded-lg text-[12px] font-semibold transition-all shadow-md shadow-emerald-500/20">
                <Play size={13} /> {running ? "Running…" : "Run"}
              </button>
              <button onClick={submitSolution} disabled={running || submitting}
                className="inline-flex items-center gap-1.5 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white px-4 py-1.5 rounded-lg text-[12px] font-semibold transition-all shadow-md shadow-indigo-500/20">
                <Send size={13} /> {submitting ? "Submitting…" : "Submit"}
              </button>
            </div>
          </div>

          {/* Monaco */}
          <div className="border-b border-[#1d1d26]">
            <Editor height="380px" theme="vs-dark" language={language}
              value={code} onChange={v => setCode(v || "")}
              options={{ fontSize: 13, padding: { top: 14 }, minimap: { enabled: false }, scrollBeyondLastLine: false, wordWrap: "on", tabSize: 4, fontFamily: "JetBrains Mono, Fira Code, monospace" }} />
          </div>

          {/* Stdin */}
          <div className="px-4 py-3 border-b border-[#1d1d26]">
            <p className="text-[10px] font-semibold text-[#3a3a50] uppercase tracking-widest mb-2">Custom Input</p>
            <textarea value={stdin} onChange={e => setStdin(e.target.value)}
              placeholder="Enter custom input (stdin)…"
              className="w-full h-16 bg-[#0a0a0f] rounded-lg border border-[#1d1d26] p-2.5 text-[12px] text-white font-mono placeholder-[#3a3a50] outline-none focus:border-indigo-500/30 resize-none transition-all" />
          </div>

          {/* Output */}
          <div className="flex-1 px-4 py-3 overflow-y-auto">
            <div className="flex items-center gap-2 mb-3">
              <Terminal size={13} className="text-[#3a3a50]" />
              <p className="text-[11px] font-semibold text-[#62627a] uppercase tracking-widest">Output</p>
              {output && (
                <span className={`ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full ${output.exit_code === 0 ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"}`}>
                  exit {output.exit_code}
                </span>
              )}
            </div>
            {running ? (
              <div className="flex items-center gap-2 text-[#62627a] text-[12px]">
                <div className="w-3.5 h-3.5 border-2 border-[#222230] border-t-emerald-500 rounded-full animate-spin" />
                Executing…
              </div>
            ) : output ? (
              <div className="space-y-2">
                {output.stdout && <pre className="text-[12px] text-white font-mono whitespace-pre-wrap">{output.stdout}</pre>}
                {output.stderr && <pre className="text-[12px] text-red-400 font-mono whitespace-pre-wrap border-t border-[#1d1d26] pt-2">{output.stderr}</pre>}
                {!output.stdout && !output.stderr && <p className="text-[12px] text-[#3a3a50]">(no output)</p>}
              </div>
            ) : (
              <p className="text-[12px] text-[#3a3a50]">Run your code to see output here.</p>
            )}

            {/* Test results */}
            {testResults && (
              <div className="mt-4 space-y-2.5">
                <div className="flex items-center gap-2 py-2 border-t border-[#1d1d26]">
                  {testResults.every(r => r.passed)
                    ? <><CheckCircle2 size={14} className="text-emerald-400" /><span className="text-[12px] font-bold text-emerald-400">All test cases passed</span></>
                    : <><XCircle size={14} className="text-red-400" /><span className="text-[12px] font-bold text-red-400">{testResults.filter(r=>!r.passed).length} test case(s) failed</span></>
                  }
                </div>
                {testResults.map((r, i) => (
                  <div key={i} className={`rounded-xl border p-3.5 text-[11px] font-mono ${r.passed ? "border-emerald-500/20 bg-emerald-500/5" : "border-red-500/20 bg-red-500/5"}`}>
                    <div className={`flex items-center gap-1.5 font-bold mb-2 ${r.passed ? "text-emerald-400" : "text-red-400"}`}>
                      {r.passed ? <CheckCircle2 size={12}/> : <XCircle size={12}/>} Test {i+1} — {r.passed ? "Passed" : "Failed"}
                    </div>
                    <div className="space-y-1 text-[#a1a1b5]">
                      <div><span className="text-[#62627a]">Input: </span>{r.input}</div>
                      <div><span className="text-[#62627a]">Expected: </span><span className="text-emerald-400">{r.expected}</span></div>
                      <div><span className="text-[#62627a]">Got: </span><span className={r.passed ? "text-emerald-400" : "text-red-400"}>{r.got || "(empty)"}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
