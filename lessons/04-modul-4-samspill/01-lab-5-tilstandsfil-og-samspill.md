---
title: "Lab 7 Tilstandsfil"
description: "Bygg en mekanisk fasesjekk med tilstandsfil (verify-phase.mjs), og koble feature-slice sammen med proof-verify."
order: 1
duration: "35 min"
kind: "lab"
---

## Hvorfor mekanisk fasesjekk slår gode intensjoner

Når du jobber på en større oppgave over flere dager, er det lett å åpne en ny chat og be agenten fortsette der du slapp. Uten en tilstandsfil på disk må modellen enten gjette hva som ble gjort, eller lese hele prosjektet på nytt.

I **Data Forge** løses dette med en enkel JSON fil under `.build-state/` og et lite sjekkskript som nekter Fase 2 å starte hvis Fase 1 ikke er registrert som fullført. Her bygger du din egen kompakte utgave i Node (`verify-phase.mjs`).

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

## Steg 4 Koble tilstandsfilen inn i feature-slice

Skriptet virker nå når du kjører det selv, men i praksis vil du at agenten skal opprette tilstandsfilen og kjøre `verify-phase.mjs` helt av seg selv mellom fasene. Legg derfor inn disse korte instruksjonene i fasefilene under `lab/skills/feature-slice/references/`.

Nederst i `phase-1-plan.md` (etter punkt 4):

```markdown
5. Når brukeren har godkjent planen, opprett `lab/.build-state/<build-id>.json`
   med `"completedPhases": [1]` og en kort oppsummering i `"approvedPlan"`.
```

Øverst og nederst i `phase-2-build.md`:

```markdown
0. Kjør `node lab/skills/feature-slice/scripts/verify-phase.mjs <build-id> 2`
   før du endrer kode. Stopp umiddelbart hvis skriptet returnerer feil.
```

```markdown
6. Oppdater `lab/.build-state/<build-id>.json` til `"completedPhases": [1, 2]`
   før du går videre til Fase 3.
```

Øverst i `phase-3-verify.md`:

```markdown
0. Kjør `node lab/skills/feature-slice/scripts/verify-phase.mjs <build-id> 3`
   før du starter verifiseringen.
```

## Steg 5 Koble feature-slice sammen med proof-verify

Nå har du alle delene som trengs for å kjøre hele sløyfen fra Data Forge og Proof Agent samlet. Legg til ett ekstra punkt nederst i `lab/skills/feature-slice/references/phase-3-verify.md`.

```markdown
5. Når alle tester i manifestet har bestått, kjør `proof-verify` ferdigheten
   (`prepare-diff.mjs`) og start en uavhengig kontrollagent før du foreslår commit.
```

Med den ene linjen har du koblet sammen planlegging, mekanisk fasesjekk, smal bygging, automatisk testkjøring og uavhengig kontroll i en sammenhengende kjede.

## Steg 6 Test hele kjeden mot demo-app

Slett først den simulerte testfilen `lab/.build-state/add-task-api.json` fra Steg 3, slik at mappen er ren og du tydelig ser at agenten oppretter en ny tilstandsfil på egen hånd.

Før du flytter noe over i `demo-app/`, test at hele kjeden faktisk virker fra roten av prosjektet. Start en ny chat i roten av repoet og be agenten bruke den oppdaterte `feature-slice` ferdigheten.

> Bruk `lab/skills/feature-slice` til å legge til støtte for å filtrere oppgaver på `done=true` eller `done=false` i `GET /api/tasks` i `demo-app`

Følg med på at alle leddene i kjeden slår inn av seg selv.

1. I Fase 1 foreslår agenten en kort plan og stopper for godkjenning.

![Fase 1 plan for filtrering på done i GET /api/tasks før godkjenning](/images/lab-7-phase-1-plan.jpg)

2. Så snart du godkjenner planen, oppretter agenten en ny JSON fil under `lab/.build-state/` med `"completedPhases": [1]`, kjører `verify-phase.mjs <build-id> 2`, bygger endringen og testene, og oppdaterer tilstandsfilen før Fase 3.

![Agenten oppretter filter-tasks-done.json, verifiserer Fase 2 og 3, og redigerer server.js og test.mjs](/images/lab-7-phase-2-state-gate.jpg)

3. Etter at formatering og tester består, starter agenten automatisk en uavhengig kontrollagent via `proof-verify`.

![Uavhengig kontrollagent fra proof-verify startes automatisk i Fase 3](/images/lab-7-proof-verifier.png)

4. Til slutt får du en komplett, verifisert oppsummering med `PASS` fra både `verify-phase.mjs`, `npm test` og den uavhengige kontrollagenten.

![Verifisert resultat med PASS fra verify-phase.mjs, tester og uavhengig proof-verify kontroll](/images/lab-7-verified-pass.jpg)

Ta gjerne en rask titt på sporet agenten la igjen inne i `lab/.build-state/`. Der skal det nå ligge en ny `.json` fil som ser omtrent slik ut.

```json
{
  "buildId": "filter-tasks-done",
  "completedPhases": [1, 2, 3],
  "approvedPlan": "Legg til valgfri query-parameter ?done=true|false på GET /api/tasks i demo-app/server.js, returner 400 ved ugyldig verdi, og legg til tester i demo-app/test.mjs."
}
```

Denne filen ble opprettet og oppdatert av agenten selv underveis, og brukt som grunnlag for fasesjekken mellom hvert steg. Tenk deg en vanlig hverdag i editoren: du planlegger og godkjenner Fase 1 på formiddagen, kaster chatten og åpner en ny chat på ettermiddagen. Da leser den nye chatten denne filen, ser både den godkjente planen og hvilke faser som er fullført, og kan fortsette rett der du slapp uten at du må forklare alt på nytt. Starter du i stedet på en ny funksjon, får den sin egen fil i `.build-state/`.

