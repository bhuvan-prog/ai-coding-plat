import { useState } from "react";
import toast from "react-hot-toast";
import { MessageSquare, Sparkles, Send } from "lucide-react";

import { generateQuestions, evaluateAnswer } from "../../services/interviewService";

export default function Interview() {
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [level, setLevel] = useState("Medium");
    const [questions, setQuestions] = useState(null); // array or string
    const [selectedQ, setSelectedQ] = useState(0);
    const [answer, setAnswer] = useState("");
    const [evaluation, setEvaluation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [evaluating, setEvaluating] = useState(false);

    async function generate() {
        if (!company.trim() || !role.trim()) {
            toast.error("Enter company and role");
            return;
        }
        try {
            setLoading(true);
            setQuestions(null);
            setEvaluation(null);
            const res = await generateQuestions({ company, role, level });
            setQuestions(res.questions);
            if (res.practice) toast("Practice questions · AI unavailable");
            toast.success("Questions generated");
        } catch {
            toast.error("Generation failed — check your API key");
        } finally {
            setLoading(false);
        }
    }

    async function evaluate() {
        const currentQ = Array.isArray(questions)
            ? (questions[selectedQ]?.question || JSON.stringify(questions[selectedQ]))
            : String(questions);

        if (!answer.trim()) { toast.error("Write an answer first"); return; }
        try {
            setEvaluating(true);
            setEvaluation(null);
            const res = await evaluateAnswer({ question: currentQ, answer });
            setEvaluation(res.evaluation);
            toast.success("Evaluation complete");
        } catch {
            toast.error("Evaluation failed");
        } finally {
            setEvaluating(false);
        }
    }

    // Render questions — handle both array and plain string formats
    const renderQuestions = () => {
        if (!questions) return null;

        if (Array.isArray(questions)) {
            return (
                <div className="space-y-2">
                    {questions.map((q, i) => {
                        const text = q?.question || q?.text || (typeof q === "string" ? q : JSON.stringify(q));
                        const type = q?.type || "technical";
                        return (
                            <div
                                key={i}
                                onClick={() => { setSelectedQ(i); setAnswer(""); setEvaluation(null); }}
                                className={`rounded-xl border p-4 cursor-pointer transition-all ${
                                    selectedQ === i
                                        ? "border-emerald-500/50 bg-emerald-500/8"
                                        : "border-[#20372c] hover:border-[#3f3f4a] hover:bg-[#101e18]"
                                }`}
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-400">
                                        Q{i + 1} · {type}
                                    </span>
                                    {selectedQ === i && <span className="ml-auto text-emerald-400 text-xs">Selected</span>}
                                </div>
                                <p className="text-sm text-[#f4f4f5] leading-relaxed">{text}</p>
                            </div>
                        );
                    })}
                </div>
            );
        }

        // Plain string fallback
        return (
            <pre className="whitespace-pre-wrap text-sm text-[#b7cdc0] leading-relaxed font-sans">{String(questions)}</pre>
        );
    };

    // Render evaluation — handle both object and string
    const renderEvaluation = () => {
        if (!evaluation) return null;

        if (typeof evaluation === "object" && !evaluation.raw) {
            const e = evaluation;
            return (
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className={`text-3xl font-bold ${(e.score >= 7) ? "text-emerald-400" : (e.score >= 4) ? "text-amber-400" : "text-red-400"}`}>
                            {e.score}/10
                        </div>
                        <div>
                            <p className="text-sm font-medium text-[#f4f4f5]">{e.communication && `Communication: ${e.communication}`}</p>
                            <p className="text-xs text-[#90ab9c]">{e.confidence && `Confidence: ${e.confidence}`}</p>
                        </div>
                    </div>
                    {e.overall_feedback && (
                        <p className="text-sm text-[#b7cdc0] leading-relaxed">{e.overall_feedback}</p>
                    )}
                    <div className="grid md:grid-cols-2 gap-4">
                        {e.strengths?.length > 0 && (
                            <div>
                                <p className="text-xs font-semibold text-emerald-400 mb-2 uppercase tracking-wider">Strengths</p>
                                <ul className="space-y-1">
                                    {e.strengths.map((s, i) => (
                                        <li key={i} className="text-sm text-[#b7cdc0] flex gap-2"><span className="text-emerald-400">✓</span>{s}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {e.weaknesses?.length > 0 && (
                            <div>
                                <p className="text-xs font-semibold text-red-400 mb-2 uppercase tracking-wider">Improve</p>
                                <ul className="space-y-1">
                                    {e.weaknesses.map((w, i) => (
                                        <li key={i} className="text-sm text-[#b7cdc0] flex gap-2"><span className="text-red-400">✗</span>{w}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                    {e.ideal_answer && (
                        <div className="bg-[#101e18] rounded-xl border border-[#20372c] p-4">
                            <p className="text-xs font-semibold text-emerald-400 mb-2 uppercase tracking-wider">Ideal Answer</p>
                            <p className="text-sm text-[#b7cdc0] leading-relaxed">{e.ideal_answer}</p>
                        </div>
                    )}
                </div>
            );
        }

        return <pre className="whitespace-pre-wrap text-sm text-[#b7cdc0] leading-relaxed font-sans">{evaluation.raw || JSON.stringify(evaluation, null, 2)}</pre>;
    };

    return (
        <div className="space-y-7">
            <div>
                <h1 className="text-2xl font-bold text-[#f4f4f5] flex items-center gap-2">
                    <MessageSquare size={22} className="text-emerald-400" /> AI Interview
                </h1>
                <p className="text-[#90ab9c] mt-1 text-sm">Simulate a real interview tailored to any company and role</p>
            </div>

            {/* Config */}
            <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-6">
                <div className="grid md:grid-cols-3 gap-4 mb-5">
                    <div>
                        <label className="text-xs font-medium text-[#b7cdc0] block mb-1.5">Company</label>
                        <input
                            value={company} onChange={(e) => setCompany(e.target.value)}
                            placeholder="e.g. Google, Amazon"
                            className="w-full bg-[#101e18] border border-[#20372c] rounded-xl p-3 text-sm text-[#f4f4f5] placeholder-[#819e8d] outline-none focus:border-emerald-500/50 transition-all"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-[#b7cdc0] block mb-1.5">Role</label>
                        <input
                            value={role} onChange={(e) => setRole(e.target.value)}
                            placeholder="e.g. SDE-1, Backend Engineer"
                            className="w-full bg-[#101e18] border border-[#20372c] rounded-xl p-3 text-sm text-[#f4f4f5] placeholder-[#819e8d] outline-none focus:border-emerald-500/50 transition-all"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-[#b7cdc0] block mb-1.5">Difficulty</label>
                        <select
                            value={level} onChange={(e) => setLevel(e.target.value)}
                            className="w-full bg-[#101e18] border border-[#20372c] rounded-xl p-3 text-sm text-[#f4f4f5] outline-none focus:border-emerald-500/50 transition-all"
                        >
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                        </select>
                    </div>
                </div>
                <button
                    onClick={generate} disabled={loading}
                    className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg shadow-emerald-500/20"
                >
                    <Sparkles size={15} /> {loading ? "Generating…" : "Generate questions"}
                </button>
            </div>

            {/* Questions */}
            {questions && (
                <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-6">
                    <h2 className="text-base font-semibold text-[#f4f4f5] mb-4">
                        {company} · {role} Interview Questions
                    </h2>
                    {renderQuestions()}
                </div>
            )}

            {/* Answer + Evaluate */}
            {questions && (
                <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-6 space-y-4">
                    <label className="text-sm font-medium text-[#b7cdc0]">
                        Your answer {Array.isArray(questions) ? `(Question ${selectedQ + 1})` : ""}
                    </label>
                    <textarea
                        value={answer} onChange={(e) => setAnswer(e.target.value)}
                        placeholder="Write your answer here…"
                        className="w-full h-44 bg-[#101e18] border border-[#20372c] rounded-xl p-4 text-sm text-[#f4f4f5] placeholder-[#819e8d] outline-none focus:border-emerald-500/50 transition-all resize-none"
                    />
                    <button
                        onClick={evaluate} disabled={evaluating}
                        className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg shadow-emerald-500/20"
                    >
                        <Send size={15} /> {evaluating ? "Evaluating…" : "Evaluate answer"}
                    </button>
                </div>
            )}

            {/* Evaluation result */}
            {evaluation && (
                <div className="bg-[#09120e] border border-[#20372c] rounded-2xl p-6">
                    <h2 className="text-base font-semibold text-[#f4f4f5] mb-5">Answer feedback</h2>
                    {renderEvaluation()}
                </div>
            )}
        </div>
    );
}
