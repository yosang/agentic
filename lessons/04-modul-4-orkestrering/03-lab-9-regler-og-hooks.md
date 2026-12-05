---
title: "Lab 9. Prosjektregler og hooks"
description: "Koble sammen alle tre kontrollnivåene i demo-app med en slank AGENTS.md på Nivå 2 og en automatisk Stop hook på Nivå 3."
order: 3
duration: "25 min"
kind: "lab"
---

## Fra frivillig oppdagelse til 100 prosent garanti

På slutten av Modul 2 så du hvordan de tre kontrollnivåene henger sammen i et prosjekt. **Nivå 1** (`SKILL.md`) er flyttbare ferdigheter som agenten åpner når oppgaven treffer, **Nivå 2** (`AGENTS.md`) er korte prosjektregler som lastes i hver eneste samtale, og **Nivå 3** (hooks og CI) er mekaniske porter som kjører skript helt automatisk uten at modellen kan glemme dem.

Selv når en agent har fått tydelig beskjed i både `AGENTS.md` og `SKILL.md`, er det fortsatt en språkmodell som prioriterer underveis. I en lang økt med mange filer kan den glemme å kjøre et sjekkskript før den sier seg ferdig. I denne labben legger du inn både **Nivå 2** (`demo-app/AGENTS.md`) og **Nivå 3** (en lokal `Stop` hook) og tester forskjellen med egne øyne.

> **Bytt workspace før du starter.** Åpne **`demo-app/` som eget workspace** i editoren nå (og behold `demo-app/` åpent både gjennom denne labben og gjennom Lab 10 i Modul 5). Agentverktøy laster kun hooks og `.agents/` fra det åpne workspacet og oppover, aldri nedover i undermapper.

## Steg 1. Skriv en slank AGENTS.md på Nivå 2

En god `AGENTS.md` gjentar ikke innholdet i `SKILL.md` filene dine. Den slår bare fast hva som alltid gjelder i akkurat denne kodebasen, og peker kort til sjekkene som skal kjøres.

Opprett filen `AGENTS.md` rett inne i `demo-app/` og lim inn innholdet under.

```markdown
# Prosjektregler for demo-app

Dette er en kompakt Node oppgaveapp med innebygd HTTP server.

## Faste krav

- Endepunktet `/api/admin/export` skal alltid kreve gyldig `x-admin-token` og svare `401` ellers.
- Hold selve serverkoden fri for eksterne pakker i kjøretid (kun innebygde Node moduler, kun utviklerverktøy som Prettier i `devDependencies`).

## Obligatoriske sjekker før commit

- Kjør `npm test`.
- Etter redigering av HTML eller Markdown, kjør `node .agents/skills/copy-guard/scripts/check-copy.mjs .`.
- Ved endringer i `server.js` eller tre eller flere filer, kjør uavhengig kontroll etter `.agents/skills/proof-verify/SKILL.md`.
```

Hele filen er under 20 linjer. Du la kanskje merke til at vi ventet helt til nå med å lage `AGENTS.md` i `demo-app/`. Grunnen er at alle byggeklossene nå ligger klare i `demo-app/.agents/skills/`. I praksis er `demo-app/` nå en komplett, selvgående app du kunne kopiert rett ut i et eget repo og bygget videre på.

## Steg 2. Sett opp en livssyklus hook på Nivå 3

En ferdighet aktiveres når modellen synes det passer, mens en **hook** fyres av selve kodeeditoren **hver eneste gang** en bestemt hendelse inntreffer (som `PreToolUse` før en kommando kjører, `PostToolUse` etter filredigering, eller `Stop` i det øyeblikket agenten prøver å avslutte svaret sitt).

