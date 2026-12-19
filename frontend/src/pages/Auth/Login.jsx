import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, Zap, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { loginUser } from "../../services/authService";
import useAuth from "../../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  async function onSubmit(data) {
    try {
      setLoading(true);
      const res = await loginUser(data);
      login(res.user, res.access_token);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  const field = "w-full bg-[#09120e] border rounded-xl pl-10 pr-4 py-3 text-sm text-[#f1fff7] placeholder-[#819e8d] outline-none focus:bg-[#12121a] transition-all";

  return (
    <div>
      <div className="flex items-center gap-2.5 mb-8">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
          <Zap size={14} className="text-white" fill="white" />
        </div>
        <span className="font-bold text-white">CodeAI</span>
      </div>

      <h1 className="text-[26px] font-black text-white tracking-tight">Welcome back</h1>
      <p className="text-[#90ab9c] text-[13px] mt-1.5">Sign in to continue your journey</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <div>
          <label className="block text-[12px] font-medium text-[#b7cdc0] mb-2">Email address</label>
          <div className="relative">
            <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#819e8d]" />
            <input {...register("email", { required: "Email is required" })} placeholder="you@example.com"
              className={`${field} ${errors.email ? "border-red-500/40 focus:border-red-500/60" : "border-[#20372c] focus:border-emerald-500/50"}`} />
          </div>
          {errors.email && <p className="text-red-400 text-[11px] mt-1.5">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#b7cdc0] mb-2">Password</label>
          <div className="relative">
            <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#819e8d]" />
            <input type={showPwd ? "text" : "password"} {...register("password", { required: "Password is required" })} placeholder="Enter your password"
              className={`${field} pr-11 ${errors.password ? "border-red-500/40 focus:border-red-500/60" : "border-[#20372c] focus:border-emerald-500/50"}`} />
            <button type="button" aria-label="Toggle password visibility" onClick={() => setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#819e8d] hover:text-[#b7cdc0] transition-colors">
              {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {errors.password && <p className="text-red-400 text-[11px] mt-1.5">{errors.password.message}</p>}
        </div>

        <button type="submit" disabled={loading}
          className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white py-3 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/35 flex items-center justify-center gap-2 mt-2">
          {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in…</> : <>Sign in <ArrowRight size={15} /></>}
        </button>
      </form>

      <p className="text-center mt-6 text-[13px] text-[#90ab9c]">
        No account?{" "}
        <Link to="/register" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">Create one free →</Link>
      </p>
    </div>
  );
}
