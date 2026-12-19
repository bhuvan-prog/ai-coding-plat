export default function Loader({ text = "Loading…" }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[55vh] gap-4">
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full border-2 border-[#20372c]" />
        <div className="absolute inset-0 rounded-full border-2 border-t-emerald-500 animate-spin" />
        <div className="absolute inset-2 rounded-full bg-emerald-500/10" />
      </div>
      <p className="text-sm text-[#90ab9c]">{text}</p>
    </div>
  );
}
