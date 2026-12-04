import fs from "node:fs/promises";
import path from "node:path";
import mammoth from "mammoth";
import TurndownService from "turndown";
import matter from "gray-matter";

const SOURCE_DIR =
  process.env.LESSONS_SOURCE_DIR ??
  "G:/My Drive/TRAINING/MURTHY AI DETAILS/BUILDING AI  ERP SOFTWARES/qoder tutorial by murthy";
const OUT_DIR = path.resolve("content/lessons/en");

const lessons = [
  {
    file: "lesson 1.docx",
    slug: "first-task",
    title: "Your first task in Ai Agents",
    objective: "Open a task, give one safe instruction, watch the plan, review the diff, and accept the result.",
  },
  {
    file: "lesson 2.docx",
    slug: "control-predictable",
    title: "Control: making Ai Agents predictable",
    objective: "Write five-part instructions, use Plan mode, and review changes like a manager.",
  },
  {
    file: "lesson 3.docx",
    slug: "permissions-and-memory",
    title: "Permissions done properly, plus Memory",
    objective: "Set permissions deliberately and teach Ai Agents your preferences once through Memory.",
  },
  {
    file: "lesson 4.docx",
    slug: "knowledge-base-skills-commands",
    title: "Knowledge Base, Skills, and / commands",
    objective: "Store business documents in the Knowledge Base, package Skills, and save / commands.",
  },
  {
    file: "lesson 5.docx",
    slug: "connectors-mcp",
    title: "Connectors (MCP): real tools without losing control",
    objective: "Connect real tools with MCP and decide what to allow, refuse, and verify.",
  },
  {
    file: "lesson 6.docx",
    slug: "agents-teams-automations",
    title: "Agents, Agent Teams, and Automations",
    objective: "Delegate to agents, compare opinions with Agent Teams, and schedule safe automations.",
  },
  {
    file: "lesson 7.docx",
    slug: "goal-mode-forge",
    title: "Goal mode, Forge, and task monitoring",
    objective: "Define goal-mode outcomes, run Forge deliveries, and monitor long-running tasks.",
  },
  {
    file: "lesson 8.docx",
    slug: "workspaces-worktrees-remote",
    title: "Workspaces, Worktrees, and remote/cloud tasks",
    objective: "Fence work with workspaces, sandbox with worktrees, and run remote or cloud tasks.",
  },
  {
    file: "lesson 9.docx",
    slug: "browser-computer-use",
    title: "Browser, Computer Use, and App Snapshots",
    objective: "Use the built-in browser, your own browser, computer use, and AppShot without risk.",
  },
  {
    file: "lesson 10.docx",
    slug: "professional-routine",
    title: "The professional operating routine and your 30-day plan",
    objective: "Run a professional weekly routine, control cost, and follow a 30-day practice plan.",
  },
];

const TABLE_SEP = " \u00a6 ";

function buildTurndown() {
  const td = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
    emDelimiter: "_",
  });
  td.addRule("tableCell", { filter: ["th", "td"], replacement: () => "" });
  td.addRule("tableRow", {
    filter: "tr",
    replacement: (_content, node) => {
      const cells = Array.from(node.children).map((cell) =>
        cell.textContent.trim().replace(/\|/g, "\\|").replace(/\s+/g, " "),
      );
      const row = `| ${cells.join(" | ")} |`;
      const isHeader = Array.from(node.children).some((c) => c.nodeName === "TH");
      return isHeader ? `${row}\n|${cells.map(() => " --- ").join("|")}|\n` : `${row}\n`;
    },
  });
  td.addRule("table", { filter: "table", replacement: (content) => `\n\n${content.trim()}\n\n` });
  return td;
}

function tabParagraphsToSentinel(doc) {
  const flatText = (children) =>
    children
      .map((child) => (child.type === "text" ? child.value : child.type === "tab" ? "\t" : ""))
      .join("");

  const walk = (el) => {
    if (Array.isArray(el)) return el.forEach(walk);
    if (!el || typeof el !== "object") return;
    if (el.type === "paragraph" && Array.isArray(el.children)) {
      const text = el.children
        .flatMap((run) => (Array.isArray(run.children) ? flatText(run.children) : ""))
        .join("");
      if (text.includes("\t")) {
        const joined = text
          .split("\t")
          .map((s) => s.trim())
          .join(TABLE_SEP.trim());
        el.children = [{ type: "run", children: [{ type: "text", value: joined }] }];
      }
    }
    if (el.children) walk(el.children);
  };
  walk(doc);
  return doc;
}

