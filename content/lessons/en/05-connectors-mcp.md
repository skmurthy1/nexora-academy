---
title: 'Connectors (MCP): real tools without losing control'
objective: 'Connect real tools with MCP and decide what to allow, refuse, and verify.'
order: 5
minutes: 10
source: lesson 5.docx
---
## Connectors (MCP): using real tools without losing control

This is the lesson where a mistake sends a real email or changes a real invoice. So we go slowly.

What a connector actually is

A connector (MCP server) is a plug that gives Ai Agents tools inside an external service — calendar, email, a database, accounting, project management.

Two kinds

| Kind | What it means | Trust level |
| --- | --- | --- |
| Marketplace connector | Someone packaged and published the integration | Review publisher and requested access, then test |
| Custom MCP server | You point Ai Agents at a server, often a local program | You are installing software — review it like software |

The critical mental model — four separate locks:

Connector installed = the door exists

Authorization = you gave it a key

Access permission mode = how far it may walk once inside

Approval prompt = you watching each step

Opening one lock does not open the others. Most accidents come from confusing "installed" with "safe to let it write."

Install one (marketplace, the preferred route)

More → Extensions → Connectors tab.

Browse by category, Popular/Newest, or search ("reads project documents").

View details — read the service, publisher, capabilities, and requested access. A Partner badge means a partner offering; read anyway.

Install, then complete the service's own sign-in/authorization.

Start with a read-only request, not a write.

Never paste an API key, password, or connection string into a task message, Knowledge Base, or Memory. Use the connector's authentication flow or its environment-variable mechanism. If a secret ever appears in output or a screenshot, rotate it at the source.

The seven safety rules

Read before write. First task: "List my 3 next calendar events" or "Show 5 recent emails matching X." Confirm it returned the right account and scope — right inbox, right company, right database. Wrong account is the #1 silent failure.

Use a least-privilege account. A dedicated account with read-only role. Not the owner mailbox, not the admin DB user, not the accountant's login. For a database, a read replica or restricted user.

Writes get a human preview. "Draft the reply, do not send." "Prepare the invoice as a draft, do not post it." Money, tax, and customer communication are always draft-first.

Keep Ask every time for any task touching a real system. Never combine Full access with connectors to production systems. That combination is the one unforgivable setup.

Review every approval prompt — service, account, action, target. If the destination domain or account is unfamiliar, deny.

Revoke when finished. Disconnect in Ai Agents and revoke access in the provider's own settings. Uninstalling does not always revoke the token.

Custom MCP = code you run. Review the command, URL, arguments, and environment-variable names before adding. Unknown publisher → don't add. Placing a random server in your settings is like installing an unknown .exe.

Custom MCP, if you ever need it

Extensions → Connectors → Add Connector → Add custom MCP. Two ways: a form (name, transport, fields) or JSON (paste the full config). It is saved under mcpServers in C:\\Users\\skmur\\.qoder\\settings.json (international edition; the file is settings.json, not setting.json).

Transport is either a local command or a remote url — exactly one.

Timeout is in milliseconds, allowed 1000–2147483647, empty = default policy. 60000 = 60 seconds. A timeout means Ai Agents stopped waiting — it does not prove a write was cancelled or rolled back. Verify the actual result before retrying any write.

Click Add MCP only after you understand every field.

You do not need this path for normal use. The marketplace is safer because someone else maintains the auth flow.

Use it in a task

Describe system + action + scope

"Using the calendar connector, list my meetings for next week. Read-only. Use only my work account."

Or type / and pick the connector explicitly. Approvals follow your permission mode; some connectors also show in-chat forms — read the fields, then submit, decline, or cancel. Never approve a form you didn't read.

The state ladder (when "it's not working")

Installed → Enabled → Authorized → Tools loaded → Permitted → Available

Check in that order

Is it Installed?

Did you finish authorization (OAuth or key)?

Do its tools appear (try / for connector suggestions)?

Is the account correct and the network reachable?

Did the tool list load? Only then retry.

If a write fails, do not broaden permissions. Confirm target, account, and service-side permission first.

Rollout plan for your business

| Step | Connector | First task | Never |
| --- | --- | --- | --- |
| 1 | Calendar | "List next week's meetings, read-only" | Write/modify events at first |
| 2 | Email (read-only scope) | "Summarise 10 unread support emails, no PII" | Auto-send anything |
| 3 | Database (read replica) | "Describe the invoice tables" | Use production admin credentials |
| 4 | Accounting | "Draft a payment reminder" | Post entries or move money automatically |

Add a fifth column to your notes for every connector: owner, account, access level, revoke path, review date. Five minutes now prevents a mystery integration in six months.

Cloud sync is optional: Settings → Cloud → Connectors → Sync from local. Only sync connectors you'd trust in a cloud task.

Exercise (15 minutes, no writes)

Open Extensions → Connectors. List what is installed and whether each is authorized. If nothing is installed, note that — a clean inventory is a valid result.

Install one connector whose requested access is read-only (calendar is ideal). Complete authorization.

Run the read test. Then verify the account and data scope it returned — deliberately check it's not a personal account.

Open Access permissions and confirm it's Ask every time for connector tasks.

If the connector offers a harmless write, prepare it as a draft only and read the approval prompt fully. If it doesn't, write the sentence you would use: "Draft, do not send."

Write your inventory line: name, publisher, account, access, read/write, revoke path, date.

Red flags — stop immediately if: a connector asks for full mailbox/admin rights "for convenience", someone tells you to put a token in the task, you're tempted to enable Full access to end pop-ups, or an approval prompt shows an account or domain you don't recognise.

Homework: report (a) what was already installed, (b) the connector you added and the exact account/scope it returned, (c) your inventory line.

Next, Lesson 6 — Agents, Agent Teams, and Automations: delegating whole jobs and running them on a schedule, with the guardrails you've now built.
