---
title: 'Goal mode, Forge, and task monitoring'
objective: >-
  Define goal-mode outcomes, run Forge deliveries, and monitor long-running
  tasks.
order: 7
minutes: 10
source: lesson 7.docx
---
## Goal mode, Forge, and Task monitoring

Three tools for long, autonomous work. Think of them as: Goal = the destination, Forge = the project plan with independent inspection, Task monitor = your cockpit.

### Part A — Goal mode: "don't stop until this is true"

What it is

You give a measurable end state; Ai Agents plans, executes, checks itself, and repeats until the goal is met or it runs out of rounds. You do not describe steps.

Use it when: the target is checkable but the path isn't knowable in advance — reduce load time below X, migrate a module, reach a coverage number, eliminate a class of defects. Don't use it for: vague wishes ("make the app better") or work that needs design decisions from you mid-way.

Write a reliable goal — four parts

A checkable result (a number, a passing command, a file that exists)

Invariants — what must not change

Required verification — the test/benchmark/manual check

One objective per goal — split broad wishes into separate goals

Example you could adapt

Reduce the invoice screen's load time below 1 second on the sample dataset. Do not change the database schema, invoice calculation, or the public API. Use three consecutive runs of the existing benchmark as acceptance evidence. Report changes, results, and any remaining bottleneck.

Rounds (the budget that isn't a budget)

Settings → Task runtime → Task feed → Goal-driven execution: default 20; options 5, 10, 15, 20, 50, 100, or Unlimited.

Fixed limit: it stops when the goal is met or rounds run out.

Reaching the limit does not mean the goal is complete — review evidence before continuing.

Rounds are not a time/token/cost budget. A 100-round goal can still burn a lot of credits. Treat rounds as "attempts", not "spend".

Unlimited only ends when you pause it. For a beginner, that's a runaway risk — avoid it.

Start and supervise

Add context → Goal, or type /goal → Goal. The composer shows Turn off goal mode when active.

Send the goal (result, not steps).

Watch the Goal indicator — it shows round progress (or an infinity symbol).

Use the Goal panel: Edit goal (clarify constraints without changing the objective), Pause goal, Delete goal. Elapsed time is shown there.

You can also pick Goal execution after reviewing a Plan — only if the plan defines a verifiable outcome.

If it drifts: pause, not argue. A new objective = a new task.

### Part B — Forge: multi-stage delivery with an independent test

What it is

Forge is a lifecycle workflow: it proposes stages, creates subtasks per stage, and — critically — a testing subtask independently checks the implementation subtask's files. Everything stays under one main task, ending in a verification summary you can accept or reject.

Use it for: full-stack features, dependency/system upgrades, refactoring live modules where "it works" isn't enough — you need proof it still works.

Start

New task → select the project workspace (use a Worktree for anything risky).

Type /forge → Forge.

Describe the deliverable and how completion is judged, including behaviour to preserve

"Add a 'Print invoice' option to the invoice screen. Existing invoice creation, tax calculation, and numbering must keep working. Show which checks were run."

Confirm stages (this is your main control)

Forge proposes stages. Before confirming

Are all required stages present — including a test stage?

Does the plan capture existing behaviour before changing it?

Model per stage: reasoning model for architecture/review; cheaper/faster for routine work.

Select the stages, adjust models, confirm.

Follow the work

Watch the completed subtask count in the main task.

Open the implementation subtask → delivered files + self-test results.

Open the testing subtask → which files it checked and which commands it ran independently.

Member questions and permission requests appear in the lead's conversation — answer them there.

Review the summary card (don't skip this)

| Summary item | What you check |
| --- | --- |
| Tasks delivered | Delivered vs total — does each part of your request exist? |
| Checks passed | Passed vs total — distinguish failed from needs environment |
| Outstanding issues | Does anything remaining block acceptance? |

Expand the card (top-right icon) to read the full summary. If a key scenario is missing, request a follow-up test in the main task before accepting. A green "done" message is not acceptance; the summary and diffs are.

Safety: Forge writes code. Keep Ask every time, commit or back up first, and prefer a Worktree. You are the acceptance authority.

### Part C — Task monitor: your cockpit

Open and configure

Click the task monitor button inside a task.

Settings → Task runtime → Task monitor: choose a fixed right panel or a floating panel; fixed mode can show/hide by default.

If a notice above the composer says work is running in the background, click it to open the monitor.

The four sections

| Section | What you read there |
| --- | --- |
| Progress and context | Goals, plans, recaps |
| Execution activity | Subagents, background processes, side chats, Skills, MCP calls |
| Results and sources | Output files, web pages, sources, knowledge used |
| Utilities | Memory updates and other enabled features |

Sections toggle individually and apply to all tasks. Hiding a section does not stop its work — it only hides it. Output files are ordered by last-modified time.

For Forge, follow member progress from the lead conversation; open a subtask to inspect execution or answer its question.

Recaps (resume without re-reading)

Settings → Task runtime → Task monitor → Recap — toggle it on and pick a model. Recaps summarise an older task so you can continue where you left off. Charges follow the model used.

Your 5-minute supervision routine

Progress: is it still on the stated goal, or drifting?

Approvals: anything waiting on me? (They block the task.)

Outputs: did new files appear where expected?

Failures: any red command cards? Open the output, not just the status.

Evidence: for Goal/Forge, is the proof attached — counts, test output, diffs?

Note: a paused animation or an offline device does not prove a task stopped. Check the task's progress and results.

Choosing the right tool

| Situation | Tool |
| --- | --- |
| Approach needs my approval first | Plan |
| Measurable target, unknown route | Goal |
| Multi-stage delivery needing independent testing | Forge |
| Same known job on a schedule | Automation (Lesson 6) |
| Two specialist perspectives needed | Agent Team (Lesson 6) |

Exercise (20 minutes)

Goal, capped: Settings → set Goal rounds to 5. Start a read-only goal

"Produce a plain-English glossary of every screen in this app by reading the UI files. Stop when every screen is covered. Provide a coverage count (screens found / screens documented). Do not modify any file."

Watch the indicator, pause once, edit a constraint, resume, and read the final evidence. Did 5 rounds suffice?

Forge, proposal only: in a project copy, /forge a small change, read the proposed stages and per-stage models, then do not confirm — cancel. You've practiced the control point without risking code.

Monitor: during any task, open the monitor, hide Results and sources, confirm work continues, then re-enable it. Open an old task and read its recap.

Homework: report (a) whether the Goal hit its cap and what evidence it gave, (b) the stages Forge proposed, (c) one thing the monitor showed that the chat reply did not.

Next, Lesson 8 — Workspaces, Worktrees, and remote/cloud tasks: running risky work in an isolated copy and continuing from your phone.
