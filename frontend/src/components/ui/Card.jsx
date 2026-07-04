export default function Card({ children, className = "", hover = false }) {
    return (
        <div className={`bg-[#111116] border border-[#27272e] rounded-2xl p-6 shadow-xl ${hover ? "hover:border-indigo-500/50 hover:shadow-indigo-500/5 transition-all duration-300" : ""} ${className}`}>
            {children}
        </div>
    );
}
