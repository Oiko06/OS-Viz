# OS-Viz

[Η μέρα μου](https://oiko06.github.io/OS-Viz/daily.html) · [CPU lab](https://oiko06.github.io/OS-Viz/)

## Η μέρα μου · Student planner

[Car costs](https://oiko06.github.io/OS-Viz/daily.html#car) · [Weekly timetable](https://oiko06.github.io/OS-Viz/daily.html#classes)

Compare trip scenarios using one-way distance, tolls, fuel and parking. Passenger shares exclude the optional wear estimate. Fuel economy uses all refills after the first full tank through the last full tank. Enter your own maintenance dates and odometer thresholds. The dashboard flags approaching deadlines locally.

Choose **Εξαγωγή σε ημερολόγιο (.ics)** in the vehicle section to download **maintenance.ics**. Import it into your calendar for one all-day event per dated entry, including past dates. A mileage limit appears in the event description. Mileage-only entries stay in the app. The button is disabled if no entry has a date. The file is a snapshot with no alarms or automatic updates. Check for duplicate events before reimporting.

Course meetings can repeat weekly or every other week from the first class through the inclusive end date. Overlapping classes are flagged and counted only once in teaching time. Export the displayed week as an ICS file in local time. No university or vehicle data is fetched automatically.

[Open the budget tab](https://oiko06.github.io/OS-Viz/daily.html#money) to enter the full monthly allowance, a savings target and individual expenses. The remaining balance reserves the entire month's subscriptions and is divided by the remaining calendar days including today, rounded down to cents. Record only your own share of a shared expense. Do not enter a subscription again as an expense.

Monthly and yearly renewals use the original billing day, capped at the last day of shorter months. The optional end date is inclusive. Editing a subscription changes its historical projections too. To retain previous prices, end the old period and add a new one. These are local projections, with no background alerts or bank connection.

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
