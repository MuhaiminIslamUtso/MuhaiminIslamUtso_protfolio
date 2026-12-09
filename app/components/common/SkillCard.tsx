interface SkillCardProps {
  name: string;
  description?: string;
  icon?: string;
}

export default function SkillCard({ name, description, icon }: SkillCardProps) {
  return (
    <div className="group flex items-start gap-3 p-4 bg-[#142A38] border border-[#AAB7A6]/20 rounded-lg transition-all duration-200 hover:border-[#F0EED9]/45 hover:bg-[#193445]">
      {/* Icon badge */}
      <div
        className="flex-shrink-0 w-10 h-10 rounded-md bg-[#102330] border border-[#AAB7A6]/25 flex items-center justify-center"
        aria-hidden="true"
      >
        <span className="font-mono text-[#F0EED9] text-xs font-bold leading-none">
          {icon ?? name.slice(0, 2).toUpperCase()}
        </span>
      </div>

      {/* Text */}
      <div>
        <p className="text-sm font-semibold text-[#F0EED9] group-hover:text-[#F0EED9] transition-colors">
          {name}
        </p>
        {description && (
          <p className="text-xs text-[#AAB7A6] mt-0.5 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
