---
title: "Lab 1 Bygg ditt første sjekkskript"
description: "Komplett steg for steg øvelse der du oppretter din første SKILL.md mappe, skriver et sjekkskript i Node uten pakker, og fanger ekte feil i demo-app."
order: 4
duration: "35 min"
kind: "lab"
---

## Dette skal du bygge i denne øvelsen

Du skal lage en ferdighet kalt `copy-guard` inne i `lab/` mappen. Den skal bestå av to filer.

1. `lab/skills/copy-guard/SKILL.md` som forklarer agenten når og hvordan skriptet skal brukes.
2. `lab/skills/copy-guard/scripts/check-copy.mjs` som leser tekstfiler i en valgfri mappe og stopper med exit kode `1` hvis den finner tankestreker (`—`), midtpunkt (`·`) eller kolon i en overskrift.

Du trenger ikke installere en eneste npm pakke. Alt bruker innebygde moduler i Node.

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
  Deterministisk språksjekk for HTML, Markdown og UI tekst. Kjør alltid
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

function collectFiles(targetPath) {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    return [targetPath];
  }

  const results = [];
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const fullPath = path.join(targetPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath));
    } else if (ALLOWED_EXTENSIONS.has(path.extname(entry.name))) {
      results.push(fullPath);
    }
  }
  return results;
}

function checkFile(filePath) {
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  const findings = [];
  let inCodeBlock = false;

  lines.forEach((line, index) => {
    const lineNumber = index + 1;

    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      return;
    }
    if (inCodeBlock) return;

    if (line.includes("—") || line.includes("–")) {
      findings.push({ filePath, lineNumber, rule: "Inneholder tankestrek", text: line.trim() });
    }

    if (line.includes("·")) {
      findings.push({ filePath, lineNumber, rule: "Inneholder midtpunkt", text: line.trim() });
    }

    const isMarkdownHeading = /^#{1,6}\s+.*:/.test(line);
    const isHtmlHeading = /<h[1-6][^>]*>[^<]*:[^<]*<\/h[1-6]>/i.test(line);
    if (isMarkdownHeading || isHtmlHeading) {
      findings.push({ filePath, lineNumber, rule: "Kolon i overskrift", text: line.trim() });
    }
  });

  return findings;
}

const target = process.argv[2];
if (!target) {
  console.error("Bruk: node check-copy.mjs <fil-eller-mappe>");
  process.exit(2);
}

const files = collectFiles(path.resolve(target));
const allFindings = files.flatMap(checkFile);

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

Du har nå bygget din første skriptstøttede ferdighet på Nivå 3. Du kan bruke nøyaktig det samme skriptet på et hvilket som helst annet prosjekt ved bare å bytte ut `demo-app` med en annen mappesti.
