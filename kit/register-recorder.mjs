// Adds scripts/record-hook.mjs to .claude/settings.json beside the guard, for every event the
// test reads. Run once, after scripts/sync-agents.mjs has registered the guard.

import { readFileSync, writeFileSync } from "node:fs";

const file = ".claude/settings.json";
const settings = JSON.parse(readFileSync(file, "utf8"));
const events = [
  "SessionStart",
  "PreToolUse",
  "PostToolUse",
  "PermissionRequest",
  "PermissionDenied",
  "SubagentStart",
  "SubagentStop",
  "PreCompact",
];
for (const event of events) {
  const groups = (settings.hooks[event] ??= []);
  if (JSON.stringify(groups).includes("record-hook.mjs")) continue;
  groups.push({
    hooks: [
      {
        type: "command",
        command: "node",
        args: ["${CLAUDE_PROJECT_DIR}/scripts/record-hook.mjs"],
        timeout: 10,
      },
    ],
  });
}
writeFileSync(file, `${JSON.stringify(settings, null, 2)}\n`, { encoding: "utf8" });
