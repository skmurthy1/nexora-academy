---
title: 'Agents, Agent Teams, and Automations'
objective: >-
  Delegate to agents, compare opinions with Agent Teams, and schedule safe
  automations.
order: 6
minutes: 10
source: lesson 6.docx
---
## Agents, Agent Teams, and Automations

The progression is: one good task → a reusable role → several roles → a schedule that runs itself. Each step adds leverage and risk, so each step needs the guardrails from Lessons 3–5.

| Tool | Plain meaning | Risk |
| --- | --- | --- |
| Agent | A permanent employee with a fixed job description | Runs with its own permissions by default |
| Agent Team | Several specialists plus a coordinator | Cost, latency, coordination mistakes |
| Automation | An alarm clock that starts a task | Unattended execution — no one approves |

### Part A — Agents: hire a role, not a task

An Agent stores: instructions, default model, permissions, selected Skills/MCP/Plugins, and per-tool permissions. Use one when you've typed the same role instructions three times.

Set the built-in agent's voice first (2 minutes, high value)

Settings → Agent → edit the built-in Ai Agents agent → Response style

Detail level: Concise / Standard / Detailed

Expression: Adaptive / Plain language / Professional and direct

Choose Plain language and Standard, then Save agent. It applies to new chats only. This is the single best setting for a non-coder.

Create your own agent

Settings → Agent → Create Agent.

Choose Local (your device) or Cloud. You cannot change location after creation.

Name and description — the name cannot be changed later, so be deliberate.

Default model and permissions (start with Ask every time).

Instruction content — write the job description: responsibilities, scope, expected output, what it must never do.

Select the Skills, MCP servers, Plugins it needs. Unselected plugins are not loaded.

Tool permissions → Edit: allowed tools run without approval, denied tools are blocked, the rest follow your defaults. Be stingy with "allowed".

Save Agent.

Alternative: describe it in a task ("Create a release reviewer that analyzes only and never edits files"), then Continue configuration → review → Save Agent. A draft in chat is not saved.

Use it

New task → click the Ai Agents name at the top → Custom Agents → pick your agent. The executor name changes; then send.

Mid-conversation: "Give the proposal above to my compliance reviewer agent. Analyze only, do not modify files. Bring back findings and open questions." Ai Agents creates a delegated task; wait for the returned result before treating it as done.

Good first agents for you:

Plain-English Explainer — translates technical output, no edits.

Release Reviewer — checks a change against your checklist, read-only.

Support Reply Drafter — drafts replies, never sends.

### Part B — Agent Teams: only when you need two opinions

A team = one lead + 1–4 members + collaboration instructions. The lead clarifies, assigns, and consolidates.

Create: Settings → Agent Team → Create Agent Team → blank or template. Templates include a software development team (project manager, researcher, full-stack engineer, test engineer, code reviewer). Agents must already exist (create them in Part A first). Save Agent Team; saving may also enable collaboration for the members — read that notice.

Use: New task → executor picker → Agent Teams → your team.

Delegate from chat with explicit boundaries

"Give the change above to my review team. Lead assigns compatibility and test coverage. Analyze only; do not modify files. Return the team's final summary."

Critical habit: the lead's initial assignment message is not the result. Wait for the final consolidated summary and read its evidence and open questions. Member permission requests appear in the lead's conversation — review before approving.

Rule: if one agent can do it, don't use a team. Teams add cost, time, and a new failure mode: agents agreeing with each other instead of checking the facts.

### Part C — Automations: it runs while you sleep (carefully)

The readiness test — all five must be true

It can finish without asking you questions

Inputs are clear and available

Completion is observable (a file, a report, a passing check)

A stable working folder (local) or cloud environment exists

No sensitive confirmation is needed each run

If any is false: run it manually first.

Create one

Automations from Home → New automation (or Create with Ai Agents, or Templates).

Name, execution (local or cloud), schedule, time, time zone. Optionally Set expiration date — do this for every automation.

Agent prompt: outcome, scope, constraints, and the completion check. Write it as a handoff a stranger could execute.

Task output: Independent task (fresh task each run) or Merged task (accumulates).

Execution authorization (local only): this is the dangerous switch — it lets the scheduled agent call tools without the usual confirmations. Limit the folder and operations to the minimum.

Create.

Local limits: Ai Agents must be running, the device awake (Keep device awake helps), and the folder reachable. Cloud can't use your local environment; it can take up to 20 attachments / 100 MiB. Cloud automations also consume credits on every run — a schedule is a recurring bill, not a one-off.

Verify — always

Automations → Run history → group by day/week/month, filter by automation or status, Refresh, open a run and read the output and validation. A saved automation proves nothing. A created schedule is not a successful run.

Maintain

Stop current run ≠ Pause schedule. Stopping does not stop tomorrow.

Pause prevents future runs; Delete removes the definition after confirmation.

Failed runs keep the schedule enabled; if it was disabled for repeated failures, re-enable manually.

Before rerunning, check for duplicate external actions (two emails sent, two invoices created).

Safe first automations (report-only)

Monday 08:00: "Read last week's tasks in this workspace and write a one-page status report. Read-only; do not modify files."

Daily 19:00: "Check the support inbox for messages older than 24 hours and list them. Draft nothing, send nothing."

Friday 17:00: "Summarise this week's commits in plain English for a non-technical owner."

No writes, no connectors with write scope, no production database.

The ladder (don't skip rungs)

Task → Agent → Team → Automation. Automate only work you've completed manually at least three times with a stable result. Never let an unattended job write to production, send customer email, or move money.

Exercise (20 minutes)

Set the built-in Ai Agents agent's Response style to Plain language.

Create a local agent "Release Reviewer": instructions = check against a checklist, analyze only, no file edits; permissions Ask every time; no allowed tools. Run it on a small real change. Confirm it changed nothing.

Create an automation "Monday Status": local, weekly, expiration in 3 months, prompt = read-only status report, Execution authorization limited to the report folder. Let it run or trigger it, then open Run history and inspect the output.

For Teams: don't create one yet. Instead write one sentence: "I will create a team when \_\_\_\_\_\_ needs two independent reviews." If you can't fill the blank, you don't need a team.

Homework: report (a) the exact instructions you gave Release Reviewer, (b) whether it made any file change, (c) the automation's schedule and what Run history showed.

Next, Lesson 7 — Goal mode, Forge, and Task monitoring: long-running autonomous work, and how to supervise it without hovering.
