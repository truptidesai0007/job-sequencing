export interface Job {
  id: string;
  profit: number;
  deadline: number;
  originalIndex?: number;
}

export type SlotState = {
  jobId: string | null;
};

export type AlgorithmStepType = 
  | 'INITIAL' 
  | 'SORTED' 
  | 'CHECKING_JOB' 
  | 'PLACED' 
  | 'REJECTED' 
  | 'COMPLETED';

export interface AlgorithmStep {
  type: AlgorithmStepType;
  jobs: Job[];
  slots: SlotState[];
  currentJobId: string | null;
  checkingSlotIndex: number | null;
  message: string;
  totalProfit: number;
}

export function generateSteps(initialJobs: Job[]): AlgorithmStep[] {
  const steps: AlgorithmStep[] = [];
  
  // Clone to avoid mutating original
  const jobs = initialJobs.map((j, idx) => ({ ...j, originalIndex: idx }));
  
  if (jobs.length === 0) return steps;

  const maxDeadline = Math.max(...jobs.map(j => j.deadline));
  const slots: SlotState[] = Array(maxDeadline).fill(null).map(() => ({ jobId: null }));
  let totalProfit = 0;

  // Step 1: Initial State
  steps.push({
    type: 'INITIAL',
    jobs: [...jobs],
    slots: JSON.parse(JSON.stringify(slots)),
    currentJobId: null,
    checkingSlotIndex: null,
    message: 'Initial unsorted jobs.',
    totalProfit: 0,
  });

  // Step 2: Sort
  const sortedJobs = [...jobs].sort((a, b) => b.profit - a.profit);
  steps.push({
    type: 'SORTED',
    jobs: [...sortedJobs],
    slots: JSON.parse(JSON.stringify(slots)),
    currentJobId: null,
    checkingSlotIndex: null,
    message: 'Jobs sorted in descending order of profit.',
    totalProfit: 0,
  });

  // Step 3..N: Iterate and Place
  for (let i = 0; i < sortedJobs.length; i++) {
    const job = sortedJobs[i];
    
    steps.push({
      type: 'CHECKING_JOB',
      jobs: [...sortedJobs],
      slots: JSON.parse(JSON.stringify(slots)),
      currentJobId: job.id,
      checkingSlotIndex: null,
      message: `Analyzing Job ${job.id} (Profit: $${job.profit}, Deadline: ${job.deadline}).`,
      totalProfit,
    });

    let placed = false;
    // Iterate from deadline - 1 down to 0
    // Time slots are 1-based conceptually (deadline 1 means slot 0)
    for (let j = Math.min(maxDeadline, job.deadline) - 1; j >= 0; j--) {
      // Show checking slot
      steps.push({
        type: 'CHECKING_JOB',
        jobs: [...sortedJobs],
        slots: JSON.parse(JSON.stringify(slots)),
        currentJobId: job.id,
        checkingSlotIndex: j,
        message: `Checking time slot [${j} - ${j + 1}] for Job ${job.id}.`,
        totalProfit,
      });

      if (slots[j].jobId === null) {
        slots[j].jobId = job.id;
        totalProfit += job.profit;
        placed = true;
        
        steps.push({
          type: 'PLACED',
          jobs: [...sortedJobs],
          slots: JSON.parse(JSON.stringify(slots)),
          currentJobId: job.id,
          checkingSlotIndex: j,
          message: `Job ${job.id} placed in slot [${j} - ${j + 1}].`,
          totalProfit,
        });
        break; // Stop looking for slots for this job
      }
    }

    if (!placed) {
      steps.push({
        type: 'REJECTED',
        jobs: [...sortedJobs],
        slots: JSON.parse(JSON.stringify(slots)),
        currentJobId: job.id,
        checkingSlotIndex: null,
        message: `All required slots filled. Job ${job.id} is rejected.`,
        totalProfit,
      });
    }
  }

  // Final Step
  steps.push({
    type: 'COMPLETED',
    jobs: [...sortedJobs],
    slots: JSON.parse(JSON.stringify(slots)),
    currentJobId: null,
    checkingSlotIndex: null,
    message: `Sequencing completed! Maximum Profit: $${totalProfit}.`,
    totalProfit,
  });

  return steps;
}
