---
title: 'Permissions done properly, plus Memory'
objective: >-
  Set permissions deliberately and teach Ai Agents your preferences once through
  Memory.
order: 3
minutes: 10
source: lesson 3.docx
---
## Permissions done properly, plus Memory

Two halves. First: stop dangerous clicks. Second: stop repeating yourself.

### Part A — Permissions, properly

The three modes (and what they really allow)

Open Access permissions at the bottom of the composer. You can change it during a task too; it does not change the workspace.

| Ask every time (default) | Auto approve | Full access |  |
| Files inside the workspace | Runs automatically | Runs automatically | Runs automatically |
| Files outside the workspace | Asks | Asks if risky | Runs automatically |
| Terminal commands | Read-only may run; others ask | Asks if risky | Runs automatically |
| Internet access | Asks | Asks if risky | Runs automatically |

Notice the trap: even in "Ask every time", edits inside the chosen folder happen without asking. The workspace is your real safety boundary — not the mode.

Your standing policy (memorise this)

| Situation | Mode |
| --- | --- |
| New folder, important project, handling real customer data | Ask every time |
| Trusted project you've used for weeks, routine work | Auto approve |
| Isolated copy/worktree, no secrets, you're watching | Full access (rare, short tasks) |
| Unfamiliar repo, production system, anything with secrets | Never Full access |

Do not switch to Full access just to stop pop-ups. Pop-ups are the product working correctly.

How to read an approval prompt

Every prompt shows: the exact command, the file path, the destination (for network), and the reason. Three questions before you click

Is this the folder I chose?

Do I understand what this command does?

Would I be surprised if this ran on my machine?

If any answer is no → deny, then ask "Why do you need this?" Denying is always safe; Ai Agents will propose another route.

Useful boundaries

Doing something risky or parallel? Create the task in a Worktree instead of your live folder. A task cannot switch Local ↔ Worktree after it starts.

Static Check / Lightweight Scan / Deep Scan (Settings → Code security) are security scanning, not permissions. Turning them on does not grant or remove access.

Enterprise policies can disable Full access/Auto approve; a greyed-out mode is policy, not a bug.

### Part B — Memory: teaching Ai Agents once

What Memory is for

Stable things that stay true across tasks

How you want answers (plain English, no jargon, always give a test plan)

Long-lived project background and conventions

Tools, validation methods, reference locations you always use

Not for: passwords, API keys, OTPs, prices, model names, or this task's temporary details.

Where it lives

Settings → Memory (open Settings with Ctrl+,).

Global memory — applies to every project: your preferences and habits.

Project memory — per repository: rules, experience, project context.

Each type can be switched on/off independently. The page shows how many memory files exist and when they last changed, lets you open the directory to inspect contents, and lets you clear that type.

Important distinctions

Turning a type off stops future reads/updates — it does not delete anything.

Clearing deletes.

Cloud sync is off by default. To use it: Settings → Memory → Memory sharing → Enable cloud sync. On a shared computer, review local memories before enabling — another account's memories can sync into yours. "Clear cloud memories" is separate from local files.

How to make it actually learn

State the rule explicitly, in a normal task: "Remember: always answer me in plain English, no jargon, and finish with a short test plan. Save this as a global preference."

Verify it: open Settings → Memory and check the file count/last-updated time; open the directory to read the entry.

If it didn't stick, repeat once in a fresh task. Memory is a convenience, not a guarantee.

For rules that must never be missed (tax rules, "never touch payments"), don't rely on Memory — put them in a Knowledge Base entry or a saved Command. That's Lesson 4.

What to store where (examples)

Global (your voice):

"Answer in plain English, no jargon. Explain terms the first time."

"End every change with: what changed, how to test it, what you did NOT touch."

"Never deploy or push without my explicit approval."

Project (Nexora Books):

"This is a GST/ERP app for Indian small businesses; UI text stays in English."

"Never modify tax calculation, invoice numbering, or payment code without approval."

"Before any release: back up the database, run the existing test suite, and give me a manual test checklist."

Never store: customer data, credentials, "today the price is X", or anything you'd be embarrassed to see synced.

Housekeeping (5 minutes a month)

Open Settings → Memory, check the last-updated dates, and delete anything stale ("we're using supabase" after you migrated). Stale memory is worse than no memory because Ai Agents trusts it.

Exercise (10 minutes)

Keep Ask every time for one week. During your next task, read three approval prompts fully before clicking. Deny one deliberately and ask "why did you need that?"

Open Settings → Memory. Note whether Global and Project are on, and when they last updated.

Add these, one at a time, then verify each in Settings → Memory

Global: your answer-style rule (plain English + test plan).

Global: "never deploy or push without approval."

Project: the "never touch tax/payments without approval" rule.

Start a new task with no workspace and ask: "Summarise my working preferences you have stored." Then compare with what's actually in Settings → Memory. If it's missing, you've learned the real lesson: verify, don't assume.

Decide one thing you will never put in Memory (e.g. a database password) and say it out loud. That's your line.

Homework: report (a) which approval prompt surprised you, (b) whether all three memory entries appeared, (c) one rule that belongs in Knowledge Base instead of Memory.

Next, Lesson 4 — Knowledge Base, Skills, and / commands: turning your business rules and recurring jobs into reusable buttons.