I større prosjekter legger man vanligvis `.build-state/` i `.gitignore` slik at filene kun fungerer som lokalt arbeidsminne underveis (og kan ryddes når oppgaven er ferdig), mens den varige historikken ligger i Git committene eller i en kompakt beslutningslogg slik du skal bygge i Modul 5.

### Manuell kontroll før du går videre

Ta alltid en rask menneskelig kontroll selv når alle automatiske sjekker viser `PASS`. Åpne `demo-app/server.js` og `demo-app/test.mjs` og se hvor den nye koden havnet, og start gjerne serveren (`npm start` inne i `demo-app/`) for å titte på nettsiden på `http://localhost:4000`.

Koden og testene ligger der, og alt består. **Men hvorfor er det ikke noe nytt i grensesnittet?**

Sist gang du testet `feature-slice` i Modul 3, oppdaterte agenten `public/index.html` helt av seg selv. Forskjellen ligger i selve bestillingen. I Modul 3 ba du på **brukernivå** ("Legg til mulighet for å markere en oppgave som ferdig"), mens du her ba presist på **API nivå** ("filtrere oppgaver på `done=true` eller `done=false` i `GET /api/tasks`"). Fordi `feature-slice` holder agenten strengt til planen som ble godkjent i Fase 1, rørte den kun `server.js` og `test.mjs` uten å finne på ekstra endringer i `public/index.html`. Hvis du ønsker endringer i grensesnittet også, er Fase 1 stoppunktet det perfekte stedet å fange det opp før en eneste kodelinje skrives.

## Utfordring Gjør det selvgående i demo-app

I *Fra lab til automatikk* i Modul 3 flyttet du ferdighetene inn i `demo-app/.agents/skills/` slik at agenten fant ut av hele flyten på egen hånd uten at du måtte nevne verken faser eller skript. Nå skal du gjøre det samme med den oppdaterte `feature-slice` ferdigheten, og samtidig teste forskjellen mellom en API bestilling og en brukerbestilling.

1. Rull først tilbake testendringene i `demo-app/` slik at du starter med blanke ark.

```bash
git checkout -- demo-app
```

2. Gjør `demo-app/` klar for selvstendig automatisering med den nye tilstandsfilen og `verify-phase.mjs`. Dette forutsetter at du allerede har satt opp `proof-verify` og `project-init` inne i `demo-app/.agents/skills/`. Hoppet du over det tidligere, finner du oppsettet i [Fra lab til automatikk i Modul 2](/lessons/02-modul-2-proof-agent/06-fra-lab-til-automatikk) og [Fra lab til automatikk i Modul 3](/lessons/03-modul-3-data-forge/06-fra-lab-til-automatikk).

> Lite hint. Start med å kopiere den oppdaterte `lab/skills/feature-slice/` over til `demo-app/.agents/skills/feature-slice/`. Sjekk deretter stiene to steder: inne i kopien av `verify-phase.mjs` (hvor skal `.build-state/` ligge inne i `demo-app/`?) og i fasefilene under `references/` (som nå bør peke til `.agents/skills/...` og `.build-state/...` i stedet for `lab/...`).

3. Start en **helt ny chat**, rett bestillingen mot `demo-app` og vri den fra API nivå til **brukernivå**, uten å nevne verken `GET /api/tasks`, tilstandsfil, `verify-phase.mjs` eller faser. (Vil du at editoren skal laste `.agents/` automatisk helt fra start uten at agenten må lese seg ned i undermappen, åpner du `demo-app/` som eget workspace.)

> I demo-app, legg til mulighet for å filtrere oppgaver på alle, aktive og ferdige.

Se forskjellen i Fase 1 planen denne gangen. Nå som du beskriver behovet fra brukerens ståsted, skal agenten foreslå endringer i både `server.js`, `test.mjs` og `public/index.html`, samtidig som tilstandsfilen, `verify-phase.mjs` og `proof-verify` kjører helt av seg selv.

![Fase 1 plan på brukernivå inkluderer nå både server.js, index.html og test.mjs](/images/lab-7-challenge-plan.jpg)

![Hele kjeden fullført med tilstandsfil, tester, UI oppdatering og uavhengig kontroll](/images/lab-7-challenge-done.jpg)

## Hva er egentlig vitsen med alt dette oppsettet

Jeg vet hva du kanskje tenker nå: *"Det er mye konfigurasjon, og det tar for lang tid å sette opp for noe så lite. Hva er egentlig vitsen?"*

I en liten demo-app på et par hundre linjer er det helt naturlig å føle det slik. Forskjellen merker du først når prosjektet vokser:

- **Du setter det opp en gang, og høster gevinsten hundre ganger.** Selve mappene og skriptene lager du en gang (eller tar med deg fra prosjekt til prosjekt), mens hver nye funksjon etterpå bare krever en enkel setning.
- **Du fanger stille feil før de blir dyre.** I et ekte prosjekt med innlogging, database og titalls filer er det lett for en agent å ødelegge noe annet mens den fikser en ting. En godkjent plan, automatiske tester og en uavhengig kontrollagent bruker et halvt minutt ekstra nå, men sparer deg for timer med feilsøking senere.
- **Kvaliteten slutter å avhenge av dagsformen.** Når reglene ligger i små filer og mekaniske skript i stedet for i lange chatmeldinger, får du den samme tryggheten uansett hvor stor oppgaven er, hvilken modell du bruker, eller hvem på teamet som åpner neste chat.
