
import { cn } from '../components/JobCard';

interface TimeSlotProps {
  index: number;
  isChecking: boolean;
  children?: React.ReactNode;
}

export function TimeSlot({ index, isChecking, children }: TimeSlotProps) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-xs font-semibold text-slate-500 mb-2">
        {index} - {index + 1}
      </div>
      <div 
        className={cn(
          "w-24 h-24 rounded-xl border-2 border-dashed flex items-center justify-center transition-all bg-slate-50",
          !children && !isChecking ? "border-slate-300" : "",
          isChecking ? "border-amber-400 bg-amber-50 ring-4 ring-amber-200" : "",
          children ? "border-emerald-500 bg-emerald-50 border-solid" : ""
        )}
      >
        {children || (
          <span className="text-slate-300 text-sm font-medium">Empty</span>
        )}
      </div>
    </div>
  );
}