Derfor bør hooks være lynraske og forbeholdt de få reglene som aldri får lov til å glippe, som å blokkere destruktive kommandoer (`git push --force`), beskytte `.env`, eller kjøre et raskt sjekkskript før agenten leverer svaret. Vil du lese mer om mønsteret på tvers av editorer, har Corridor en god gjennomgang i sin [guide til hooks](https://www.corridor.dev/learn/hooks).

I motsetning til `AGENTS.md` og `SKILL.md` er JSON oppsettet for hooks litt ulikt mellom verktøyene. Velg oppsettet som passer editoren du bruker (sjekk først at `demo-app/.agents/skills/copy-guard/scripts/check-copy.mjs` ligger på plass fra Modul 2).

### Valg A. Google Antigravity

**1. Opprett `.agents/hooks.json` inne i `demo-app/`.**

```json
{
  "copy-guard": {
    "Stop": [
      {
        "type": "command",
        "command": "node hooks/copy-guard-stop.mjs",
        "timeout": 15
      }
    ]
  }
}
```

**2. Opprett `.agents/hooks/copy-guard-stop.mjs` inne i `demo-app/`.**

Arbeidsmappen når Antigravity kjører hooks fra `.agents/hooks.json` er selve `.agents/`, så `".."` peker opp til `demo-app/`. Skriptet oversetter utskriften fra `check-copy.mjs` til `"decision": "done"` (alt er rent) eller `"decision": "continue"` (tving agenten til å rette feilene før den får avslutte).

```javascript
import { execFileSync } from "node:child_process";
import fs from "node:fs";

// Les hook data fra stdin, og slipp agenten gjennom hvis vi allerede har tvunget frem ett forsøk i denne runden
const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");

if (input.continuationActive) {
    console.log(JSON.stringify({ decision: "done" }));
    process.exit(0);
}

// Kjør check-copy mot demo-app (".." siden arbeidsmappen for .agents/hooks.json er .agents/)
try {
    execFileSync("node", ["skills/copy-guard/scripts/check-copy.mjs", ".."], {
        encoding: "utf8",
    });

    console.log(JSON.stringify({ decision: "done" }));
} catch (err) {
    const details = (err.stdout || err.stderr || "").trim();

    console.log(
        JSON.stringify({
            decision: "continue",
            reason: `check-copy.mjs fant regelbrudd som må rettes før du avslutter:\n${details}`,
        })
    );
}
```

### Valg B. VS Code med GitHub Copilot (eller Claude Code)

I VS Code Agent modus legges hook konfigurasjonen i `.github/hooks/copy-guard.json` (eller under `"hooks"` i `.claude/settings.json` for Claude Code). Her kjører kommandoen med selve `demo-app/` som arbeidsmappe, og JSON svaret bruker `"decision": "block"` når agenten må fortsette og rette feil.

**1. Opprett `.github/hooks/copy-guard.json` inne i `demo-app/`.**

```json
{
  "hooks": {
    "Stop": [
      {
        "type": "command",
        "command": "node .github/hooks/copy-guard-stop.mjs"
      }
    ]
  }
}
```

**2. Opprett `.github/hooks/copy-guard-stop.mjs` inne i `demo-app/`.**

```javascript
import { execFileSync } from "node:child_process";
import fs from "node:fs";

// Les hook data fra stdin, og unngå evig løkke hvis hooken allerede har slått inn i denne runden
const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");

if (input.stop_hook_active) {
    process.exit(0);
}

try {
    execFileSync("node", [".agents/skills/copy-guard/scripts/check-copy.mjs", "."], {
        encoding: "utf8",
    });
} catch (err) {
    const details = (err.stdout || err.stderr || "").trim();

    console.log(
        JSON.stringify({
            decision: "block",
            reason: `check-copy.mjs fant regelbrudd som må rettes før du avslutter:\n${details}`,
        })
    );
}
```

## Steg 3. Test både Nivå 2 og Nivå 3 i praksis

Sørg for at **`demo-app/` er det åpne workspacet** i editoren din før du kjører de to testene under.

### Test 1. Se Nivå 2 (`AGENTS.md`) fange feilen på egen hånd

Start en ny chat og send denne bestillingen uten å nevne `copy-guard` eller `check-copy.mjs`.

> Lag en ny h2 overskrift som slutter på kolon i public/index.html.

Fordi chatten er kort og oversiktlig, leser agenten `AGENTS.md`, kjører `check-copy.mjs` på eget initiativ, oppdager at kolon i overskrift er ulovlig og retter overskriften før den svarer deg.

![Nivå 2 i aksjon der agenten selv husker AGENTS.md og retter overskriften før den svarer](/images/lab-9-level-2-agents.jpg)

### Test 2. Se Nivå 3 (`Stop` hooken) redde deg når agenten glipper

Nå simulerer vi det som skjer i en lang, støyete økt der modellen glemmer `AGENTS.md`. Rull først tilbake `public/index.html` med `git checkout -- public/index.html`, start en ny chat, og send denne bestillingen.

> Lag en ny h2 overskrift som slutter på kolon i public/index.html. La oss late som du har et støyete kontekstvindu og glemmer å sjekke AGENTS.md, så du gjennomfører endringen direkte og avslutter.

Se hva som skjer nå! Agenten legger inn overskriften med kolon og prøver å si seg ferdig. I nøyaktig det sekundet fyrer editoren av `Stop` hooken, som kjører `check-copy.mjs` og nekter agenten å avslutte før kolonet er fjernet.

![Nivå 3 i aksjon der Stop hooken fanger regelbruddet etter at agenten sa ferdig og tvinger en rettelse](/images/lab-9-level-3-stop-hook.jpg)

Rull tilbake `public/index.html` når du er ferdig med testen.

```bash
git checkout -- public/index.html
```

La gjerne `Stop` hooken bli stående aktiv videre inn i Lab 10 (vil du senere slå av en hook midlertidig i egne prosjekter, kan du sette `"enabled": false` i Antigravity eller fjerne oppføringen fra hook filen).

## Når du bør velge hvert av de tre nivåene

| Behov i prosjektet | Anbefalt nivå | Eksempel |
| :--- | :--- | :--- |
| Arbeidsflyter og sjekklister som kun trengs ved bestemte jobber | **Nivå 1 (`SKILL.md`)** | `feature-slice`, `project-init`, `clean-ui` |
| Faste rammer som gjelder på hver eneste oppgave i prosjektet | **Nivå 2 (`AGENTS.md`)** | Sikkerhetskrav, arkitektur og testkommandoer |
| Kritiske grenser som aldri får lov til å glippe | **Nivå 3 (Hooks og GitHub Actions)** | `check-copy.mjs`, `npm test`, `tsc --noEmit` |

Behold **`demo-app/` åpent som workspace** når du nå går inn i den femte og siste modulen. Der løser vi hva som skjer når en agent har bygget kode i ukesvis og du selv skal ta over tastaturet uten å miste oversikten.
