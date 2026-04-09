# Job Sequencing with Deadlines Simulator

An interactive, animated visualizer for the greedy Job Sequencing with Deadlines algorithm.

## Features
- **Visual Step-by-Step Animation:** See exactly how the greedy algorithm sorts and places jobs.
- **Custom Inputs:** Write your own test cases or use built-in examples.
- **Playback Controls:** Play, pause, adjust speed, and step through the algorithm.
- **Modern UI:** Built with React, Framer Motion, and Tailwind CSS.

## Getting Started Locally

1. Ensure you have [Node.js](https://nodejs.org/) installed.
2. Open a terminal in this directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Deployment to GitHub Pages

To easily deploy this visualization to GitHub Pages:

1. Update the `base` property in `vite.config.ts` to match your repository name (e.g., `base: '/my-repo-name/'`).
2. Run the build command:
   ```bash
   npm run build
   ```
3. Use the `gh-pages` package to deploy the `dist` folder:
   ```bash
   npx gh-pages -d dist
   ```

## About the Algorithm
The greedy algorithm sorts the jobs in descending order of their profit. For each job, it checks the latest available time slot on or before its deadline. If a slot is open, the job is scheduled; otherwise, it is skipped. This approach maximizes the total profit.
