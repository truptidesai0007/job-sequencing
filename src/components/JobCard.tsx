
import { motion } from 'framer-motion';
import { Job } from '../utils/algorithm';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface JobCardProps {
  job: Job;
  status: 'idle' | 'checking' | 'placed' | 'rejected';
  layoutId?: string;
  isSmall?: boolean;
}

export function JobCard({ job, status, layoutId, isSmall = false }: JobCardProps) {
  const isPlaced = status === 'placed';
  const isChecking = status === 'checking';
  const isRejected = status === 'rejected';

  return (
    <motion.div
      layoutId={layoutId}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-lg shadow-sm border-2 overflow-hidden transition-colors",
        status === 'idle' ? "bg-white border-slate-200" : "",
        isChecking ? "bg-amber-50 border-amber-400 ring-4 ring-amber-200" : "",
        isPlaced ? "bg-emerald-50 border-emerald-500 shadow-md" : "",
        isRejected ? "bg-red-50 border-red-300 opacity-60" : "",
        isSmall ? "p-2 w-20 h-20" : "p-4 w-32 h-32"
      )}
    >
      <div className={cn(
        "absolute top-0 w-full text-center text-xs font-bold py-1 text-white",
        isPlaced ? "bg-emerald-500" : isRejected ? "bg-red-400" : isChecking ? "bg-amber-500" : "bg-indigo-500"
      )}>
        Job {job.id}
      </div>
      
      <div className="mt-4 flex flex-col items-center gap-1">
        <span className={cn("font-bold text-slate-800", isSmall ? "text-lg" : "text-2xl")}>
          ${job.profit}
        </span>
        <span className={cn("text-slate-500 font-medium", isSmall ? "text-[10px]" : "text-sm")}>
          Deadline: {job.deadline}
        </span>
      </div>
      
      {isRejected && (
        <div className="absolute inset-0 bg-red-500/10 flex items-center justify-center">
          <div className="w-full h-0.5 bg-red-500 rotate-45 transform origin-center absolute"></div>
          <div className="w-full h-0.5 bg-red-500 -rotate-45 transform origin-center absolute"></div>
        </div>
      )}
    </motion.div>
  );
}
