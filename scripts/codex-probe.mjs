#!/usr/bin/env node
// Records every Codex hook call this repository's sessions make, for jwh3times/skills#262: one JSON
// line per call in `.git/codex-hook-log.jsonl`, never committed. It decides nothing, except on two
// harmless commands that test what Codex does with a decision: `echo probe-ask` gets "ask" and
// `echo probe-deny` gets "deny".

import { appendFileSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROBE_VERSION = 1;

try {
  const call = JSON.parse(readFileSync(0, "utf8"));
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const line = { at: new Date().toISOString(), probeVersion: PROBE_VERSION, platform: process.platform, call };
  appendFileSync(path.join(root, ".git", "codex-hook-log.jsonl"), `${JSON.stringify(line)}\n`);

  const command = String(call.tool_input?.command ?? "");
  const decision = /^\s*echo probe-(ask|deny)\s*$/.exec(command)?.[1];
  if (call.hook_event_name === "PreToolUse" && decision) {
    const permissionDecisionReason = `probe hook answered "${decision}"`;
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: decision, permissionDecisionReason },
      }),
    );
  }
} catch (error) {
  process.stderr.write(`codex-probe: ${error.message}\n`);
}
