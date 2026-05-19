import { LucideIcon } from "lucide-react";

type ValueCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function ValueCard({ icon: Icon, title, description }: ValueCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-[#F5AA32] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="w-12 h-12 rounded-xl bg-[#F5AA32]/10 flex items-center justify-center mb-4 group-hover:bg-[#F5AA32] transition-colors">
        <Icon className="w-6 h-6 text-[#F5AA32] group-hover:text-white transition-colors" />
      </div>
      <h3 className="text-lg font-bold text-[#1a1f3a] mb-2">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}