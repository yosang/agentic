---
title: "Lab 7. Tilstandsfil og fasesjekk"
description: "Bygg en mekanisk fasesjekk med tilstandsfil (verify-phase.mjs), og koble feature-slice sammen med proof-verify i en sammenhengende kjede."
order: 1
duration: "35 min"
kind: "lab"
---

## Hvorfor mekanisk fasesjekk slår gode intensjoner

Husker du hva som skjedde i *Manuell verifisering* i Modul 3 da du ba om duplikatsjekk i samme chat? Agenten hoppet rett forbi Fase 1 fordi setningen `STOPP og vent på godkjenning` bare var myk tekst. Det samme skjer lett når du jobber på en større oppgave over flere dager, kaster en lang chat, og åpner en ny samtale for å fortsette der du slapp.

I **Data Forge** løses dette med en enkel JSON fil under `.build-state/` og et lite sjekkskript som nekter Fase 2 å starte før Fase 1 står oppført som godkjent på disk. Her bygger du din egen kompakte utgave i Node (`verify-phase.mjs`).

> **Aktivt workspace.** Start denne labben fra hovedmappen `agentic`.

## Steg 1. Opprett skriptmappen og .build-state

Kjør kommandoen for operativsystemet ditt fra roten av `agentic`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/skills/feature-slice/scripts, lab/.build-state
```

```bash
# Mac og Linux
mkdir -p lab/skills/feature-slice/scripts lab/.build-state
```

## Steg 2. Skriv skriptet verify-phase.mjs

Opprett `lab/skills/feature-slice/scripts/verify-phase.mjs` og lim inn koden under.

```javascript
import fs from "node:fs";
import path from "node:path";

/**
 * Faseport for feature-slice. Sjekker at forrige fase står oppført som fullført
 * på disk før neste fase får starte.
 * Exit koder: 0 = grønt lys, 1 = blokkert av manglende tilstand, 2 = ugyldige argumenter.
 */
const buildId = process.argv[2];
const nextPhase = Number(process.argv[3]);

// Fase 1 har ingen forkunnskaper, så sjekken gjelder fra Fase 2 og oppover
if (!buildId || !Number.isInteger(nextPhase) || nextPhase < 2) {
    console.error("Bruk: node verify-phase.mjs <build-id> <fase-nummer-fra-2>");
    process.exit(2);
}

// Les tilstandsfilen fra disk og bekreft at forrige fase er ferdig
const statePath = path.resolve("lab", ".build-state", `${buildId}.json`);

if (!fs.existsSync(statePath)) {
    console.error(`STOPP. Fant ingen tilstandsfil for "${buildId}". Kjør Fase 1 først.`);
    process.exit(1);
}

const state = JSON.parse(fs.readFileSync(statePath, "utf8"));
const requiredPhase = nextPhase - 1;
const completed = Array.isArray(state.completedPhases) ? state.completedPhases : [];

if (!completed.includes(requiredPhase)) {
    console.error(
        `STOPP. Kan ikke starte Fase ${nextPhase} fordi Fase ${requiredPhase} ikke er markert som fullført i ${statePath}.`
    );
    process.exit(1);
}

console.log(`PASS. Klar for Fase ${nextPhase} på "${buildId}".`);
process.exit(0);
```

## Steg 3. Test både rød og grønn fasesjekk

Prøv først å starte Fase 2 før det finnes noen tilstandsfil på disk.

```bash
node lab/skills/feature-slice/scripts/verify-phase.mjs add-task-api 2
```

Skriptet nekter og avslutter med exit kode `1`.

```text
STOPP. Fant ingen tilstandsfil for "add-task-api". Kjør Fase 1 først.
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

Nå svarer terminalen med grønt lys.

```text
PASS. Klar for Fase 2 på "add-task-api".
```

### Hva skjedde egentlig her

Ta et lite pust i bakken før vi går videre. Første gang du kjørte `verify-phase.mjs` stoppet skriptet deg fordi det ikke fant noen fil for `add-task-api`. Da du la inn JSON filen med `"completedPhases": [1]`, så skriptet at kravet for Fase 2 var oppfylt og åpnet porten.

Til vanlig skal *ikke* du sitte og skrive disse filene for hånd. Når en agent jobber gjennom `feature-slice`, er det agenten selv som oppretter og oppdaterer tilstandsfilen etter hver godkjente fase, og kjører `verify-phase.mjs` før neste fase får starte.

## Steg 4. Koble tilstandsfilen inn i feature-slice

Legg inn disse korte punktene i de tre fasefilene under `lab/skills/feature-slice/references/`.

Legg dette punktet nederst i `phase-1-plan.md` (etter punkt 4).

```markdown
5. Når brukeren har godkjent planen, opprett `lab/.build-state/<build-id>.json`
   med `"completedPhases": [1]` og en kort oppsummering i `"approvedPlan"`.
```

Legg disse punktene øverst og nederst i `phase-2-build.md`.

