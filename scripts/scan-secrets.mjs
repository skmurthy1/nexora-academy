import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, extname } from "node:path";

const ROOT = process.cwd();
const ALLOWLIST_FILE = "secrets-allowlist.json";
const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  ".next",
  "dist",
  "build",
  "coverage",
  "test-results",
  "playwright-report",
  ".pgdata",
  "backups",
]);
const SKIP_EXT = new Set([
  ".png", ".jpg", ".jpeg", ".gif", ".ico", ".webp", ".woff", ".woff2",
  ".ttf", ".pdf", ".zip", ".docx", ".xlsx", ".mp4",
]);
const MAX_BYTES = 1_000_000;

const PATTERNS = [
  { kind: "GitHub token (classic)", re: /ghp_[A-Za-z0-9]{36}/ },
  { kind: "GitHub token (fine-grained)", re: /github_pat_[A-Za-z0-9]{22}_[A-Za-z0-9]{59}/ },
  { kind: "npm token", re: /npm_[A-Za-z0-9]{36}/ },
  { kind: "AWS access key", re: /AKIA[A-Z0-9]{16}/ },
  { kind: "OpenAI-style key", re: /sk-[A-Za-z0-9]{34,}/ },
  { kind: "Slack token", re: /xoxb-[A-Za-z0-9-]{20,}/ },
  { kind: "Google API key", re: /AIza[A-Za-z0-9_-]{35}/ },
  { kind: "OpenSSH private key header", re: /-----BEGIN OPENSSH [A-Z ]+-----/ },
];

let allowlisted = [];
try {
  const parsed = JSON.parse(readFileSync(join(ROOT, "secrets-allowlist.json"), "utf8"));
  if (!Array.isArray(parsed.paths)) throw new Error("expected a paths array");
  allowlisted = parsed.paths.map((p) => String(p).replace(/\\/g, "/"));
} catch (error) {
  console.error(`scan-secrets: cannot read ${ALLOWLIST_FILE} (${error.message})`);
  process.exit(2);
}

function isAllowed(rel) {
  return allowlisted.some((prefix) => rel === prefix || rel.startsWith(prefix.replace(/\/$/, "") + "/"));
}

const hits = [];
let scanned = 0;

function scanFile(full) {
  const rel = relative(ROOT, full).replace(/\\/g, "/");
  if (isAllowed(rel)) return;
  let info;
  try {
    info = statSync(full);
  } catch {
    return;
  }
  if (!info.isFile() || info.size > MAX_BYTES) return;
  let text;
  try {
    text = readFileSync(full, "utf8");
  } catch {
    return;
  }
  scanned += 1;
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    for (const { kind, re } of PATTERNS) {
      if (re.test(lines[i])) hits.push({ rel, line: i + 1, kind });
    }
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    let info;
    try {
      info = statSync(full);
    } catch {
      continue;
    }
    if (info.isDirectory()) walk(full);
    else if (!SKIP_EXT.has(extname(name).toLowerCase())) scanFile(full);
  }
}

walk(ROOT);

for (const hit of hits) console.log(`${hit.rel}:${hit.line}  ${hit.kind}`);

if (hits.length) {
  console.error(`scan-secrets: ${hits.length} potential credential(s) in ${scanned} scanned files`);
  process.exit(1);
}
console.log(`scan-secrets: clean (${scanned} files scanned, ${allowlisted.length} allowlist entries)`);