function promoteHeadings(md) {
  return md
    .split("\n")
    .map((line) => {
      const lesson = line.match(/^Lesson \d+ — (.+)$/);
      if (lesson) return `## ${lesson[1]}`;
      const part = line.match(/^Part ([A-Z]) — (.+)$/);
      if (part) return `### Part ${part[1]} — ${part[2]}`;
      return line;
    })
    .join("\n");
}

function sentinelToTables(md) {
  const lines = md.split("\n");
  const out = [];
  let block = [];

  const flush = () => {
    if (block.length === 0) return;
    const rows = block.map((line) =>
      line
        .split(TABLE_SEP.trim())
        .map((cell) => cell.trim().replace(/\|/g, "\\|"))
        .filter(Boolean),
    );
    const width = Math.max(...rows.map((r) => r.length));
    const hasHeader = rows.length > 1 && rows[0].length === width;
    const pad = (r) => [...r, ...Array(width - r.length).fill("")];
    if (hasHeader) {
      out.push(`| ${pad(rows[0]).join(" | ")} |`);
      out.push(`|${pad(rows[0]).map(() => " --- ").join("|")}|`);
      for (const r of rows.slice(1)) out.push(`| ${pad(r).join(" | ")} |`);
    } else {
      for (const r of rows) out.push(`| ${pad(r).join(" | ")} |`);
    }
    out.push("");
    block = [];
  };

  for (const line of lines) {
    const isRow = line.includes(TABLE_SEP.trim()) && line.trim().length > 0;
    const isBlank = line.trim().length === 0;
    if (isRow) {
      block.push(line);
    } else if (isBlank && block.length > 0) {
      continue;
    } else {
      flush();
      out.push(line);
    }
  }
  flush();
  return out.join("\n");
}

function stripDanglingTrailers(md) {
  const isPunctuationOnly = (line) => /^[,.;:]+$/.test(line.trim());
  const isDeadReference = (line) =>
    /^(references?:|official reference[^:]*:?|and|or)$/i.test(line.trim());
  const lines = md.split("\n").filter((line) => !isPunctuationOnly(line));
  while (lines.length) {
    const last = lines.findLastIndex((line) => line.trim() !== "");
    if (last >= 0 && isDeadReference(lines[last])) lines.splice(last, 1);
    else break;
  }
  return lines.join("\n");
}

function countWords(md) {
  return (md.match(/[A-Za-z0-9\u0C80-\u0CFF]+/g) ?? []).length;
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const td = buildTurndown();

  for (const [index, lesson] of lessons.entries()) {
    const src = path.join(SOURCE_DIR, lesson.file);
    const { value: html, messages } = await mammoth.convertToHtml(
      { path: src },
      {
        convertImage: mammoth.images.imgElement(() => Promise.resolve({ src: "attachment:image" })),
        transformDocument: tabParagraphsToSentinel,
      },
    );

    let md = td.turndown(html);
    md = md
      .replace(/!\[[^\]]*\]\(attachment:image\)/g, "_(figure in the source document)_")
      .replace(/\n{4,}/g, "\n\n\n")
      .trim();
    md = promoteHeadings(md);
    md = sentinelToTables(md);
    md = stripDanglingTrailers(md)
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    const order = index + 1;
    const minutes = Math.max(10, Math.round(countWords(md) / 180));
    const filename = `${String(order).padStart(2, "0")}-${lesson.slug}.md`;
    const body = matter.stringify(`${md}\n`, {
      title: lesson.title,
      objective: lesson.objective,
      order,
      minutes,
      source: lesson.file,
    });

    await fs.writeFile(path.join(OUT_DIR, filename), body, "utf8");
    const warnings = messages.filter((m) => m.type === "warning").length;
    console.log(`wrote ${filename} (${minutes} min, ${md.length} chars, ${warnings} warnings)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
