export type LessonInfo = { no: string; title: Record<"en" | "kn", string>; summary: Record<"en" | "kn", string> };
export type StageInfo = {
  no: string;
  name: Record<"en" | "kn", string>;
  lessons: LessonInfo[];
  project: Record<"en" | "kn", string>;
};

export const curriculum: StageInfo[] = [
  {
    no: "01",
    name: { en: "The loop", kn: "ಕೆಲಸದ ಚಕ್ರ" },
    project: { en: "Project: a working landing page", kn: "ಪ್ರಾಜೆಕ್ಟ್: ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಲ್ಯಾಂಡಿಂಗ್ ಪುಟ" },
    lessons: [
      {
        no: "1",
        title: { en: "Your first task in Ai Agents", kn: "Ai Agents ನಲ್ಲಿ ನಿಮ್ಮ ಮೊದಲ ಕೆಲಸ" },
        summary: {
          en: "Open a task, give one safe instruction, watch the plan, review the diff, and accept the result. The full loop once, end to end.",
          kn: "ಒಂದು ಟಾಸ್ಕ್ ತೆರೆಯಿರಿ, ಒಂದು ಸುರಕ್ಷಿತ ಸೂಚನೆ ನೀಡಿ, ಯೋಜನೆ ನೋಡಿ, ಬದಲಾವಣೆ ಪರಿಶೀಲಿಸಿ, ಒಪ್ಪಿಕೊಳ್ಳಿ. ಇಡೀ ಚಕ್ರ ಒಮ್ಮೆ.",
        },
      },
      {
        no: "2",
        title: { en: "Control: making Ai Agents predictable", kn: "ನಿಯಂತ್ರಣ: Ai Agents ಊಹಿಸಬಹುದಾದಂತೆ ಮಾಡಿ" },
        summary: {
          en: "Five-part instructions, Plan mode as a safety brake, and reviewing changes like a manager before you accept them.",
          kn: "ಐದು ಭಾಗಗಳ ಸೂಚನೆ, ಸುರಕ್ಷತಾ ಬ್ರೇಕ್ ಆಗಿ ಪ್ಲಾನ್ ಮೋಡ್, ಮತ್ತು ಒಪ್ಪುವ ಮೊದಲು ವ್ಯವಸ್ಥಾಪಕರಂತೆ ಬದಲಾವಣೆ ಪರಿಶೀಲನೆ.",
        },
      },
      {
        no: "3",
        title: { en: "Permissions done properly, plus Memory", kn: "ಅನುಮತಿಗಳು ಸರಿಯಾಗಿ, ಜೊತೆಗೆ ಮೆಮೊರಿ" },
        summary: {
          en: "Choose what the AI may touch without asking, block destructive commands, and save your preferences to Memory so you explain once.",
          kn: "ಎಐ ಏನನ್ನು ಮುಟ್ಟಬಹುದೆಂದು ಆರಿಸಿ, ಅಪಾಯಕಾರಿ ಆದೇಶಗಳನ್ನು ತಡೆಯಿರಿ, ನಿಮ್ಮ ಆದ್ಯತೆಗಳನ್ನು ಮೆಮೊರಿಗೆ ಉಳಿಸಿ.",
        },
      },
    ],
  },
  {
    no: "02",
    name: { en: "Control", kn: "ನಿಯಂತ್ರಣ" },
    project: { en: "Project: a small business website", kn: "ಪ್ರಾಜೆಕ್ಟ್: ಸಣ್ಣ ವ್ಯಾಪಾರದ ವೆಬ್‌ಸೈಟ್" },
    lessons: [
      {
        no: "4",
        title: { en: "Knowledge Base, Skills, and / commands", kn: "ನಾಲೆಜ್ ಬೇಸ್, ಸ್ಕಿಲ್ಸ್ ಮತ್ತು / ಕಮಾಂಡ್‌ಗಳು" },
        summary: {
          en: "Put your business documents in a Knowledge Base, package repeated work as Skills, and save your best requests as / commands.",
          kn: "ನಿಮ್ಮ ವ್ಯಾಪಾರ ದಾಖಲೆಗಳನ್ನು ನಾಲೆಜ್ ಬೇಸ್‌ನಲ್ಲಿಡಿ, ಪುನರಾವರ್ತಿತ ಕೆಲಸವನ್ನು ಸ್ಕಿಲ್ ಆಗಿ ಪ್ಯಾಕ್ ಮಾಡಿ, ಉತ್ತಮ ವಿನಂತಿಗಳನ್ನು / ಕಮಾಂಡ್ ಆಗಿ ಉಳಿಸಿ.",
        },
      },
      {
        no: "5",
        title: { en: "Connectors (MCP): real tools, your control", kn: "ಕನೆಕ್ಟರ್‌ಗಳು (MCP): ನಿಜವಾದ ಸಾಧನಗಳು, ನಿಮ್ಮ ನಿಯಂತ್ರಣ" },
        summary: {
          en: "Connect Ai Agents to files, databases and web tools. Decide what to allow, what to refuse, and how to verify an outside action.",
          kn: "Ai Agents ಅನ್ನು ಫೈಲ್, ಡೇಟಾಬೇಸ್, ವೆಬ್ ಸಾಧನಗಳಿಗೆ ಸಂಪರ್ಕಿಸಿ. ಏನನ್ನು ಅನುಮತಿಸಬೇಕು, ನಿರಾಕರಿಸಬೇಕು, ಪರಿಶೀಲಿಸಬೇಕು ಕಲಿಯಿರಿ.",
        },
      },
      {
        no: "6",
        title: { en: "Agents, Agent Teams, and Automations", kn: "ಏಜೆಂಟ್‌ಗಳು, ಏಜೆಂಟ್ ತಂಡಗಳು ಮತ್ತು ಆಟೊಮೇಷನ್‌ಗಳು" },
        summary: {
          en: "Hire an agent for a whole role, compare two opinions with Agent Teams, and schedule checks that run while you sleep.",
          kn: "ಇಡೀ ಪಾತ್ರಕ್ಕೆ ಏಜೆಂಟ್ ನೇಮಿಸಿ, ಏಜೆಂಟ್ ತಂಡಗಳಿಂದ ಎರಡು ಅಭಿಪ್ರಾಯ ಹೋಲಿಸಿ, ನೀವು ನಿದ್ದೆ ಮಾಡುವಾಗ ನಡೆಯುವ ಪರಿಶೀಲನೆಗಳನ್ನು ನಿಗದಿಪಡಿಸಿ.",
        },
      },
    ],
  },
  {
    no: "03",
    name: { en: "Leverage", kn: "ಉತ್ತೇಜನ" },
    project: { en: "Project: a full-stack app with a database", kn: "ಪ್ರಾಜೆಕ್ಟ್: ಡೇಟಾಬೇಸ್‌ನೊಂದಿಗೆ ಪೂರ್ಣ ಆ್ಯಪ್" },
    lessons: [
      {
        no: "7",
        title: { en: "Goal mode, Forge, and task monitoring", kn: "ಗೋಲ್ ಮೋಡ್, ಫೋರ್ಜ್ ಮತ್ತು ಕೆಲಸದ ಮೇಲ್ವಿಚಾರಣೆ" },
        summary: {
          en: "Give one outcome instead of twenty instructions. Watch Forge deliver in stages and monitor long tasks from one cockpit.",
          kn: "ಇಪ್ಪತ್ತು ಸೂಚನೆಗಳ ಬದಲು ಒಂದು ಗುರಿ ನೀಡಿ. ಫೋರ್ಜ್ ಹಂತ ಹಂತವಾಗಿ ತಲುಪಿಸುವುದನ್ನು ನೋಡಿ, ದೀರ್ಘ ಕೆಲಸವನ್ನು ಒಂದೇ ಕಡೆಯಿಂದ ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ.",
        },
      },
      {
        no: "8",
        title: { en: "Workspaces, Worktrees, and remote tasks", kn: "ವರ್ಕ್‌ಸ್ಪೇಸ್, ವರ್ಕ್‌ಟ್ರೀ, ರಿಮೋಟ್ ಕೆಲಸ" },
        summary: {
          en: "Keep projects apart with workspaces, sandbox risky changes in a worktree, and run long jobs on another machine or in the cloud.",
          kn: "ವರ್ಕ್‌ಸ್ಪೇಸ್‌ನಿಂದ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿಡಿ, ಅಪಾಯಕಾರಿ ಬದಲಾವಣೆಗಳನ್ನು ವರ್ಕ್‌ಟ್ರೀಯಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ, ದೀರ್ಘ ಕೆಲಸವನ್ನು ಬೇರೆ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಅಥವಾ ಕ್ಲೌಡ್‌ನಲ್ಲಿ ನಡೆಸಿ.",
        },
      },
    ],
  },
  {
    no: "04",
    name: { en: "Scale", kn: "ವಿಸ್ತರಣೆ" },
    project: { en: "Project: deploy your product live", kn: "ಪ್ರಾಜೆಕ್ಟ್: ನಿಮ್ಮ ಉತ್ಪನ್ನವನ್ನು ಲೈವ್ ಮಾಡಿ" },
    lessons: [
      {
        no: "9",
        title: { en: "Browser, Computer Use, and App Snapshots", kn: "ಬ್ರೌಸರ್, ಕಂಪ್ಯೂಟರ್ ಬಳಕೆ ಮತ್ತು ಆ್ಯಪ್ ಸ್ನ್ಯಾಪ್‌ಶಾಟ್" },
        summary: {
          en: "Let Ai Agents test in an isolated browser, connect your own browser for signed-in sites, and drive your desktop only when necessary.",
          kn: "ಪ್ರತ್ಯೇಕ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಪರೀಕ್ಷಿಸಲು ಬಿಡಿ, ಲಾಗಿನ್ ಇರುವ ಸೈಟ್‌ಗಳಿಗೆ ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸಂಪರ್ಕಿಸಿ, ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ಡೆಸ್ಕ್‌ಟಾಪ್ ನಡೆಸಲು ಬಿಡಿ.",
        },
      },
      {
        no: "10",
        title: { en: "The professional routine and your 30-day plan", kn: "ವೃತ್ತಿಪರ ದಿನಚರಿ ಮತ್ತು ನಿಮ್ಮ 30 ದಿನಗಳ ಯೋಜನೆ" },
        summary: {
          en: "Task hygiene, context and cost discipline, six weekly metrics, and a 20-minutes-a-day plan for your first month.",
          kn: "ಕೆಲಸದ ಸ್ವಚ್ಛತೆ, ಸಂದರ್ಭ ಮತ್ತು ವೆಚ್ಚ ಶಿಸ್ತು, ವಾರಕ್ಕೆ ಆರು ಅಂಕಿಅಂಶಗಳು, ಮತ್ತು ಮೊದಲ ತಿಂಗಳಿಗೆ ದಿನಕ್ಕೆ 20 ನಿಮಿಷಗಳ ಯೋಜನೆ.",
        },
      },
    ],
  },
];

export const lessonCount = curriculum.reduce((n, s) => n + s.lessons.length, 0);
