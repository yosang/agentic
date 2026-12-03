---
title: "Lab 4 Bygg din egen Proof Agent"
description: "Skriv et skript som pakker git diff og prosjektregler, og test en uavhengig kontrollagent som fanger en ekte sikkerhetsfeil i demo-app."
order: 5
duration: "45 min"
kind: "lab"
---

## Dette skal du bygge i denne øvelsen

Du skal bygge en gjenbrukbar **Proof Agent** ferdighet kalt `proof-verify` inne i `lab/`. Den består av tre filer som holder prosessen helt adskilt fra prosjektet du tester.

1. `lab/manifests/demo-app.proof.json` som holder terskler og sikkerhetsregler for `demo-app`.
2. `lab/skills/proof-verify/scripts/prepare-diff.mjs` som henter rå `git diff` og bygger en ferdig kontrollpakke.
3. `lab/skills/proof-verify/SKILL.md` med den faste instruksen til den uavhengige kontrollagenten.

Vi bruker JSON for manifestet i denne første øvelsen fordi Node kan lese JSON med `JSON.parse()` helt uten eksterne biblioteker.

Et fast sjekkskript som `copy-guard` er suverent på enkle regler som tankestreker og kolon, men et vanlig skript kan ikke forstå forretningslogikk eller sikkerhet. Det kan ikke vurdere om en ny rute mangler tilgangskontroll eller om en glemt `return;` krasjer serveren. Det er akkurat det gapet `proof-verify` dekker. Skriptet `prepare-diff.mjs` henter den rå sannheten fra Git sammen med prosjektets regler fra JSON filen, og en helt fersk kontrollagent bruker skjønn på diffen uten å bli påvirket av arbeideragentens forklaringer. Samme ferdighet fungerer på alle fremtidige prosjekter bare ved å bytte ut den lille JSON manifestfilen.

## Steg 1 Opprett mappene og prosjektfilteret

Kjør kommandoen for operativsystemet ditt fra roten av prosjektet.

Windows PowerShell.

```powershell
New-Item -ItemType Directory -Force lab/manifests, lab/skills/proof-verify/scripts
```

Mac eller Linux.

```bash
mkdir -p lab/manifests lab/skills/proof-verify/scripts
```

Opprett filen `lab/manifests/demo-app.proof.json` og lim inn innholdet under.

```json
{
  "project": "demo-app",
  "thresholds": {
    "minFilesChanged": 3,
    "alwaysVerify": ["server.js", "auth", ".env", "Dockerfile"]
  },
  "rules": [
    "Endepunktet /api/admin/export skal alltid kreve x-admin-token og svare 401 ved feil eller manglende token.",
    "Ingen nye ruter skal eksponere miljøvariabler eller hemmeligheter i JSON svar.",
    "Alle eksisterende tester i demo-app skal fortsatt bestå."
  ]
}
```

Legg merke til at selve `proof-verify` ferdigheten ikke vet at `demo-app` eksisterer. Når du senere vil bruke den på et eget skoleprosjekt eller arbeidsprosjekt, lager du bare en ny liten JSON fil med det prosjektets regler.

## Steg 2 Skriv skriptet som henter rå git diff

Opprett filen `lab/skills/proof-verify/scripts/prepare-diff.mjs` og lim inn koden under.

```javascript
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const targetRepo = process.argv[2] || ".";
const configPath = process.argv[3];

/**
 * Runs a git command inside the target folder and waits for the text output.
 * Uses execFileSync to return the result directly (no async needed in a CLI script)
 * and pass arguments as an array instead of a raw shell string.
 * @param {string[]} args
 * @returns {string}
 */
function runGit(args) {
    return execFileSync("git", args, {
        cwd: path.resolve(targetRepo),
        encoding: "utf8",
    }).trim();
}

/**
 * First stage (Get the diff)
 * Ask Git which files changed and grab the actual code diff
 */
const changedRaw = runGit(["diff", "--name-only"]);
const changedFiles = changedRaw ? changedRaw.split(/\r?\n/) : [];
const diffText = runGit(["diff"]);

if (changedFiles.length === 0) {
    console.log("Ingen ucommitede endringer funnet i arbeidsmappen.");
    process.exit(0);
}

/**
 * Second stage (Config)
 * Load the project's rules from the JSON file (or use basic defaults if none was passed)
 */
let config = {
    project: path.basename(path.resolve(targetRepo)),
    thresholds: { minFilesChanged: 3, alwaysVerify: [] },
    rules: [],
};

if (configPath && fs.existsSync(configPath)) {
    config = JSON.parse(fs.readFileSync(configPath, "utf8"));
}

// Mark review as required if enough files changed, or if any important file (like server.js) was touched
const sensitiveHits = changedFiles.filter((file) =>
    config.thresholds.alwaysVerify.some((pattern) => file.includes(pattern))
);

const shouldVerify =
    changedFiles.length >= config.thresholds.minFilesChanged || sensitiveHits.length > 0;

/**
 * Last stage (Output)
 * Print a clean report with only actual files, rules, and raw diff
 * (no fluff from the agent that wrote the code)
 */
console.log("# KONTROLLPAKKE FOR UAVHENGIG VERIFISERING");
console.log("");
console.log(`Prosjekt: ${config.project}`);
console.log(`Antall endrede filer: ${changedFiles.length}`);
console.log(`Kritiske treff: ${sensitiveHits.length > 0 ? sensitiveHits.join(", ") : "Ingen"}`);
console.log(`Anbefalt kontroll: ${shouldVerify ? "PÅKREVD" : "VALGFRI"}`);
console.log("");
console.log("## Endrede filer");

for (const file of changedFiles) {
    console.log(`- ${file}`);
}

if (config.rules.length > 0) {
    console.log("");
    console.log("## Regler som skal sjekkes");

    for (const rule of config.rules) {
        console.log(`- ${rule}`);
    }
}

console.log("");
console.log("## Faktisk git diff");
console.log("```diff");
console.log(diffText);
console.log("```");
```

### Hva dette skriptet løser

- `execFileSync("git", ["diff"])` kjører Git direkte uten at et skall tolker spesialtegn, og gir deg den rå sannheten fra disken.
- Skriptet regner automatisk ut om kontroll er `PÅKREVD` basert på antall endrede filer og sensitive filnavn fra manifestet.
- Utskriften er en ferdig kontrollpakke som du kan gi rett til en separat kontrollagent uten å kopiere inn chathistorikken fra byggingen.

## Steg 3 Skriv SKILL.md for kontrollagenten

Opprett filen `lab/skills/proof-verify/SKILL.md` og lim inn innholdet under.

```markdown
---
name: proof-verify
description: >-
  Uavhengig kontroll av kodeendringer etter Proof Agent mønsteret. Bruk alltid
  når tre eller flere filer er endret, når kritiske filer er rørt, eller når
  brukeren ber om uavhengig verifisering før commit.
