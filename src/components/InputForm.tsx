import { useState } from 'react';
import { Job } from '../utils/algorithm';

interface InputFormProps {
  onJobsChange: (jobs: Job[]) => void;
}

export function InputForm({ onJobsChange }: InputFormProps) {
  const [jobsInput, setJobsInput] = useState<string>(
    "A,100,2\nB,19,1\nC,27,2\nD,25,1\nE,15,3"
  );

  const handleApply = () => {
    const lines = jobsInput.trim().split('\n');
    const parsedJobs: Job[] = lines.map((line: string, i: number) =>  {
      const parts = line.split(',');
      return {
        id: parts[0]?.trim() || `J${i+1}`,
        profit: parseInt(parts[1]) || 0,
        deadline: parseInt(parts[2]) || 1,
      };
    }).filter((j: any) => j.profit > 0 && j.deadline > 0);
    
    onJobsChange(parsedJobs);
  };

  const loadExample = (type: number) => {
    if (type === 1) {
      setJobsInput("A,100,2\nB,19,1\nC,27,2\nD,25,1\nE,15,3");
    } else {
      setJobsInput("J1,20,4\nJ2,15,2\nJ3,10,4\nJ4,5,3\nJ5,1,1");
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 w-full max-w-sm">
      <h3 className="font-bold text-lg text-slate-800 mb-4">Input Jobs</h3>
      
      <p className="text-sm text-slate-500 mb-2">
        Format: ID, Profit, Deadline (one per line)
      </p>
      
      <textarea
        className="w-full h-32 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm font-mono"
        value={jobsInput}
        onChange={(e) => setJobsInput(e.target.value)}
      />
      
      <div className="flex gap-2 mt-3">
        <button 
          onClick={() => loadExample(1)}
          className="text-xs px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded text-slate-600 transition-colors"
        >
          Example 1
        </button>
        <button 
          onClick={() => loadExample(2)}
          className="text-xs px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded text-slate-600 transition-colors"
        >
          Example 2
        </button>
      </div>

      <button
        onClick={handleApply}
        className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition-colors"
      >
        Update Jobs
      </button>
    </div>
  );
}
