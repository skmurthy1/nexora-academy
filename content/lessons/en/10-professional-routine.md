---
title: The professional operating routine and your 30-day plan
objective: >-
  Run a professional weekly routine, control cost, and follow a 30-day practice
  plan.
order: 10
minutes: 10
source: lesson 10.docx
---
## The professional operating routine and your 30-day plan

You now know every tool. What separates a professional operator from someone who "uses AI" is not more features — it is three habits: task hygiene, context/cost discipline, and a fixed review rhythm. This lesson turns them into a routine.

### Part A — Task hygiene: make your work findable

At 50 tasks you will not remember titles. Professional operators name, group, and close tasks on purpose.

Naming convention (pick one and never break it)

Project · Verb · Object · Date

Examples

Nexora · Fix · invoice print button · 2026-12-03

Nexora · Review · GST report screen · 2026-12-04

Admin · Draft · supplier email · 2026-12-05

Why: Search in the sidebar matches titles, messages, and replies; Sort by → Name becomes useful; archived work stays readable.

The controls you will actually use

Open a task's More menu

| Action | When |
| --- | --- |
| Rename | Immediately after starting — before you forget the purpose |
| Pin globally | The 1–3 tasks you touch daily |
| Mark as unread | Your personal to-do flag |
| Open in New Window | Comparing two tasks |
| Export history | Audit trail or handing work to someone |
| Copy task ID | Support or bug reports |
| Archive | Done, but may need it later |

One task = one outcome. Related parallel work: More → Start Side task. If you want side tasks to survive quitting, enable Recoverable side tasks under Settings → Experiments first.

Find things again

Customize task view (beside the sidebar heading)

Group by → Workspace — the professional default

Sort by → Recently updated (or Name)

Recent activity → Last 7 days — cut the noise

Restore defaults if a task "disappears"

The inbox you must check daily

More in the Dock → My Attention. This is where questions, approval requests, and results that need you collect. Handle them first; the rest of the work is blocked behind them. Turn on Show application icon badge so you see the count.

Continue, branch, or start fresh

Same objective → continue the task.

New objective → new task.

Alternative approach → create a branch task from that response.

Revise an instruction → Edit and resend (removes later replies and rolls back relevant rounds).

Undo file damage → Undo a round of file changes (restores files from checkpoints). Note: neither reverses shell commands, services, or external writes — check those yourself.

Close cleanly

Archive finished tasks; shift-click for bulk → Archive selected tasks.

Restore from Settings → Archived.

Permanent delete cannot be undone — archive first, delete rarely.

### Part B — Context and cost discipline

Context: check before it degrades

Click the context-usage percentage below the message input.

Read the breakdown: system prompts, system tools, Skills, messages, other. It is an estimate, not a Credits bill.

When the task is long but the objective is unchanged: wait for the response to finish → use the compact action or type /compact.

Compaction is lossy. It summarises earlier detail. So put anything that must stay exact — requirements, acceptance criteria, API contracts — in a file (Knowledge Base, command, or plan), not in chat. After compacting, ask: "Restate the objective, constraints, and next step." Fill any gaps.

Start a new task when the assumptions themselves change. Continuing a confused task compounds the confusion.

Cost: six rules

Model = Auto by default. The selector shows each model's credits multiplier — match the model to the job, not to your mood.

Avoid Unlimited Goal rounds. Set 5–20; rounds are attempts, not a spend cap.

Teams multiply calls (lead + members). Use only when you need two independent reviews.

Automations recur forever. Every schedule gets an expiration date and starts report-only.

Recaps, side tasks, and background work also consume credits.

Weekly: open Credits/Billing, find your most expensive task, and ask whether a cheaper model would have done it.

### Part C — The rhythm

Daily (10 minutes)

My Attention → clear questions and approvals.

Review active tasks grouped by workspace; archive anything finished.

Pre-flight every task: workspace + permissions + 5-part instruction + proof.

End of day: rename in-progress tasks, write the next step inside the task, commit or back up.