---

# proof-verify

Agenten som skrev koden får aldri godkjenne sitt eget arbeid.

## Arbeidsflyt

1. Kjør `node lab/skills/proof-verify/scripts/prepare-diff.mjs <repo> <manifest>`
   for å hente rå `git diff` og prosjektets regler.
2. Start en separat subagent uten chathistorikk fra byggingen. Gi den kun den
   opprinnelige bestillingen og kontrollpakken fra steg 1.
3. Krev at kontrollagenten svarer med nøyaktig en overskrift øverst i svaret
   (`### PASS`, `### FAIL` eller `### PARTIAL`).

## Krav til kontrollagenten

- Ikke stol på arbeideragentens oppsummering.
- Hvert funn under `### FAIL` skal oppgi filnavn, linje fra diffen og konkret
  konsekvens.
- Hvis kjøretid eller tester ikke ble kjørt, bruk `### PARTIAL` i stedet for å
  gjette at alt virker.
```

### Hva de tre dommene betyr

| Dom | Betydning |
| :--- | :--- |
| `PASS` | Alt i bestillingen og reglene er oppfylt og bevist med eksakte linjer i diffen. Trygt å committe. |
| `FAIL` | Minst en konkret feil eller sikkerhetsmangel ble funnet med filnavn, linjenummer og konsekvens. Må rettes før commit. |
| `PARTIAL` | Koden i diffen ser riktig ut, men noe lot seg ikke bevise statisk (for eksempel at tester, database eller kjørende server ikke ble testet). Du avgjør selv om du vil teste manuelt før commit. |

## Steg 4 Test Proof Agent mot en bevisst feil i demo-app

For at `git diff` skal ha noe å sammenligne mot, må mappen være et Git prosjekt med minst en commit. Hvis du ikke har kjørt `git init` i denne mappen ennå, gjør du det nå.

```bash
git init
git add .
git commit -m "Initial commit for workshop"
```

Åpne nå `demo-app/server.js` og lag en bevisst sikkerhetsfeil i `/api/admin/export` ved å kommentere ut `if (token !== process.env.ADMIN_TOKEN)` sjekken. Lagre filen uten å committe.

Kjør nå skriptet ditt.

```bash
node lab/skills/proof-verify/scripts/prepare-diff.mjs . lab/manifests/demo-app.proof.json
```

Du skal se at skriptet automatisk markerer `Kritiske treff: demo-app/server.js` og `Anbefalt kontroll: PÅKREVD`, etterfulgt av reglene fra JSON filen og selve diffen.

Lim utskriften inn i en **helt ny chat** (eller be Antigravity om å sende den til en uavhengig subagent) med beskjeden *Kontroller denne diffen etter reglene i `lab/skills/proof-verify/SKILL.md`*. Kontrollagenten skal da umiddelbart svare `### FAIL` og peke rett på den manglende tokensjekken i `demo-app/server.js`.

Når testen har fanget feilen, ruller du tilbake testendringen med en kommando.

```bash
git checkout -- demo-app/server.js
```

## Gevinsten i en vanlig arbeidsdag

Tenk på `proof-verify` som en gratis seniorkollega som tar kodegjennomgang før du kjører `git commit`, men kun når endringen faktisk er stor eller kritisk nok til at det betyr noe.

Når ferdighetene ligger sammen i `.agents/skills/` i et prosjekt, utfyller de hverandre i tre steg.

1. Arbeideragenten bygger selve funksjonen innenfor rammene i `AGENTS.md` (og `clean-ui` hvis du rører grensesnittet) og kjører testene i prosjektet.
2. Hvis HTML eller Markdown ble endret, garanterer `copy-guard` (`check-copy.mjs`) mekanisk at ingen tankestreker, midtpunkt eller kolon i overskrifter slapp forbi.
3. Før commit sjekker `prepare-diff.mjs` hva som faktisk er endret. Rørte du bare en liten CSS fil eller en tekstlinje, svarer den `VALGFRI` med null friksjon. Endret du tre eller flere filer, eller rørte en kritisk fil som `server.js`, `auth` eller `.env`, blir kontroll `PÅKREVD`, og en helt separat kontrollagent uten arbeiderens chathistorikk leser kun den rå diffen mot reglene i `proof.json` og gir `PASS`, `FAIL` eller `PARTIAL`.

Resultatet er at du beholder full fart på ufarlige småendringer, samtidig som du har en uavhengig portvakt som fanger glemte `return;`, manglende tilgangssjekker og tause regresjoner før du pusher til `main`.
