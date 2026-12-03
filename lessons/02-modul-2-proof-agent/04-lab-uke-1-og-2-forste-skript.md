---
title: "Lab 3 Bygg ditt første sjekkskript"
description: "Nå lager vi en ny SKILL.md mappe kalt copy-guard, kobler på et fast sjekkskript i Node uten pakker, og fanger ekte feil i demo-app."
order: 4
duration: "35 min"
kind: "lab"
---

## Dette skal du bygge i denne øvelsen

Du skal lage en ferdighet kalt `copy-guard` inne i `lab/` mappen. Den skal bestå av to filer.

1. `lab/skills/copy-guard/SKILL.md` som forklarer agenten når og hvordan skriptet skal brukes.
2. `lab/skills/copy-guard/scripts/check-copy.mjs` som leser tekstfiler i en valgfri mappe og stopper med exit kode `1` hvis den finner tankestreker (`—`), midtpunkt (`·`) eller kolon i en overskrift.

Du trenger ikke installere en eneste npm pakke. Alt bruker innebygde moduler i Node. På fagspråket kalles slike skript *deterministiske* fordi samme fil alltid gir nøyaktig samme svar uten gjetting.

I Lab 2 la vi reglene mot tankestreker og midtpunkt inn som ren tekst i `clean-ui/SKILL.md`. Det hjelper godt, men så snart et prosjekt vokser kan en språkmodell fortsatt glippe og overse en enkelt linje. Et lite Node skript som `check-copy.mjs` koster derimot null tokens, kjører på et tidels sekund, og returnerer kun ren fakta. Finner den en feil får du exit kode `1`, og er alt rent får du `0`, uten rom for gjetting eller at agenten sier *"min feil, her overså jeg en liten linje, fikser det nå."*

## Steg 1 Opprett mappene

Kjør kommandoen under i terminalen fra roten av dette prosjektet.

På Windows PowerShell bruker du denne kommandoen.

```powershell
New-Item -ItemType Directory -Force lab/skills/copy-guard/scripts
```

På Mac eller Linux bruker du denne kommandoen.

```bash
mkdir -p lab/skills/copy-guard/scripts
```

## Steg 2 Skriv SKILL.md med tydelig YAML utløser

Opprett filen `lab/skills/copy-guard/SKILL.md` og lim inn innholdet under.

````markdown
---
name: copy-guard
description: >-
  Mekanisk språksjekk for HTML, Markdown og UI tekst. Kjør alltid
  etter redigering av tekstfiler for å fange tankestreker, midtpunkt og
  kolon i overskrifter med eksakt linjenummer.
---

# copy-guard

Språkmodeller skriver ofte tankestreker, midtpunkt og kolon i overskrifter
selv når de får beskjed om å la være. Denne ferdigheten overlater selve
kontrollen til et skript i stedet for gjetting.

## Når du skal kjøre sjekken

Kjør skriptet etter enhver endring i `.html`, `.md`, `.ts`, `.tsx` eller `.js`
filer før du melder deg ferdig.

## Kommando

```bash
node lab/skills/copy-guard/scripts/check-copy.mjs <mappe-eller-fil>
```

## Hva du gjør ved feil

- Exit kode `0` betyr null funn. Du kan gå videre.
- Exit kode `1` lister hver feil med filsti og linjenummer. Rett alle linjene
  og kjør skriptet på nytt til det returnerer `0`.
````

Legg merke til to viktige grep her. YAML feltet `description` sier både *hva* ferdigheten gjør og *når* den skal kjøres, og hele filen er under 40 linjer.

## Steg 3 Skriv selve skriptet i Node

Opprett filen `lab/skills/copy-guard/scripts/check-copy.mjs` og lim inn koden under. Rett etter kodeblokken forklares hver del av koden.

```javascript
import fs from "node:fs";
import path from "node:path";

const ALLOWED_EXTENSIONS = new Set([".md", ".html", ".txt"]);
const IGNORED_DIRS = new Set(["node_modules", ".git", ".next"]);

/**
 * Handles file discovery. Turns a single file or folder tree into an array
 * of relevant files to check, skipping node_modules, .git, and .next.
 * @param {string} targetPath
 * @returns {string[]} Array of file paths to check
 */
function collectFiles(targetPath) {
    const stat = fs.statSync(targetPath);

    if (stat.isFile()) {
        return [targetPath];
    }

    const results = [];

    for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
        if (IGNORED_DIRS.has(entry.name)) continue;

        const fullPath = path.join(targetPath, entry.name);

        // Recurse into subfolders so nested files are included regardless of depth
        if (entry.isDirectory()) {
            results.push(...collectFiles(fullPath));
        } else if (ALLOWED_EXTENSIONS.has(path.extname(entry.name))) {
            results.push(fullPath);
        }
    }

    return results;
}

/**
 * Handles validation for a single file and returns an array of findings.
 * @param {string} filePath
 * @returns {Array<{ filePath: string, lineNumber: number, rule: string, text: string }>}
 */
function checkFile(filePath) {
    // Handle both Windows (CRLF) and Mac/Linux (LF) line endings
    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
    const findings = [];

    let inCodeBlock = false;

    lines.forEach((line, index) => {
        const lineNumber = index + 1;

        // Skip fenced code blocks in Markdown so real code examples are not flagged
        if (line.trim().startsWith("```")) {
            inCodeBlock = !inCodeBlock;
            return;
        }

        if (inCodeBlock) return;

        // Flag em dash (—) and en dash (–), not regular hyphens (-)
        if (line.includes("—") || line.includes("–")) {
            findings.push({ filePath, lineNumber, rule: "Inneholder tankestrek", text: line.trim() });
        }

        // Flag middot (·), not regular periods (.)
        if (line.includes("·")) {
            findings.push({ filePath, lineNumber, rule: "Inneholder midtpunkt", text: line.trim() });
        }

        // Match colons inside Markdown (# Heading:) or HTML (<h1>Heading:</h1>) headings
        const isMarkdownHeading = /^#{1,6}\s+.*:/.test(line);
        const isHtmlHeading = /<h[1-6][^>]*>[^<]*:[^<]*<\/h[1-6]>/i.test(line);

        if (isMarkdownHeading || isHtmlHeading) {
            findings.push({ filePath, lineNumber, rule: "Kolon i overskrift", text: line.trim() });
        }
    });

    return findings;
}

