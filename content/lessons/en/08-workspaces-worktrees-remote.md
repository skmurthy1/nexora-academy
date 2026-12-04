---
title: 'Workspaces, Worktrees, and remote/cloud tasks'
objective: >-
  Fence work with workspaces, sandbox with worktrees, and run remote or cloud
  tasks.
order: 8
minutes: 10
source: lesson 8.docx
---
## Workspaces, Worktrees, and remote/cloud tasks

Core idea: where a task runs is a safety decision, not a preference. Files, commands, and results live on the execution device — and the workspace is the fence around what it may touch.

### Part A — Local workspace: the fence

A workspace is the folder (or folders) a task may read and write. One primary folder is used for opening the project.

Open one: sidebar → New workspace, or select an existing one. A workspace can hold multiple project folders.

When you add folders, Ai Agents lists each path for confirmation. Read every path. Confirm only folders whose contents you trust.

Fence rules:

Choose the narrowest folder that contains the work — the project folder, not C:\\, not your whole Desktop, not your user home directory.

Don't add a second folder unless the task genuinely spans two projects.

A task with no workspace saves outputs to its allocated directory; permissions still apply.

The workspace limits the agent's scope. It does not limit approvals — those are separate (Lesson 3).

### Part B — Worktree: a sandbox copy of your project

A Worktree is a separate Git checkout on its own branch. Your live folder stays untouched while the agent works. If the result is bad, you delete the worktree; your real project never noticed.

Requirements: a supported local Git repository with at least one commit.

Start a Worktree task

Open the execution mode control at the bottom of the task composer.

Select Worktree, then choose the starting branch.

Optionally enter Worktree name — up to 32 ASCII letters, digits, hyphens, or underscores (e.g. print-invoice). Blank = auto-generated; a taken name gets a random suffix.

If offered, review uncommitted changes before including them.

Send. Reads, edits, and verification all happen in the separate checkout.

What to know

New worktrees carry required project configuration; supported local changes are preferably kept unstaged. Don't assume every untracked file or the entire directory was copied.

Ignored files are not in the Git backup — never rely on a worktree backup for local secrets or generated data.

Review the diff before bringing changes back. Keep your live folder clean before a handoff so uncommitted work isn't overwritten.

Each worktree uses disk. Clean up under Settings → Worktrees (automated retention and backup options live there).

A running task cannot switch Local ↔ Worktree. New boundary = new task.

Isolation is not permission control — still set Access permissions deliberately.

If the controls are missing: Settings → Conversation display → Configure → set Worktree entry and Branch entry to Auto / Always show / Hide.

Use it for: Forge runs, dependency upgrades, refactors, or any change you'd hate to clean up by hand.

### Part C — Another computer (remote device)

Terms: the controlling device is where you sit; the remote device runs the task. Both must run the same product, and the remote device must stay online and awake with Ai Agents running.

Connect (same account)

On the remote device: Settings → Remote devices → Allow connections to this device → turn on Allow control.

On the controlling device: Settings → Remote devices → Connect to other devices → pick the target → connect.

⚠️ With Allow control on, same-account devices connect without another prompt, and new devices can access all workspaces and sync all conversations by default. If that's too broad, fix it immediately

Restrict access (do this before trusting)

On the remote device: Settings → Remote devices → Allow connections to this device → authorized devices list → edit permissions

All workspaces (includes future ones, browsing local folders, creating workspaces) or Selected workspaces (only checked items).

Conversation sync scope: all conversations in scope, or only ones started by that controlling device.

Save. If a project is missing on the controlling side, check this scope — don't keep re-pairing.

Honest limitation: these settings control exposure, not filesystem security. Remote tasks run as the remote device's local user and may still reach other files. Use Access permissions for action-level control.

Different accounts in the same organisation? Use LAN pairing: remote device shows an address and a one-time 8-digit code; controlling device chooses LAN pairing and enters both.

Run and collect

On the controlling device, pick the remote device in the sidebar → authorized workspace → New task.

Check the execution device and workspace shown before sending. That single check prevents most remote mistakes.

View synced status, steps, and change counts. Files stay on the remote device.

To get a file: download it from the workspace, or ask a local agent to retrieve one specific file from an authorized path (confirm each request; no overwriting).

If it stops: is the remote device asleep/off? Is Ai Agents still running? Quitting Ai Agents stops its tasks. Reconnect and check the original task before resending — work may already have finished.

Revoke: edit or remove the controlling device in the authorized list; revoking disconnects it immediately. Turn off Allow control to block new same-account connections.

### Part D — Phone or browser

This is remote control of your desktop, not a separate cloud run.

Desktop: Settings → mobile section → turn on the switch allowing the app to control this device. Optionally keep this device awake (it stops when the app exits).

Phone/web: sign in with the same product and account (Ai Agents and Ai Agents CN are separate worlds).

Open a synced task → check workspace/device/progress → add instructions, answer approvals, or start a task where supported.

Mobile uses the desktop's workspaces, tools, and permissions.

Turn it off when you're done; use it only on networks and devices you control.

QBot device access is managed separately — don't confuse the two.

### Part E — WSL and Cloud (brief)

WSL (Windows): if the project lives in Linux, sidebar → New workspace → Connect to WSL → pick distribution → pick the Linux path → wait for initialisation. Files and commands stay in WSL; you can continue from mobile once ready. A discovered distribution is not a started one — connect before expecting a task to run.

Cloud tasks: sidebar device area → Cloud Ai Agents. Runs in the cloud with the Skills, connectors, and attachments available to that session. Good when your machine is off or underpowered. Resource availability depends on account, cloud environment, and permissions.

Choosing the location

| Situation | Choose |
| --- | --- |
| Small, safe change in a trusted folder | Local |
| Risky, large, or parallel work | Worktree |
| Project lives on another PC | Remote device |
| You're away, task already exists | Phone/web remote control |
| Project is in Linux on Windows | WSL workspace |
| No suitable local machine | Cloud |

Exercise (15 minutes)

Fence audit: list your current workspaces and their exact paths. If any is a drive root, Desktop, or home folder, replace it with the project folder.

Worktree drill (on a copy or a disposable Git repo): composer → Worktree → name lesson8-test → run a tiny task → inspect the diff → Settings → Worktrees → remove it. Confirm your live folder is unchanged.

Remote safety: open Settings → Remote devices and look at the authorized devices list. If it's empty, keep it that way for now. If not, verify each device's workspace scope and conversation sync.

Optional phone test: enable mobile control, open one task on your phone, then turn the switch off. Note that you had to keep the desktop awake.

Homework: report (a) the workspace paths you corrected, (b) whether the worktree left the live folder clean, (c) what the authorized-devices list contained.

Next, Lesson 9 — Browser, Computer Use, and App Snapshots: letting Ai Agents see and test your web app, and letting it look at other apps on your screen — with the right limits.
