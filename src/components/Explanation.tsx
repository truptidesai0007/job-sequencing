

export function Explanation() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold text-slate-800 mb-4">How it works</h2>
      
      <div className="space-y-4 text-slate-600 text-sm">
        <p>
          <strong>Job Sequencing with Deadlines</strong> is an algorithmic problem where you are given a set of jobs, each with a deadline and a profit associated with it. Each job takes 1 unit of time to complete.
        </p>
        
        <p>
          The objective is to find the sequence of jobs that maximizes the total profit, such that all scheduled jobs are completed on or before their deadlines.
        </p>
        
        <div>
          <h3 className="font-semibold text-slate-800 mb-2">Greedy Approach:</h3>
          <ol className="list-decimal list-inside space-y-1 ml-1 text-slate-600">
            <li>Sort all jobs in descending order of their profit.</li>
            <li>Iterate through the sorted jobs one by one.</li>
            <li>For each job, find the latest available time slot that is on or before its deadline.</li>
            <li>If an empty slot is found, assign the job to that slot.</li>
            <li>If no slot is available, reject the job.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