```markdown
0. Kjør `node lab/skills/feature-slice/scripts/verify-phase.mjs <build-id> 2`
   før du endrer kode. Stopp umiddelbart hvis skriptet returnerer feil.
```

```markdown
6. Oppdater `lab/.build-state/<build-id>.json` til `"completedPhases": [1, 2]`
   før du går videre til Fase 3.
```

Legg dette punktet øverst i `phase-3-verify.md`.

```markdown
0. Kjør `node lab/skills/feature-slice/scripts/verify-phase.mjs <build-id> 3`
   før du starter verifiseringen.
```

## Steg 5. Koble feature-slice sammen med proof-verify

Legg til ett siste punkt 5 nederst i `lab/skills/feature-slice/references/phase-3-verify.md`.

```markdown
5. Når alle tester i manifestet har bestått, kjør `proof-verify` ferdigheten
   (`prepare-diff.mjs`) og gjennomfør uavhengig kontroll før du foreslår commit.
```

Med den ene linjen har du bundet sammen planlegging, mekanisk fasesjekk, fokusert bygging, formatering, automatiske tester og uavhengig kontroll i en sammenhengende kjede.

## Steg 6. Test hele kjeden mot demo-app

Slett først den simulerte testfilen `lab/.build-state/add-task-api.json` fra Steg 3 slik at mappen er helt tom før testen.

Start en **ny chat** i rotmappen `agentic` og send denne bestillingen.

> Bruk `lab/skills/feature-slice` til å legge til støtte for å filtrere oppgaver på `done=true` eller `done=false` i `GET /api/tasks` i `demo-app`.

Følg med på at alle leddene i kjeden slår inn etter tur.

1. I Fase 1 foreslår agenten en kort plan og stopper for godkjenning.

![Fase 1 plan for filtrering på done i GET /api/tasks før godkjenning](/images/lab-7-phase-1-plan.jpg)

2. Så snart du godkjenner planen, oppretter agenten en JSON fil under `lab/.build-state/` med `"completedPhases": [1]`, kjører `verify-phase.mjs <build-id> 2`, bygger endringen og testene, og oppdaterer tilstandsfilen før Fase 3.

![Agenten oppretter filter-tasks-done.json, verifiserer Fase 2 og 3, og redigerer server.js og test.mjs](/images/lab-7-phase-2-state-gate.jpg)

3. Etter at formatering og tester består, starter agenten uavhengig kontroll via `proof-verify`.

![Uavhengig kontrollagent fra proof-verify startes automatisk i Fase 3](/images/lab-7-proof-verifier.png)

4. Til slutt får du en ferdig rapport med `PASS` fra både `verify-phase.mjs`, `npm test` og kontrollagenten.

![Verifisert resultat med PASS fra verify-phase.mjs, tester og uavhengig proof-verify kontroll](/images/lab-7-verified-pass.jpg)

Ta en titt inne i `lab/.build-state/`. Der ligger sporet agenten selv opprettet og oppdaterte underveis.

```json
{
  "buildId": "filter-tasks-done",
  "completedPhases": [1, 2, 3],
  "approvedPlan": "Legg til valgfri query parameter ?done=true|false på GET /api/tasks i demo-app/server.js, returner 400 ved ugyldig verdi, og legg til tester i demo-app/test.mjs."
}
```

Tenk deg hvordan dette fungerer på en travel studiedag. Du godkjenner Fase 1 før lunsj, lukker editoren, og åpner en helt ny chat på kvelden. Da leser den nye chatten denne filen, ser nøyaktig hva som ble avtalt og hvilke faser som er fullført, og bygger videre uten at du trenger å forklare bakgrunnen på nytt. I større prosjekter legger man gjerne `.build-state/` i `.gitignore` slik at den fungerer som lokalt minne mens man jobber.

### Hvorfor dukket det ikke opp noen filterknapper på nettsiden

Start gjerne serveren (`cd demo-app` og `npm start`) og se på `http://localhost:4000`. API endepunktet og testene er på plass, men grensesnittet ser helt likt ut som før!

Forskjellen ligger i hvordan du formulerte bestillingen. På slutten av Modul 3 bestilte du på **brukernivå** (*"Legg til mulighet for å markere en oppgave som ferdig"*), mens du nå bestilte smalt på **API nivå** (*"filtrere oppgaver på `done=true` eller `done=false` i `GET /api/tasks`"*). Fordi `feature-slice` holder agenten strengt til den godkjente planen, rørte den kun `server.js` og `test.mjs` uten å finne på ubedte endringer i `public/index.html`. Vil du ha grensesnittet med i samme runde, ser du det allerede i Fase 1 planen før agenten begynner å skrive kode.

## Utfordring. Gjør det selvgående inne i demo-app

Nå er det din tur til å koble dette sammen uten en ferdig klipp og lim oppskrift! Du skal flytte den oppgraderte `feature-slice` ferdigheten inn i `demo-app/.agents/skills/` og teste forskjellen med en bestilling på **brukernivå**.

