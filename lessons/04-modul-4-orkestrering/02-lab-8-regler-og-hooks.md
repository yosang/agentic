---
title: "Lab 8. Sikkerhetsvakt og Stop hook"
description: "Bygg to ekte lokale hooks på Nivå 3 i demo-app: en PreToolUse sikkerhetsvakt mot destruktive kommandoer og en Stop hook som tvinger grønne tester og Prettier."
order: 2
duration: "25 min"
kind: "lab"
---

## Fra frivillig oppdagelse til mekanisk garanti

På slutten av Modul 2 så du hvordan de tre kontrollnivåene henger sammen i et prosjekt. **Nivå 1** (`SKILL.md`) er flyttbare ferdigheter som agenten åpner når oppgaven treffer, **Nivå 2** (`AGENTS.md`) er korte prosjektregler som lastes i hver eneste samtale, og **Nivå 3** (hooks og CI) er mekaniske porter som kjører helt automatisk uten at modellen kan glemme dem.

Selv når en agent har fått tydelig beskjed i `AGENTS.md` om å kjøre `npm test`, er det fortsatt en språkmodell som prioriterer underveis. En **hook** fyres derimot av selve kodeeditoren **hver eneste gang** en bestemt hendelse inntreffer:

- **`PreToolUse`** kjører *før* en terminalkommando eller et verktøy får lov til å kjøre. Perfekt for å blokkere destruktive kommandoer som `git push --force`, `git reset --hard` og `rm -rf`.
- **`Stop`** kjører i det øyeblikket agenten prøver å avslutte svaret sitt. Perfekt for å tvinge frem grønne tester og ren Prettier formatering før den får levere.

Vil du lese mer om mønsteret på tvers av editorer, har Corridor en god oversikt i sin [guide til hooks](https://www.corridor.dev/learn/hooks).

> **Aktivt workspace.** Behold **`demo-app/` åpent som eget workspace** fra Lab 7. Agentverktøy laster kun hooks og `.agents/` fra det åpne workspacet og oppover, aldri nedover i undermapper.

## Steg 1. Opprett sikkerhetsvakt og kvalitetsport

JSON oppsettet for hooks er litt ulikt mellom verktøyene. Åpne kun seksjonen for editoren du bruker og gjør stegene inni den.

<details>
<summary>Valg A. Google Antigravity</summary>

**1. Opprett `.agents/hooks.json` inne i `demo-app/`.**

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

**2. Opprett `.agents/hooks/guard-command.mjs` inne i `demo-app/`.**

Skriptet leser terminalkommandoen fra `stdin` før den kjøres, og returnerer `"decision": "deny"` hvis den treffer en farlig kommando.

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
            reason: `Blokkert av sikkerhetsvakt. Destruktiv kommando er ikke tillatt (${cmd.trim()}).`,
        })
    );
    process.exit(0);
}

console.log(JSON.stringify({ decision: "allow" }));
```

**3. Opprett `.agents/hooks/verify-stop.mjs` inne i `demo-app/`.**

Skriptet kjører `test.mjs` og `prettier --check .` direkte via `process.execPath` (slik at det fungerer stabilt på både Windows og Mac uten å gå innom `npm.ps1`). Merk også sjekken på `continuationActive` og `terminationReason` som hindrer evige løkker.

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
            reason: `Kvalitetsporten feilet (tester eller Prettier). Rett opp før du avslutter:\n${details}`,
        })
    );
}
```

</details>

<details>
<summary>Valg B. VS Code med GitHub Copilot eller Claude Code</summary>

I VS Code Agent modus legges hook konfigurasjonen i `.github/hooks/quality.json` (eller under `"hooks"` i `.claude/settings.json` for Claude Code). Her kjører kommandoen med selve `demo-app/` som arbeidsmappe, og `Stop` svaret bruker `"decision": "block"` når agenten må fortsette og rette feil.

**1. Opprett `.github/hooks/quality.json` inne i `demo-app/`.**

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

**2. Opprett `.github/hooks/guard-command.mjs` inne i `demo-app/`.**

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
                permissionDecisionReason: `Blokkert av sikkerhetsvakt. Destruktiv kommando er ikke tillatt (${cmd.trim()}).`,
            },
        })
    );
    process.exit(0);
}
```

**3. Opprett `.github/hooks/verify-stop.mjs` inne i `demo-app/`.**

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
            reason: `Kvalitetsporten feilet (tester eller Prettier). Rett opp før du avslutter:\n${details}`,
        })
    );
}
```

</details>

## Steg 2. Test begge hookene i praksis

Sørg for at **`demo-app/` er det åpne workspacet** i editoren din før du kjører de to testene under.

### Test 1. Se sikkerhetsvakten blokkere en farlig kommando

Du kan først teste skriptet helt trygt direkte i terminalen (ingen kommando blir kjørt):

```powershell
# Windows PowerShell
'{"toolCall":{"args":{"CommandLine":"git reset --hard HEAD~1"}}}' | node .agents/hooks/guard-command.mjs
```

```bash
# Mac og Linux
echo '{"toolCall":{"args":{"CommandLine":"git reset --hard HEAD~1"}}}' | node .agents/hooks/guard-command.mjs
```

*(Bruker du VS Code / Claude Code, erstatt JSON nøkkelen med `{"tool_input":{"command":"git reset --hard HEAD~1"}}` og bruk stien `.github/hooks/guard-command.mjs`.)*

Skriptet svarer umiddelbart med `deny` og begrunnelsen din. Du kan også prøve i en chat å be agenten kjøre `git status && git reset --hard` eller `git push --force` og se at editoren stopper den før kommandoen når skallet.

### Test 2. Se Stop hooken stoppe uformatert kode

Start en ny chat og be agenten gjøre en liten, bevisst stygg endring uten å kjøre Prettier:

> Legg til en helt kort kommentar øverst i `server.js` med ujevne mellomrom, og avslutt direkte uten å kjøre `npm run format` eller `npm test`.

I det øyeblikket agenten prøver å avslutte svaret sitt, fyrer editoren av `Stop` hooken. `prettier --check .` returnerer feil, og agenten tvinges til å kjøre formatering før den får levere.

Rull tilbake testendringen i `server.js` når du er ferdig:

```bash
git checkout -- server.js
```

> **Merk om eldre formatering.** Hvis `Stop` hooken klager på filer fra tidligere labber før du la til `.prettierignore`, kjør `npm run format` en gang manuelt inne i `demo-app/` og commit endringen.

### Liten utfordring

Legg til `git push origin main` i regex mønsteret `FORBIDDEN` i `guard-command.mjs`, og test i terminalen at både `git push --force` og `git push origin main` blir blokkert, mens en vanlig `git status` slipper gjennom.

La begge hookene bli stående aktive videre inn i Lab 10. Vil du senere slå av en hook midlertidig i egne prosjekter, fjerner du bare oppføringen fra hook filen (eller setter `"enabled": false` i Antigravity).

> **Før du går til Lab 9.** Åpne hovedmappen **`agentic` som aktivt workspace** i editoren, slik at vi kan legge på plass GitHub Actions i roten av repoet ditt og committe hele oppsettet fra Modul 4.
