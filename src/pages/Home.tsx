import { useState, useEffect, useRef } from 'react';
import { Job, AlgorithmStep, generateSteps } from '../utils/algorithm';
import { JobCard } from '../components/JobCard';
import { TimeSlot } from '../components/TimeSlot';
import { Controls } from '../components/Controls';
import { InputForm } from '../components/InputForm';
import { Explanation } from '../components/Explanation';
import { LayoutGroup } from 'framer-motion';

export function Home() {
  const [jobsInput, setJobsInput] = useState<Job[]>([
    { id: 'A', profit: 100, deadline: 2 },
    { id: 'B', profit: 19, deadline: 1 },
    { id: 'C', profit: 27, deadline: 2 },
    { id: 'D', profit: 25, deadline: 1 },
    { id: 'E', profit: 15, deadline: 3 },
  ]);

  const [steps, setSteps] = useState<AlgorithmStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const newSteps = generateSteps(jobsInput);
    setSteps(newSteps);
    setCurrentStepIndex(0);
    setIsPlaying(false);
  }, [jobsInput]);

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      setIsPlaying(false);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentStepIndex(0);
    setIsPlaying(false);
  };

  useEffect(() => {
    if (isPlaying) {
      const intervalDelay = 1500 / speed;
      timerRef.current = window.setInterval(() => {
        if (currentStepIndex < steps.length - 1) {
          setCurrentStepIndex(prev => prev + 1);
        } else {
          setIsPlaying(false);
        }
      }, intervalDelay);
    }

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, currentStepIndex, steps.length, speed]);

  if (steps.length === 0) return null;

  const currentStep = steps[currentStepIndex];
  const maxDeadline = Math.max(...jobsInput.map(j => j.deadline));

  const getJobStatus = (jobData: Job): 'idle' | 'checking' | 'placed' | 'rejected' => {
    if (currentStep.type === 'INITIAL' || currentStep.type === 'SORTED') return 'idle';
    if (currentStep.currentJobId === jobData.id) {
       return currentStep.type === 'CHECKING_JOB' ? 'checking' 
            : currentStep.type === 'PLACED' ? 'placed' 
            : 'idle';
    }
    
    // Check if placed in slots
    const isPlaced = currentStep.slots.some(s => s.jobId === jobData.id);
    if (isPlaced) return 'placed';
    
    // For earlier jobs in iteration that are not placed, they must be rejected
    if (currentStep) {
       const jobIndex = currentStep.jobs.findIndex(j => j.id === jobData.id);
       const currentJobIndex = currentStep.jobs.findIndex(j => j.id === currentStep.currentJobId);
       
       if (currentJobIndex === -1 && currentStep.type === 'COMPLETED') {
         return isPlaced ? 'placed' : 'rejected';
       } else if (jobIndex < currentJobIndex) {
         return isPlaced ? 'placed' : 'rejected';
       }
    }
    
    return 'idle';
  };

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          Job Sequencing <span className="text-indigo-600">Visualizer</span>
        </h1>
        <p className="text-slate-500 mt-2 text-lg">
          Interactive greedy algorithm demonstration
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <InputForm onJobsChange={setJobsInput} />
          <Explanation />
        </div>

        {/* Right Column (Visualizer) */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <LayoutGroup>
            {/* Main Stage */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 min-h-[600px] flex flex-col">
              
              {/* Header Info */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-lg border border-slate-200 mb-8">
                <div>
                  <h3 className="font-bold text-slate-800">Status</h3>
                  <p className="text-indigo-600 font-medium h-6">{currentStep.message}</p>
                </div>
                <div className="text-right">
                  <h3 className="font-bold text-slate-800">Current Profit</h3>
                  <p className="text-2xl font-black text-emerald-600">${currentStep.totalProfit}</p>
                </div>
              </div>

              {/* Pool of Available Jobs */}
              <div className="mb-12">
                <h4 className="font-semibold text-slate-600 mb-4 px-2">Job Pool</h4>
                <div className="flex flex-wrap gap-4 min-h-[140px] items-start p-2">
                  {currentStep.jobs.map((job) => {
                    const status = getJobStatus(job);
                    if (status === 'placed') return null; // Don't show in pool if placed
                    
                    return (
                      <JobCard 
                        key={`job-${job.id}`} 
                        job={job} 
                        status={status}
                        layoutId={`job-anim-${job.id}`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Time Slots */}
              <div className="mt-auto">
                <h4 className="font-semibold text-slate-600 mb-4 px-2">Schedule Time Slots (0 to {maxDeadline})</h4>
                <div className="flex flex-wrap gap-6 items-end p-2 bg-slate-100 rounded-xl p-6 border border-slate-200">
                  {currentStep.slots.map((slot, index) => {
                    const isChecking = currentStep.checkingSlotIndex === index;
                    const placedJob = slot.jobId 
                      ? currentStep.jobs.find(j => j.id === slot.jobId) 
                      : null;

                    return (
                      <TimeSlot 
                        key={`slot-${index}`} 
                        index={index} 
                        isChecking={isChecking}
                      >
                        {placedJob && (
                          <JobCard 
                            job={placedJob} 
                            status="placed" 
                            isSmall 
                            layoutId={`job-anim-${placedJob.id}`} 
                          />
                        )}
                      </TimeSlot>
                    );
                  })}
                </div>
              </div>

            </div>
          </LayoutGroup>

          {/* Player Controls */}
          <Controls 
            isPlaying={isPlaying}
            onPlayPause={() => setIsPlaying(!isPlaying)}
            onReset={handleReset}
            onNext={handleNext}
            onPrev={handlePrev}
            canNext={currentStepIndex < steps.length - 1}
            canPrev={currentStepIndex > 0}
            speed={speed}
            onSpeedChange={setSpeed}
          />
        </div>
      </div>
    </div>
  );
}
