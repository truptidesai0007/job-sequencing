
import { Play, Pause, Square, SkipBack, SkipForward } from 'lucide-react';

interface ControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onNext: () => void;
  onPrev: () => void;
  canNext: boolean;
  canPrev: boolean;
  speed: number;
  onSpeedChange: (speed: number) => void;
}

export function Controls({ 
  isPlaying, 
  onPlayPause, 
  onReset, 
  onNext, 
  onPrev, 
  canNext, 
  canPrev,
  speed,
  onSpeedChange
}: ControlsProps) {
  return (
    <div className="flex flex-col items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-2">
        <button
          onClick={onPrev}
          disabled={!canPrev}
          className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Previous Step"
        >
          <SkipBack size={20} />
        </button>
        
        <button
          onClick={onPlayPause}
          className={`p-3 rounded-full text-white shadow-md transition-all ${
            isPlaying ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
        
        <button
          onClick={onNext}
          disabled={!canNext}
          className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Next Step"
        >
          <SkipForward size={20} />
        </button>

        <div className="w-px h-8 bg-slate-300 mx-2"></div>

        <button
          onClick={onReset}
          className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
          title="Reset"
        >
          <Square size={20} />
        </button>
      </div>
      
      <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
        <span>Speed:</span>
        <input 
          type="range" 
          min="0.5" 
          max="3" 
          step="0.5" 
          value={speed} 
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          className="w-24 accent-indigo-600"
        />
        <span className="w-8">{speed}x</span>
      </div>
    </div>
  );
}
