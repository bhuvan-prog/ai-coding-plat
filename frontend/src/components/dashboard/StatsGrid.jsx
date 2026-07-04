import { Code2, CheckCircle, Trophy, FileText } from "lucide-react";
import StatCard from "./StatCard";
export default function StatsGrid() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Problems Solved"  value="120" trend="+12%" color="indigo"  icon={<Code2        size={18} />} />
      <StatCard title="Submissions"      value="54"  trend="+8%"  color="emerald" icon={<CheckCircle  size={18} />} />
      <StatCard title="Contests Joined"  value="12"              color="amber"   icon={<Trophy       size={18} />} />
      <StatCard title="Resume ATS Score" value="91"  trend="+5%"  color="violet"  icon={<FileText     size={18} />} />
    </div>
  );
}
