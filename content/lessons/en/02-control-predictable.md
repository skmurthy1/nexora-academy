---
title: 'Control: making Ai Agents predictable'
objective: >-
  Write five-part instructions, use Plan mode, and review changes like a
  manager.
order: 2
minutes: 10
source: lesson 2.docx
---
## Control: making Ai Agents predictable

Goal of this lesson: stop "it did something weird" and start "it did exactly what I approved."

Four parts: a better instruction, Plan mode, steering while it runs, and reviewing changes.

### Part A — The 5-part instruction (2 minutes to learn)

Ai Agents is literal. A vague request produces a broad, confident, unwanted change. Use this template every time

code.txt

GOAL: What finished result you want.

SCOPE: Which part of the project may be touched.

DON'T TOUCH: What must stay unchanged.

CONSTRAINTS: Rules to follow (style, compatibility, wording, English only).

PROOF: How we verify it worked.

Weak: "Improve the invoice screen."

Professional:

Goal: Add a "Print invoice" button to the invoice screen that opens a print-friendly view. Scope: Only the invoice screen files and the invoice print layout. Don't touch: Login, payments, tax calculation, and the database. Constraints: Reuse existing buttons and colors. Keep the UI in English. Proof: Tell me which files changed and how to test it manually; do not deploy anything.

That last line matters. It tells Ai Agents not to overreach, which is the most common beginner failure.

### Part B — Plan mode (the safety brake)

Use Plan mode for anything bigger than a small edit: new screens, refactors, database changes.

In the composer, click Add context → Plan, or type /plan and pick Plan.

The composer shows Turn off plan mode while it's active. (On macOS you can also press Shift + Tab.)

Paste your 5-part instruction and send.

Ai Agents replies with a plan — often as a reviewable table. It may ask questions first; answer them.

Judge the plan against this checklist

Goals and non-goals stated

Exact files/modules it will touch

Ordered steps

Risks and dependencies

How it will verify the result

If anything is missing, say "Revise the plan: add X" — do not approve yet.

Approve only when you would be comfortable explaining the plan to a customer.

Plan vs Goal (one line each): Plan = you approve the route first. Goal = you give a measurable end state and it iterates until reached. Don't use Goal yet — that's a later lesson.

### Part C — While it's running

It asks a question → answer in the composer. Answers are grouped; you can submit them together.

You want to add something for later → just send it; by default it is queued.

You need to correct direction now → press Ctrl+Enter (Windows) to steer it at the next safe point. Steering is not instant; it does not kill the run.

Wrong track entirely → press stop, then send a corrected instruction.

Adjust the default under Settings → Task runtime → Main composer → Input while running (Queue vs Steer).

Rule: steer for constraints ("limit this to the sign-in screen"), queue for next jobs ("afterwards, write the release notes").

### Part D — Verify like a manager (the Review tab)

Open the task's sidebar → Add tab → Open review. (If you see an Uncommitted count on the task monitor, click it.)

At the top, Choose change source → Last turn. This shows only what this task just changed — the safest view.

Read the diff: green lines are added, red lines are removed. Use Show files or Jump to file to navigate.

Run the Proof step from your instruction — the test, the page, the manual check. The agent's "Done" message is not evidence.

If one file is wrong, Revert file removes its uncommitted changes — this is destructive, so check first.

Stage file marks a file for the next commit. Then Commit or push → confirm the branch → write or auto-generate a message → Commit (local) or Commit and push (shared).

Never push on your first attempts. Commit locally; push once you're confident.

Also know: Git revert (in Review) removes file changes; conversation rollback (Edit and resend on a message) rewinds the task. They are different tools.

Exercise (10 minutes, on your GST app)

New task → select your Nexora Books project folder as the workspace.

Keep Access permissions = Ask every time.

Turn on Plan (/plan).

Send this

Goal: Explain how the invoice module currently works and propose three safe improvements. Scope: Read-only analysis of the invoice-related files. Don't touch: Do not modify, create, or delete any file. Constraints: Plain English, no jargon; list file names you read. Proof: End with a short "what I did NOT change" statement.

Review the plan. Ask for one revision. Then decide whether to approve — for a read-only task you may simply say "No implementation; give me the analysis only."

Open Review → Last turn and confirm zero file changes.

That last check is the lesson: you now verify instead of trusting.

Homework: report (a) what the plan looked like, (b) whether Review showed zero changes, (c) anything you had to rephrase. Then Lesson 3: permissions done properly, plus Memory — teaching Ai Agents your business rules once so you stop repeating them.
