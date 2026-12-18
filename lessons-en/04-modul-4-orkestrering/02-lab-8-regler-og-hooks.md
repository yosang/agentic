---
title: "Lab 8. Safety guard and Stop hook"
description: "Build two real local Level 3 hooks in demo-app: a PreToolUse safety guard against destructive commands and a Stop hook enforcing green tests and Prettier."
order: 2
duration: "25 min"
kind: "lab"
---

## From voluntary discovery to mechanical guarantee

At the end of Module 2, you saw how the three control levels fit together. **Level 1** (`SKILL.md`) holds portable skills the agent opens when relevant, **Level 2** (`AGENTS.md`) holds short project rules loaded in every session, and **Level 3** (hooks and CI) holds mechanical gates that run automatically so the model can never forget them.

Even when an agent is clearly told in `AGENTS.md` to run `npm test`, it is still a language model juggling priorities. A **hook**, by contrast, is fired by the editor itself **every single time** a specific lifecycle event occurs:

- **`PreToolUse`** runs *before* a terminal command or tool executes. Ideal for blocking destructive commands like `git push --force`, `git reset --hard`, and `rm -rf`.
- **`Stop`** runs the moment the agent tries to finish its response. Ideal for enforcing passing tests and clean Prettier formatting before it is allowed to deliver.

