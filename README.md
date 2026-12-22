# OS-Viz

[Η μέρα μου](https://oiko06.github.io/OS-Viz/daily.html) · [CPU lab](https://oiko06.github.io/OS-Viz/)

## Η μέρα μου · Student planner

Open **daily.html** for the Greek student dashboard. Enter the minutes remaining on each assignment and its due date. Set your daily budget in the seven-day plan. The planner schedules by earliest deadline first, including the due day, and flags late work. The focus timer needs the page to stay open. Calendar export creates all-day deadlines, not a live subscription.

The grades tab calculates an ECTS-weighted average and the minimum exam mark for a target grade. Shared expenses are split in integer cents. Any remainder goes to the first participants in entry order.

The dashboard uses browser local storage. Export a JSON backup before changing devices or clearing browser data. Backups are plain text and may include private data. Never commit them to this repository.

![Student planner with an example task](daily.png)

## CPU lab

A bilingual CPU scheduling lab. Open **index.html** directly in your browser. The interface starts in Greek. Select English in the header to switch languages. No build step or external packages.

![Default SRTF schedule and comparison table](scheduling.png)

## Follow a preemption

Keep the initial inputs and move the time slider to 2. P1 still needs five units of CPU time. P2 arrives needing four, so Shortest Remaining Time First runs P2. At time 4, P3 arrives needing just one unit and takes the CPU. Switch to non-preemptive Shortest Job First at the same time and P1 is still running.

The tables always describe the completed schedule. The slider shows which job has the CPU and which jobs are waiting at a particular instant. Waiting processes are listed by ID.

| Policy | Mean wait | Mean response | Mean turnaround |
| --- | ---: | ---: | ---: |
| First Come First Served | 4.75 | 4.75 | 8.75 |
| Shortest Job First | 4.00 | 4.00 | 8.00 |
| Shortest Remaining Time First | 3.00 | 0.50 | 7.00 |
| Round Robin, quantum 2 | 5.00 | 1.50 | 9.00 |

## Model

Each process has a single CPU burst and no I/O. Time is discrete. Arrival time breaks ties, followed by input order. In Round Robin, arrivals at the end of a quantum enter the queue before the interrupted job returns. Switching costs zero. Throughput includes idle time from time zero. All four policies are work-conserving, so throughput is identical on each fixed workload under these assumptions.

## Verification

Run `node test.cjs` with Node.js 20+. The checks include exact schedules for the example, idle gaps, boundary arrivals, invalid quantum handling and 640 generated cases for continuity, arrival constraints and total CPU service.

Developed with AI assistance.
