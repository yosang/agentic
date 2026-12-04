---
title: "Lab 7 Tilstandsfil"
description: "Bygg en mekanisk fasesjekk som i Data Forge sin verify.py, og koble feature-slice sammen med proof-verify."
order: 1
duration: "35 min"
kind: "lab"
---

## Hvorfor mekanisk fasesjekk slår gode intensjoner

Når du jobber på en større oppgave over flere dager, er det lett å åpne en ny chat og be agenten fortsette der du slapp. Uten en tilstandsfil på disk må modellen enten gjette hva som ble gjort, eller lese hele prosjektet på nytt.

I **Data Forge** løses dette med en enkel JSON fil under `.build-state/` og et lite skript (`verify.py`) som nekter Fase 2 å starte hvis Fase 1 ikke er registrert som fullført. Her bygger du din egen 35 linjers utgave i Node.

## Steg 1 Opprett skriptmappen i feature-slice

Windows PowerShell.

```powershell
New-Item -ItemType Directory -Force lab/skills/feature-slice/scripts, lab/.build-state
```

Mac eller Linux.

```bash
mkdir -p lab/skills/feature-slice/scripts lab/.build-state
```

## Steg 2 Skriv skriptet verify-phase.mjs

Opprett `lab/skills/feature-slice/scripts/verify-phase.mjs` og lim inn koden under.

```javascript
import fs from "node:fs";
import path from "node:path";

/**
 * Phase gate for feature-slice. Verifies that the previous phase is considered completed before allowing the next phase to start.
 * Exit codes: 0 = pass, 1 = blocked by missing/incomplete state, 2 = invalid CLI args.
 */
const buildId = process.argv[2];
const nextPhase = Number(process.argv[3]);

// Phase 1 has no prerequisites. This only applies from Phase 2 onward.
if (!buildId || !Number.isInteger(nextPhase) || nextPhase < 2) {
    console.error("Bruk: node verify-phase.mjs <build-id> <fase-nummer-fra-2>");
    process.exit(2);
}

// Load build state from disk and check that the preceding phase is done
const statePath = path.resolve("lab", ".build-state", `${buildId}.json`);

if (!fs.existsSync(statePath)) {
    console.error(`STOPP Fant ingen tilstandsfil for "${buildId}". Kjør Fase 1 først.`);
    process.exit(1);
}

const state = JSON.parse(fs.readFileSync(statePath, "utf8"));
const requiredPhase = nextPhase - 1;
const completed = Array.isArray(state.completedPhases) ? state.completedPhases : [];

if (!completed.includes(requiredPhase)) {
    console.error(
        `STOPP Kan ikke starte Fase ${nextPhase} fordi Fase ${requiredPhase} ikke er markert som fullført i ${statePath}.`
    );
    process.exit(1);
}

console.log(`PASS Klar for Fase ${nextPhase} på "${buildId}".`);
process.exit(0);
```

## Steg 3 Test både rød og grønn fasesjekk

Prøv først å starte Fase 2 før det finnes noen tilstandsfil.

```bash
node lab/skills/feature-slice/scripts/verify-phase.mjs add-task-api 2
```

Skriptet skal nekte og avslutte med exit kode `1`.

```text
STOPP Fant ingen tilstandsfil for "add-task-api". Kjør Fase 1 først.
```

Opprett nå filen `lab/.build-state/add-task-api.json` for å simulere en godkjent Fase 1.

```json
{
  "buildId": "add-task-api",
  "project": "demo-app",
  "completedPhases": [1],
  "approvedPlan": "Legg til POST /api/tasks i demo-app/server.js og test i demo-app/test.mjs."
}
```

Kjør kommandoen på nytt.

```bash
node lab/skills/feature-slice/scripts/verify-phase.mjs add-task-api 2
```

Nå skal terminalen svare med grønt lys.

```text
PASS Klar for Fase 2 på "add-task-api".
```

### Hva skjedde egentlig her

Ta et lite steg tilbake før du går videre. Første gang du kjørte `verify-phase.mjs` stoppet skriptet deg fordi det ikke fant noen tilstandsfil for `add-task-api`. Da du la inn den simulerte JSON filen som bekrefter at Fase 1 er fullført (`"completedPhases": [1]`), leste skriptet filen, så at kravet for Fase 2 var oppfylt, og ga grønt lys.

I praksis trenger du ikke å opprette disse filene for hånd. Når en agent jobber gjennom `feature-slice`, er det agenten selv som skriver og oppdaterer tilstandsfilen etter hver godkjente fase, og kjører `verify-phase.mjs` før neste fase får starte.

Med dette på plass har du en enkel, mekanisk port på disk som husker hvor langt arbeidet har kommet på tvers av nye chatter, og som hindrer agenten i å hoppe rett til koding uten en godkjent plan.

## Steg 4 Koble feature-slice sammen med proof-verify

Nå har du alle delene som trengs for å kjøre hele sløyfen fra Data Forge og Proof Agent samlet. Legg til ett ekstra punkt nederst i `lab/skills/feature-slice/references/phase-3-verify.md`.

```markdown
5. Når alle tester i manifestet har bestått, kjør `proof-verify` ferdigheten
   (`prepare-diff.mjs`) og start en uavhengig kontrollagent før du foreslår commit.
```

Med den ene linjen har du koblet sammen planlegging, smal bygging, automatisk testkjøring og uavhengig kontroll i en sammenhengende kjede.