Weekly (30 minutes)

Review → Last turn / Branch diffs — confirm what actually shipped.

Automations → Run history — pause noisy or failing schedules.

Settings → Memory — delete stale rules.

Knowledge Base — add this week's checklist, FAQ, or decision.

Connector inventory — account, scope, still needed?

Cost review — most expensive task, cheapest adequate model.

Promote one thing: a repeated request → a /command; a repeated role → an Agent.

Monthly (60 minutes)

Revoke unused connectors and remote devices; rotate any key that was ever exposed.

Settings → Worktrees: delete unused checkouts; Settings → Archived: purge deliberately.

Update Ai Agents, then re-test one critical workflow.

Write one incident rule from anything that went wrong (template below).

### Part D — Your 30-day plan (20 minutes a day)

| Week | Focus | Daily practice | Success test |
| --- | --- | --- | --- |
| 1 | Foundations | One real task using the 5-part instruction, Plan for anything non-trivial, Review tab every time | 10 tasks, zero out-of-scope file changes |
| 2 | Reuse | Build Knowledge Base, 3 commands, set Ai Agents' Response style = Plain language, add Memory rules, install one Skill | A week with no retyped instructions |
| 3 | Connections | One read-only connector; one Agent; one Worktree task | Correct account/scope proven; risky change isolated |
| 4 | Supervised autonomy | One report-only automation with an expiration date; one Forge or Goal task; first full weekly review | Run history verified; no unattended writes |

Graduation checklist — you are operating professionally when you can say yes to all six

I state the boundary before every task

I verify with evidence, not the agent's summary

I have a Knowledge Base, 3 commands, and 1 agent

My automation runs are checked, not assumed

I know my connector and device inventory

I have an incident log with at least one rule learned

### Part E — Templates (copy-paste)

Task card

code.txt

GOAL:

SCOPE:

DON'T TOUCH:

CONSTRAINTS:

PROOF:

Weekly review

code.txt

1\. What shipped (verified)?

2\. What is uncommitted or half-done?

3\. Failed or noisy automations?

4\. Stale memory or knowledge?

5\. Connector/device changes?

6\. Most expensive task, and was it worth it?

7\. One thing to promote or delete?

Incident note

code.txt

What happened:

Blast radius (files, money, customers):

How I detected it:

Fix applied:

Rule added (memory / command / checklist):

### Part F — Six metrics (one sheet, 5 minutes a week)

Rework rate — tasks needing a full redo

Out-of-scope changes — files touched outside the stated scope

Approvals denied — should be above zero (it means you're reading)

Time to verify — minutes from "done" to "accepted"

Reuse assets — commands, agents, KB entries in use

Cost per accepted task — Credits ÷ accepted results

Capstone exercise (20 minutes, all reversible)

Create /weekly-review: save the weekly checklist above as C:\\Users\\skmur\\.qoder\\commands\\weekly-review.md with a description: line, then confirm it appears when you type /.

Hygiene drill: rename 5 tasks with the convention; shift-click and archive 3; set Group by → Workspace and Recent activity → Last 7 days; open My Attention.

Context drill: open your longest task, click the context %, run /compact, then ask it to restate objective, constraints, and next step. Note what it forgot.

Write your calendar: four lines — Week 1–4 focus + the exact start date. Put the daily 20-minute slot in your calendar now.

Homework (answer these three)

Which rhythm slot is now on your calendar — day, time, and length?

What is your exact naming convention, with one real example?

Which single asset will you build in Week 1 — and what will you delete if it goes stale?

Course complete. You've covered the full operator stack: the task loop, control, memory, reuse, connectors, delegation, autonomy, isolation, perception, and routine. The tools will change; the three habits won't.

Next step: there is no Lesson 11. When you've run your 30-day plan for a week or two, come back with one real task and I'll do a graduation review — we'll audit the task, the evidence, and your metrics together. If you'd like, I can also write this routine into a one-page SOP file in your project.
