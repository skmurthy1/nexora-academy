# Curriculum map — AI Software Builder (10 lessons)

Program: `ai-software-builder` · ₹5,000 one-time · 12 months support · 10 lessons × ~10 minutes reading + exercises, delivered over a 5-week weekend batch (offline) or live evening batch (online).
Lesson content: `content/lessons/en/*.md` (imported from the owner's 10 docx files). Slugs below are the portal URLs: `/en/portal/lessons/<slug>`.

---

## At a glance

| Stage | Lessons | Theme | Batch project |
|---|---|---|---|
| 01 · The loop | 1–3 | Do one task end-to-end; learn to control it | A working landing page |
| 02 · Control | 4–6 | Make the setup reusable and connected | A small business website |
| 03 · Leverage | 7–8 | Hand over larger outcomes safely | A full-stack app with a database |
| 04 · Scale | 9–10 | Verify like a user; build a professional routine | Deploy your product live |

The four stages are a marketing grouping (`src/content/curriculum.ts`). The portal lists lessons strictly by `orderIndex` and does not group them by stage.

---

## Lesson-by-lesson

### 1. Your first task in Ai Agents — `01-first-task`
- **Objective (front matter):** Open a task, give one safe instruction, watch the plan, review the diff, and accept the result.
- **Core skill:** The operating loop — describe → plan → approve → review diff → verify → archive.
- **Content:** Skill framing ("giving clear jobs, controlling permissions, checking results"), the 4-stage roadmap, first live task.
- **Deliverable:** First real task completed; landing page skeleton started.

### 2. Control: making Ai Agents predictable — `02-control-predictable`
- **Objective:** Write five-part instructions, use Plan mode, and review changes like a manager.
- **Core skill:** Instruction structure, Plan mode as a safety brake, steering mid-run, diff review.
- **Deliverable:** Same task redone with a five-part instruction; plan approved before any change.

### 3. Permissions done properly, plus Memory — `03-permissions-and-memory`
- **Objective:** Set permissions deliberately and teach Ai Agents your preferences once through Memory.
- **Core skill:** Allow/ask/deny decisions, blocking destructive commands, persistent Memory.
- **Deliverable:** A permission profile the learner can explain; preferences stored in Memory.

### 4. Knowledge Base, Skills, and / commands — `04-knowledge-base-skills-commands`
- **Objective:** Store business documents in the Knowledge Base, package Skills, and save / commands.
- **Core skill:** Distinguishing the three reuse mechanisms; when to use which.
- **Deliverable:** One business document in KB, one reusable Skill, one saved / command.

### 5. Connectors (MCP): real tools without losing control — `05-connectors-mcp`
- **Objective:** Connect real tools with MCP and decide what to allow, refuse, and verify.
- **Core skill:** Connector mental model; allow/refuse decisions; verifying an outside action actually happened.
- **Deliverable:** One safe connector wired up (e.g., files or calendar), with a verification habit.

### 6. Agents, Agent Teams, and Automations — `06-agents-teams-automations`
- **Objective:** Delegate to agents, compare opinions with Agent Teams, and schedule safe automations.
- **Core skill:** Progression task → role → team → schedule; risk at each step.
- **Deliverable:** One recurring check or automation with a bounded scope.

### 7. Goal mode, Forge, and task monitoring — `07-goal-mode-forge`
- **Objective:** Define goal-mode outcomes, run Forge deliveries, and monitor long-running tasks.
- **Core skill:** Outcome definition instead of step lists; supervising autonomous work.
- **Deliverable:** One goal-mode outcome completed and reviewed.

### 8. Workspaces, Worktrees, and remote/cloud tasks — `08-workspaces-worktrees-remote`
- **Objective:** Fence work with workspaces, sandbox with worktrees, and run remote or cloud tasks.
- **Core skill:** Where work runs is a safety decision; isolation before risky changes.
- **Deliverable:** A risky change done in a worktree without touching the main project.

### 9. Browser, Computer Use, and App Snapshots — `09-browser-computer-use`
- **Objective:** Use the built-in browser, your own browser, computer use, and AppShot without risk.
- **Core skill:** Smallest-visibility principle (isolated browser → own browser → desktop); what each exposes.
- **Deliverable:** Product tested in the isolated browser; one signed-in flow tested in the learner's browser.

### 10. The professional operating routine and your 30-day plan — `10-professional-routine`
- **Objective:** Run a professional weekly routine, control cost, and follow a 30-day practice plan.
- **Core skill:** Task hygiene, context/cost discipline, fixed review rhythm.
- **Deliverable:** 30-day plan written; learner can run the routine unaided.

---

## Mapping to the marketing outcomes

| Marketing outcome (site) | Where it is taught |
|---|---|
| Complete a safe AI task and review its changes | Lesson 1 |
| Write instructions that work first time | Lesson 2 |
| Control permissions, memory and reusable skills | Lessons 3–4 |
| Connect real tools through MCP without losing control | Lesson 5 |
| Run agents, automations and goal-driven work | Lessons 6–7 |
| Deploy a website or app to a live server | Stages 1–4 projects; deployment practised on the Nexora VPS during batch sessions |
| Produce a client-ready portfolio project | Batch projects (landing page → business site → full-stack app → live deploy) |
| Protect data and avoid common AI mistakes | Lessons 3, 5, 8, 9 (permissions, connectors, isolation, visibility) |

Honest boundary: the 10 lessons teach *directing, controlling and verifying* AI-built software. Deeper topics (custom backends, payments integration, app-store publishing) are practised in batch projects and 12-month support, not guaranteed by the lesson text.

---

## Portal mechanics the trainer should know

- A lesson is marked **COMPLETED** when the learner presses "Mark complete" on the lesson page; progress is per enrollment and drives the dashboard percentage.
- Completion of **all published lessons** unlocks the certificate. Issuance is idempotent — pressing the button twice returns the same PDF and serial.
- Certificate serial: `NXS-CERT-YYYYMM-XXXXXX`; public verification code: `NX-XXXX-XXXX-XXXX`; PDF includes a QR to `/verify/<code>` and a public counter of verifications.
- Lesson content supports markdown tables (used heavily in these lessons) and code blocks. Editing a lesson in Admin → Lessons changes what future page loads render; translations live per locale and fall back to English with a visible banner.
- Missing a class: portal access continues; the same batch may be repeated once within 12 months (see refund policy for the non-refundable boundary).

---

## Kannada content status

- All UI and marketing copy is translated (`src/messages/kn.ts`).
- Marketing lesson/stage names are translated in `src/content/curriculum.ts`.
- Lesson body translations (`LessonTranslation` rows with `locale = "kn"`) do not exist yet; the portal shows English with a "ಕನ್ನಡ ಭಾಷಾಂತರ ಪ್ರಗತಿಯಲ್ಲಿದೆ" banner. Priority order for translation: Lessons 1–2 first (first weekend), then 3–6, then 7–10. Use `scripts/docx-to-md.mjs` output as the source; translate once, review by a Kannada speaker, then add via Admin → Lessons or reseed.