/**
 * CLI entrypoint. Reads the target path from process.argv, connects discovery
 * to validation, prints a report, and exits with 0 (clean), 1 (findings), or 2 (missing argument).
 */
const target = process.argv[2];

if (!target) {
    console.error("Bruk: node check-copy.mjs <fil-eller-mappe>");
    process.exit(2);
}

const files = collectFiles(path.resolve(target));

// Flatten per-file finding arrays into a single list
const allFindings = files.flatMap(checkFile);

// Exit 1 lets CI pipelines and coding agents detect failure reliably
if (allFindings.length > 0) {
    for (const item of allFindings) {
        console.log(`${item.filePath}:${item.lineNumber} [${item.rule}] ${item.text}`);
    }
    console.error(`\nFant ${allFindings.length} regelbrudd.`);
    process.exit(1);
}

console.log(`OK Sjekket ${files.length} filer uten funn.`);
process.exit(0);
```

### Slik fungerer koden linje for linje

- `process.argv[2]` henter det første argumentet du skriver etter skriptnavnet i terminalen (for eksempel `demo-app`).
- `collectFiles()` bruker `fs.readdirSync(..., { withFileTypes: true })` til å gå gjennom mappen rekursivt, hoppe over `node_modules` og `.git`, og kun plukke ut tekstfiler.
- `inCodeBlock` slår av sjekken mellom triple backticks i Markdown filer slik at ekte kodeeksempler ikke gir falske alarmer.
- `process.exit(1)` er nøkkelen i all automatisering. Når et skript avslutter med `1`, vet både en KI agent og GitHub Actions umiddelbart at sjekken feilet. Exit kode `0` betyr grønt lys.

## Steg 4 Test skriptet mot demo-app

Kjør skriptet ditt mot øvingsprosjektet `demo-app/`.

```bash
node lab/skills/copy-guard/scripts/check-copy.mjs demo-app
```

Fordi `demo-app/public/index.html` har tre innebygde feil, skal du se nøyaktig tre treff i terminalen.

```text
...\demo-app\public\index.html:10 [Kolon i overskrift] <h1>Status: Mine oppgaver</h1>
...\demo-app\public\index.html:11 [Inneholder tankestrek] <p>En enkel demo — laget for å teste skriptsjekker i workshopen.</p>
...\demo-app\public\index.html:12 [Inneholder midtpunkt] <p>Frontend · Backend · Test</p>

Fant 3 regelbrudd.
```

## Steg 5 Rett feilene og verifiser grønt resultat

Åpne `demo-app/public/index.html` og rett de tre linjene slik at de blir ren, naturlig tekst.

```html
<h1>Mine oppgaver</h1>
<p>En enkel demo laget for å teste skriptsjekker i workshopen.</p>
<p>Frontend, backend og test</p>
```

Kjør kommandoen på nytt.

```bash
node lab/skills/copy-guard/scripts/check-copy.mjs demo-app
```

Nå skal terminalen svare med rent resultat.

```text
OK Sjekket 2 filer uten funn.
```

Du kan bruke nøyaktig det samme skriptet på et hvilket som helst annet prosjekt ved bare å bytte ut `demo-app` med en annen mappesti.

## Slik samarbeider flere ferdigheter

Når du etter hvert har flere ferdigheter liggende i `.agents/skills/` (for eksempel både `clean-ui` fra Lab 2 og `copy-guard` fra denne labben), er agenten ikke begrenset til en om gangen. Den velger ut fra hva oppgaven din treffer i `description`.

- Ber du om å bygge eller rydde opp en nettside, treffer begge. Agenten bruker `clean-ui` for design, kort og luft, og kjører `copy-guard` (`check-copy.mjs`) til slutt for å garantere null tankestreker, midtpunkt eller kolon i overskrifter. Hvis agenten glipper på `clean-ui` (fordi reglene der er ren tekst), fungerer den mekaniske sjekken i `copy-guard` som et sikkerhetsnett som garanterer et konkret resultat.
- Ber du derimot om å oppdatere `README.md` eller en Markdown leksjon, treffer kun `copy-guard`, og `clean-ui` åpnes ikke i det hele tatt.

En god vane i egne prosjekter er å gi hver ferdighet en tydelig jobb uten overlapp (design og CSS i `clean-ui`, språkregler og skript i `copy-guard`) slik at de utfyller hverandre rent.