1. Rull først tilbake kun API testen fra Steg 6 slik at `demo-app/` står tilbake på det commitede utgangspunktet ditt fra slutten av Modul 3.

```bash
git checkout -- demo-app
```

2. Kopier den oppdaterte `lab/skills/feature-slice` mappen inn i `demo-app/.agents/skills/` med `Copy-Item -Recurse -Force lab/skills/feature-slice demo-app/.agents/skills/` (PowerShell) eller `cp -r lab/skills/feature-slice demo-app/.agents/skills/` (Mac og Linux). Dette bygger videre på oppsettet fra [Sett opp ferdighetene i demo-app](/lessons/02-modul-2-proof-agent/04-sett-opp-i-demo-app) og [Selvgående byggeflyt i demo-app](/lessons/03-modul-3-data-forge/06-selvgaende-byggeflyt).

> **Lite hint.** Sjekk stiene på to steder i kopien under `demo-app/.agents/skills/feature-slice/`, både inne i `scripts/verify-phase.mjs` (slik at `path.resolve(".build-state", ...)` peker til `.build-state/` inne i `demo-app/` fremfor `lab/.build-state/`) og i de tre fasefilene under `references/` (som nå skal peke til `.agents/skills/...` og `.build-state/...`).

<details>
  <summary>Står du fast? Sjekk fasiten for stiene her</summary>
  <p>Disse endringene inne i <code>demo-app/.agents/skills/feature-slice/</code> gjør kopien helt uavhengig av <code>lab/</code>.</p>
  <ol>
    <li>I <code>SKILL.md</code> under <code>## Forutsetning</code> fjerner du referansen til <code>lab/manifests/</code> slik at den kun viser til <code>project.manifest.json</code></li>
    <li>I <code>scripts/verify-phase.mjs</code> endrer du <code>statePath</code> linjen til <code>const statePath = path.resolve(".build-state", `${buildId}.json`);</code></li>
    <li>I <code>references/phase-1-plan.md</code> fjerner du referansen til <code>lab/manifests/</code> i punkt 1, og lar punkt 5 peke til <code>.build-state/&lt;build-id&gt;.json</code></li>
    <li>I <code>references/phase-2-build.md</code> peker punkt 0 til <code>node .agents/skills/feature-slice/scripts/verify-phase.mjs &lt;build-id&gt; 2</code> og punkt 6 til <code>.build-state/&lt;build-id&gt;.json</code></li>
    <li>I <code>references/phase-3-verify.md</code> peker punkt 0 til <code>node .agents/skills/feature-slice/scripts/verify-phase.mjs &lt;build-id&gt; 3</code></li>
  </ol>
</details>

3. Åpne **`demo-app/` som eget workspace** i editoren, start en **helt ny chat**, og send denne brukerbestillingen uten å nevne verken `GET /api/tasks`, tilstandsfil, `verify-phase.mjs` eller faser.

> Legg til mulighet for å filtrere oppgaver på alle, aktive og ferdige.

Se på Fase 1 planen nå. Når du beskriver behovet fra brukerens ståsted, tar planen med både `server.js`, `test.mjs` og filterknapper i `public/index.html`, mens tilstandsfilen, `verify-phase.mjs` og `proof-verify` kjører i bakgrunnen.

![Fase 1 plan på brukernivå inkluderer nå både server.js, index.html og test.mjs](/images/lab-7-challenge-plan.jpg)

![Hele kjeden fullført med tilstandsfil, tester, UI oppdatering og uavhengig kontroll](/images/lab-7-challenge-done.jpg)

## Hva er egentlig vitsen med alt dette oppsettet

Jeg vet hva du kanskje tenker nå. *"Det er mye konfigurasjon, og det tar lang tid å sette opp for en så liten app. Hva er egentlig vitsen?"*

I en liten øvingsapp på et par hundre linjer er det helt naturlig å kjenne på det. Gevinsten merker du først når kodebasen vokser.

- **Du bygger verktøykassen en gang, og høster gevinsten hundre ganger.** Skriptene og malene tar du med deg fra prosjekt til prosjekt, mens hver nye funksjon etterpå bare krever en enkel setning.
- **Du fanger stille feil før de blir dyre.** I et prosjekt med innlogging, database og tjue filer er det fort gjort for en agent å ødelegge noe gammelt mens den bygger noe nytt. En rask plan, tester og uavhengig diff kontroll tar et halvt minutt ekstra nå, men sparer deg for en hel kveld med feilsøking før innlevering.
- **Kvaliteten slutter å avhenge av dagsformen.** Reglene bor i versjonskontroll fremfor i flyktige chatmeldinger, og gir samme resultat uansett hvem på gruppa som åpner neste chat.

> **Før du går til Lab 8.** Behold **`demo-app/` åpent som aktivt workspace** i editoren, slik at vi kan legge inn prosjektregler (`AGENTS.md`) og en lokal `Stop` hook rett i `demo-app/` i neste lab.
