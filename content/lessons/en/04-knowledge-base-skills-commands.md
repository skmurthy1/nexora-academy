---
title: 'Knowledge Base, Skills, and / commands'
objective: >-
  Store business documents in the Knowledge Base, package Skills, and save /
  commands.
order: 4
minutes: 10
source: lesson 4.docx
---
## Knowledge Base, Skills, and / commands

These three solve three different problems. Get the distinction right and the rest is clicking.

| Tool | Answers the question | Example for you |
| --- | --- | --- |
| Knowledge Base | "What are the facts?" | Your release checklist, GST glossary, support replies |
| Skill | "How should this kind of job be done?" | A packaged workflow for Word docs, code review, invoices |
| Command | "What do I ask for every week?" | /weekly-status, /handoff, /release-check |

### Part A — Knowledge Base (your business documents)

Create one

Open More in the Dock → Knowledge base. (Pin it to the Dock if you use it often.)

Select Create knowledge base.

Give it a name that states its scope, e.g. "Nexora Books – Release & Support".

Choose the scope

User — available in all your tasks.

Workspace — only within that project's workspace.

Add knowledge → choose your local files.

Use Search files and open a source to confirm it previews correctly before trusting it.

Supported files: PDF, Word, Excel, PowerPoint, Markdown, TXT, CSV, HTML, and common images. Size limits: 150 MB for PDF/Word/Excel/PowerPoint, 20 MB for images (including SVG), 50 MB for other formats.

Rule: one knowledge base = one product, project, or stable topic. Don't mix GST policy, marketing copy, and server passwords in one pile.

Use it in a task

Name it in the instruction, from a task within its scope

"Use the Nexora Books – Release & Support knowledge base to check whether this change meets our release checklist. List any unmet items."

Then verify with a question whose answer you already know ("What does our checklist say about database backups?"). If it can't find an obvious answer, the material isn't loaded — fix that before relying on it.

Never add production credentials, personal data, or anything you're not authorised to share. The preview must open; an unreadable source is not usable context.

### Part B — Skills (packaged methods)

A Skill is a workflow written by someone else — or by you — that Ai Agents follows instead of you re-explaining the process every time.

Find and install

More → Extensions → Skills tab.

Browse by category, switch Popular / Newest, or Search.

Open View details — check the publisher, purpose, and required permissions. A Partner badge means a partner offering, so read the details.

Select Install. Confirm it appears under Installed.

Use it

Two ways

Let it match: just describe the task; Ai Agents considers installed Skill descriptions. A keyword alone doesn't trigger one.

Choose it yourself: type / in the composer, select the Skill, then add your instructions. (Selecting the Skill alone may not start the work — always add the request.)

Installing a Skill does not grant permissions. File, terminal, and network approvals still apply exactly as in Lesson 3.

Create your own (later, when you have a repeatable process)

Extensions → Skills → Add Skills

Create with Ai Agents — describe the workflow in a new task; it stays on this device.

Upload Skill — one ZIP, .skill, or SKILL.md file at a time; folders can't be uploaded directly.

Verify any new Skill with / in a fresh task and a small, low-risk example.

Also useful: Skill evolution suggestions (Settings) can propose a Skill after a task you solved well. Nothing changes until you accept and confirm the plan.

### Part C — Commands (your saved requests)

This is the fastest win for a non-coder: stop retyping the same paragraph.

Use one

Open a task (for project commands, make sure the task uses that workspace).

Type / plus a word, choose with Up/Down, press Enter or Tab.

Add what's specific this time, then send.

Plugin commands appear under Settings → Extension management → Commands (install and enable the plugin first).

Create one (2 minutes, no coding)

A command is just a Markdown file in the right folder

| Scope | Folder | Use for |
| --- | --- | --- |
| User | C:\\Users\\skmur\\.qoder\\commands\\ | Anything reused across projects |
| Project | <project>\\.qoder\\commands\\ | Rules specific to that project |

Create weekly-status.md there

code.md

\---

description: Write my weekly status update

\---

Write a weekly status update for my GST/ERP app in plain English.

Use these sections: Done, In Progress, Blocked, Next Week.

Use only verified work from this conversation. Do not describe plans as completed.

Keep it under 200 words and end with one decision I need to make.

The filename becomes the command name (/weekly-status); the description shows in the menu; the body is your saved instructions. Subfolders become folder:name (e.g. tools/review.md → /tools:review).

Change it = edit the file. Remove it = move the file out of commands/. Reopen a new task and type / to see the change.

Troubleshooting: check the file ends in .md, the folder is exactly commands, project commands need the matching workspace, and reopen the / list (or a new task) to refresh.

For your business, start with these

Knowledge Base: "Nexora Books – Release & Support" → release checklist, support FAQ, GST terminology sheet.

Skill: install one document/office Skill and use it to turn your weekly update into a Word or PowerPoint file.

Commands: /weekly-status, /release-check, /handoff (the last one summarises completed, validated, and open items).

Exercise (15 minutes)

Create the Knowledge Base above with Workspace scope and 2–3 real documents. Preview each, then ask one question you know the answer to.

Install one Skill from the marketplace. Run it on a tiny, harmless example. Then type / and confirm it appears.

Create /weekly-status in your user commands folder. Run it in a new task against a real conversation.

Break it deliberately: rename the file to weekly-status.txt and confirm it disappears from /. Rename it back.

Homework: report (a) whether Ai Agents found your known answer in the Knowledge Base, (b) which Skill you installed and whether / listed it, (c) the exact text of your /weekly-status command.

Next, Lesson 5 — Connectors (MCP): letting Ai Agents use your real tools (email, calendar, database, accounting) safely.
