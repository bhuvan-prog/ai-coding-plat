import clsx from "clsx";
const sizes = { sm:"px-3.5 py-1.5 text-xs", md:"px-4.5 py-2.5 text-sm", lg:"px-6 py-3 text-sm" };
const variants = {
  primary:   "bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 active:scale-[0.98]",
  secondary: "bg-[#1d1d26] hover:bg-[#222230] text-[#f1f1f5] border border-[#2e2e40] hover:border-[#3a3a50]",
  ghost:     "hover:bg-white/5 text-[#a1a1b5] hover:text-[#f1f1f5]",
  danger:    "bg-red-500/10 hover:bg-red-500/18 text-red-400 border border-red-500/25",
  success:   "bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/25",
};
export default function Button({ children, className, variant="primary", size="md", ...props }) {
  return (
    <button className={clsx("inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed", sizes[size], variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
