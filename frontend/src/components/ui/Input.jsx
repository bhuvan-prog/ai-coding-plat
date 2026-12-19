import { forwardRef } from "react";

const Input = forwardRef(({ label, error, className = "", prefix, ...props }, ref) => {
    return (
        <div className="space-y-1.5">
            {label && (
                <label className="block text-sm font-medium text-[#a1a1aa]">{label}</label>
            )}
            <div className="relative">
                {prefix && (
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#52525b]">{prefix}</span>
                )}
                <input
                    ref={ref}
                    {...props}
                    className={`w-full rounded-xl bg-[#18181f] border ${error ? "border-red-500/50" : "border-[#27272e]"} ${prefix ? "pl-10" : "pl-4"} pr-4 py-3 text-sm text-[#f4f4f5] placeholder-[#52525b] outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all ${className}`}
                />
            </div>
            {error && <p className="text-xs text-red-400">{error}</p>}
        </div>
    );
});

Input.displayName = "Input";
export default Input;
