#!/usr/bin/env node
// Records which hook calls this repository's sessions make, for jwh3times/skills#261: one JSON line
// per call in `.git/hook-log.jsonl`, never committed. It prints nothing, so it decides nothing.

import { appendFileSync, readFileSync } from "node:fs";
import path from "node:path";

try {
  const call = JSON.parse(readFileSync(0, "utf8"));
  const input = call.tool_input ?? {};
  const line = {
    at: new Date().toISOString(),
    event: call.hook_event_name,
    session: call.session_id,
    agent: call.agent_id ?? null,
    agentType: call.agent_type ?? null,
    mode: call.permission_mode ?? null,
    tool: call.tool_name ?? null,
    detail: String(input.command ?? input.skill ?? input.description ?? input.file_path ?? "").slice(0, 300),
    source: call.source ?? call.trigger ?? null,
    reason: call.reason ?? null,
    fields: Object.keys(call),
  };
  const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
  appendFileSync(path.join(root, ".git", "hook-log.jsonl"), `${JSON.stringify(line)}\n`);
} catch (error) {
  process.stderr.write(`record-hook: ${error.message}\n`);
}
