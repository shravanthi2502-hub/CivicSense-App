import { useI18n } from "@/i18n/I18nContext";

interface PipelineProps {
  current: 0 | 1 | 2;
}

export function Pipeline({ current }: PipelineProps) {
  const { t } = useI18n();
  const steps = [t.pipelineReport, t.pipelineClassify, t.pipelineTrack];

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 flex items-center justify-center text-xs font-semibold border transition-colors duration-300 ${
                i < current
                  ? "bg-[#4C7A6A] text-white border-[#4C7A6A]"
                  : i === current
                  ? "bg-[#C98A2B] text-white border-[#C98A2B]"
                  : "bg-transparent text-[#1F2A44]/40 border-[#1F2A44]/20"
              }`}
            >
              {i < current ? "✓" : i + 1}
            </span>
            <span
              className={`text-sm font-medium transition-colors duration-300 ${
                i <= current ? "text-[#1F2A44]" : "text-[#1F2A44]/40"
              }`}
            >
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`w-8 sm:w-12 h-px transition-colors duration-300 ${
                i < current ? "bg-[#4C7A6A]" : "bg-[#1F2A44]/20"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
