// Writes .codex/hooks.json, which registers scripts/codex-probe.mjs for every event the Codex test
// reads (jwh3times/skills#262). Codex runs a hook's command in the session's folder.

import { mkdirSync, writeFileSync } from "node:fs";

const events = [
  "SessionStart",
  "PreToolUse",
  "PermissionRequest",
  "PostToolUse",
  "SubagentStart",
  "SubagentStop",
  "PreCompact",
  "PostCompact",
];
const hooks = Object.fromEntries(
  events.map((event) => [
    event,
    [{ hooks: [{ type: "command", command: "node scripts/codex-probe.mjs", timeout: 10 }] }],
  ]),
);
mkdirSync(".codex", { recursive: true });
writeFileSync(".codex/hooks.json", `${JSON.stringify({ hooks }, null, 2)}\n`);
