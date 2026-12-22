import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { Eye, EyeOff, Zap, User, Mail, Lock, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { registerUser } from "../../services/authService";

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [showCpwd, setShowCpwd] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  async function onSubmit(data) {
    try {
      setLoading(true);
      await registerUser({ full_name: data.full_name, email: data.email, password: data.password });
      toast.success("Account created!");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  const field = "w-full bg-[#09120e] border rounded-xl pl-10 pr-4 py-3 text-sm text-[#f1fff7] placeholder-[#819e8d] outline-none focus:bg-[#12121a] transition-all";
  const eb = (e) => e ? "border-red-500/40 focus:border-red-500/60" : "border-[#20372c] focus:border-emerald-500/50";

  return (
    <div>
      <div className="flex items-center gap-2.5 mb-8">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
          <Zap size={14} className="text-white" fill="white" />
        </div>
        <span className="font-bold text-white">CodeAI</span>
      </div>

      <h1 className="text-[26px] font-black text-white tracking-tight">Create your account</h1>
      <p className="text-[#90ab9c] text-[13px] mt-1.5">Start preparing for your next interview</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        {[
          { label: "Full name", name: "full_name", type: "text", Icon: User, placeholder: "Jane Doe", rules: { required: "Name is required" } },
          { label: "Email address", name: "email", type: "email", Icon: Mail, placeholder: "you@example.com", rules: { required: "Email is required" } },
        ].map(({ label, name, type, Icon, placeholder, rules }) => (
          <div key={name}>
            <label className="block text-[12px] font-medium text-[#b7cdc0] mb-2">{label}</label>
            <div className="relative">
              <Icon size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#819e8d]" />
              <input type={type} {...register(name, rules)} placeholder={placeholder} className={`${field} ${eb(errors[name])}`} />
            </div>
            {errors[name] && <p className="text-red-400 text-[11px] mt-1.5">{errors[name].message}</p>}
          </div>
        ))}

        <div>
          <label className="block text-[12px] font-medium text-[#b7cdc0] mb-2">Password</label>
          <div className="relative">
            <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#819e8d]" />
            <input type={showPwd ? "text" : "password"} {...register("password", { required: "Required", minLength: { value: 8, message: "Min 8 chars" } })} placeholder="At least 8 characters" className={`${field} pr-11 ${eb(errors.password)}`} />
            <button type="button" aria-label="Toggle password visibility" onClick={() => setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#819e8d] hover:text-[#b7cdc0] transition-colors">{showPwd ? <EyeOff size={15} /> : <Eye size={15} />}</button>
          </div>
          {errors.password && <p className="text-red-400 text-[11px] mt-1.5">{errors.password.message}</p>}
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#b7cdc0] mb-2">Confirm password</label>
          <div className="relative">
            <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#819e8d]" />
            <input type={showCpwd ? "text" : "password"} {...register("confirmPassword", { required: "Required", validate: (v, values) => v === values.password || "Passwords don't match" })} placeholder="Re-enter password" className={`${field} pr-11 ${eb(errors.confirmPassword)}`} />
            <button type="button" aria-label="Toggle confirmation visibility" onClick={() => setShowCpwd(!showCpwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#819e8d] hover:text-[#b7cdc0] transition-colors">{showCpwd ? <EyeOff size={15} /> : <Eye size={15} />}</button>
          </div>
          {errors.confirmPassword && <p className="text-red-400 text-[11px] mt-1.5">{errors.confirmPassword.message}</p>}
        </div>

        <button type="submit" disabled={loading}
          className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white py-3 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 mt-2">
          {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating…</> : <>Create account <ArrowRight size={15} /></>}
        </button>
      </form>

      <p className="text-center mt-6 text-[13px] text-[#90ab9c]">
        Already have an account?{" "}
        <Link to="/login" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">Sign in →</Link>
      </p>
    </div>
  );
}