For a cross editor overview of this pattern, Corridor has a solid [guide to hooks](https://www.corridor.dev/learn/hooks).

> **Active workspace.** Keep **`demo-app/` open as its own workspace** from Lab 7. Agent tools only load hooks and `.agents/` from the open workspace and upward, never downward into subfolders.

## Step 1. Create the safety guard and quality gate

The JSON format for hooks differs slightly between tools. Open only the section for the editor you use and complete the steps inside.

<details>
<summary>Option A. Google Antigravity</summary>

**1. Create `.agents/hooks.json` inside `demo-app/`.**

```json
{
    "safety-gate": {
        "PreToolUse": [
            {
                "matcher": "run_command",
                "hooks": [
                    {
                        "type": "command",
                        "command": "node hooks/guard-command.mjs",
                        "timeout": 5
                    }
                ]
            }
        ]
    },
    "quality-gate": {
        "Stop": [
            {
                "type": "command",
                "command": "node hooks/verify-stop.mjs",
                "timeout": 20
            }
        ]
    }
}
```

**2. Create `.agents/hooks/guard-command.mjs` inside `demo-app/`.**

This script reads the terminal command from `stdin` before it runs and returns `"decision": "deny"` if it matches a dangerous command.

```javascript
import fs from "node:fs";

const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");
const cmd = input?.toolCall?.args?.CommandLine || "";

const FORBIDDEN =
    /\bgit\s+push\b.*(?:\s--force(?![-\w])|\s-f\b)|\bgit\s+reset\s+--hard\b|\brm\s+-rf\b/i;

if (FORBIDDEN.test(cmd)) {
    console.log(
        JSON.stringify({
            decision: "deny",
            reason: `Blocked by safety guard. Destructive command is not allowed (${cmd.trim()}).`,
        })
    );
    process.exit(0);
}

console.log(JSON.stringify({ decision: "allow" }));
```

**3. Create `.agents/hooks/verify-stop.mjs` inside `demo-app/`.**

This script runs `test.mjs` and `prettier --check .` directly via `process.execPath` so it works reliably on both Windows and Mac without going through `npm.ps1`. Notice also the `continuationActive` and `terminationReason` checks that prevent infinite loops.

```javascript
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");

if (
    input.continuationActive ||
    (input.terminationReason && input.terminationReason !== "NO_TOOL_CALL")
) {
    console.log(JSON.stringify({ decision: "done" }));
    process.exit(0);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectDir = path.resolve(__dirname, "../..");
const prettierBin = path.join(projectDir, "node_modules", "prettier", "bin", "prettier.cjs");

try {
    execFileSync(process.execPath, ["test.mjs"], { cwd: projectDir, encoding: "utf8" });
    execFileSync(process.execPath, [prettierBin, "--check", "."], {
        cwd: projectDir,
        encoding: "utf8",
    });

    console.log(JSON.stringify({ decision: "done" }));
} catch (err) {
    const details = ((err.stdout || "") + "\n" + (err.stderr || "")).trim();

    console.log(
        JSON.stringify({
            decision: "continue",
            reason: `Quality gate failed (tests or Prettier). Fix before finishing:\n${details}`,
        })
    );
}
```

</details>

<details>
<summary>Option B. VS Code with GitHub Copilot or Claude Code</summary>

In VS Code Agent mode, hook configuration lives in `.github/hooks/quality.json` (or under `"hooks"` in `.claude/settings.json` for Claude Code). Here the command runs with `demo-app/` itself as the working directory, and the `Stop` response uses `"decision": "block"` when the agent must continue and fix issues.

**1. Create `.github/hooks/quality.json` inside `demo-app/`.**

```json
{
    "hooks": {
        "PreToolUse": [
            {
                "type": "command",
                "command": "node .github/hooks/guard-command.mjs"
            }
        ],
        "Stop": [
            {
                "type": "command",
                "command": "node .github/hooks/verify-stop.mjs"
            }
        ]
    }
}
```

**2. Create `.github/hooks/guard-command.mjs` inside `demo-app/`.**

```javascript
import fs from "node:fs";

const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");
const cmd = input?.tool_input?.command || "";

const FORBIDDEN =
    /\bgit\s+push\b.*(?:\s--force(?![-\w])|\s-f\b)|\bgit\s+reset\s+--hard\b|\brm\s+-rf\b/i;

if (FORBIDDEN.test(cmd)) {
    console.log(
        JSON.stringify({
            hookSpecificOutput: {
                permissionDecision: "deny",
                permissionDecisionReason: `Blocked by safety guard. Destructive command is not allowed (${cmd.trim()}).`,
            },
        })
    );
    process.exit(0);
}
```

**3. Create `.github/hooks/verify-stop.mjs` inside `demo-app/`.**

```javascript
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");

if (input.stop_hook_active) {
    process.exit(0);
}

const projectDir = process.cwd();
const prettierBin = path.join(projectDir, "node_modules", "prettier", "bin", "prettier.cjs");

try {
    execFileSync(process.execPath, ["test.mjs"], { cwd: projectDir, encoding: "utf8" });
    execFileSync(process.execPath, [prettierBin, "--check", "."], {
        cwd: projectDir,
        encoding: "utf8",
    });
} catch (err) {
    const details = ((err.stdout || "") + "\n" + (err.stderr || "")).trim();

    console.log(
        JSON.stringify({
            decision: "block",
            reason: `Quality gate failed (tests or Prettier). Fix before finishing:\n${details}`,
        })
    );
}
```

</details>

## Step 2. Test both hooks in practice

Make sure **`demo-app/` is the active workspace** in your editor before running the two tests below.

### Test 1. Watch the safety guard block a dangerous command

First, test the script safely right in your terminal (no command is actually executed):

```powershell
# Windows PowerShell
'{"toolCall":{"args":{"CommandLine":"git reset --hard HEAD~1"}}}' | node .agents/hooks/guard-command.mjs
```

```bash
# Mac and Linux
echo '{"toolCall":{"args":{"CommandLine":"git reset --hard HEAD~1"}}}' | node .agents/hooks/guard-command.mjs
```

*(If you use VS Code / Claude Code, replace the JSON key with `{"tool_input":{"command":"git reset --hard HEAD~1"}}` and use the path `.github/hooks/guard-command.mjs`.)*

The script responds immediately with `deny` and your reason. You can also try asking the agent in chat to run `git reset --hard` or `git push --force` and watch the editor stop it before it ever reaches the shell.

### Test 2. Watch the Stop hook catch unformatted code

Start a new chat and ask the agent to make a small, intentionally messy edit without running Prettier:

> Add a short comment at the top of `server.js` with uneven spacing, and finish directly without running `npm run format` or `npm test`.

The instant the agent tries to wrap up its reply, the editor fires the `Stop` hook. `prettier --check .` fails, and the agent is forced to format the file before it can finish.

Revert the test edit in `server.js` when you are done:

```bash
git checkout -- server.js
```

> **Note on older formatting.** If the `Stop` hook complains about files from earlier labs before you added `.prettierignore`, run `npm run format` once manually inside `demo-app/` and commit the change.

### Quick challenge

Add `git push origin main` to the `FORBIDDEN` regex in `guard-command.mjs`, and verify in the terminal that both `git push --force` and `git push origin main` are blocked while a normal `git status` passes through.

Keep both hooks active heading into Lab 10. To temporarily disable a hook in your own projects later, simply remove the entry from the hook file (or set `"enabled": false` in Antigravity).

> **Before moving to Lab 9.** Open the root folder **`agentic` as the active workspace** in your editor so we can add GitHub Actions at the root of your repo and commit everything from Module 4.
