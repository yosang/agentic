---
title: "Lab 4 Bygg prosjektskanneren project-init"
description: "Skriv et skript som skanner et vilkårlig Node prosjekt og automatisk genererer project.manifest.json, akkurat som forge-init i Data Forge."
order: 2
duration: "35 min"
kind: "lab"
---

## Dette skal du bygge i denne øvelsen

I Data Forge slipper utvikleren å skrive hele prosjektmanifestet for hånd. Ferdigheten `forge-init` undersøker kodebasen og genererer manifestet automatisk.

Nå skal du bygge din egen generiske utgave kalt `project-init` inne i `lab/skills/project-init/`. Den skal fungere mot `demo-app/` og mot et hvilket som helst annet JavaScript eller TypeScript prosjekt du peker den mot senere.

## Steg 1 Opprett mappene

Windows PowerShell.

```powershell
New-Item -ItemType Directory -Force lab/skills/project-init/scripts
```

Mac eller Linux.

```bash
mkdir -p lab/skills/project-init/scripts
```

## Steg 2 Skriv skannerskriptet i Node

Opprett filen `lab/skills/project-init/scripts/discover.mjs` og lim inn koden under.

```javascript
import fs from "node:fs";
import path from "node:path";

/**
 * First stage (Input)
 * Check that a project folder was passed and that it actually has a package.json
 */
const targetDir = process.argv[2];

if (!targetDir) {
    console.error("Bruk: node discover.mjs <prosjektmappe> [output-fil]");
    process.exit(2);
}

const root = path.resolve(targetDir);
const pkgPath = path.join(root, "package.json");

if (!fs.existsSync(pkgPath)) {
    console.error(`Fant ingen package.json i ${root}`);
    process.exit(1);
}

/**
 * Second stage (Inspect)
 * Read scripts, dependencies, top-level files, framework, and language from disk
 */
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
const scripts = pkg.scripts || {};
const deps = {
    ...(pkg.dependencies || {}),
    ...(pkg.devDependencies || {}),
};

const topEntries = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((e) => !["node_modules", ".git", ".next"].includes(e.name))
    .map((e) => (e.isDirectory() ? `${e.name}/` : e.name))
    .sort();

const framework = deps.next
    ? "nextjs"
    : deps.react
        ? "react"
        : deps.express
            ? "express"
            : "node-builtin";

const language = fs.existsSync(path.join(root, "tsconfig.json")) ? "typescript" : "javascript";

/**
 * Third stage (Build)
 * Any missing npm script is set to null so agents never guess a command that does not exist
 */
const manifest = {
    manifestVersion: "1.0",
    project: {
        name: pkg.name || path.basename(root),
        rootDir: targetDir,
        language,
        framework,
    },
    commands: {
        dev: scripts.dev ? "npm run dev" : null,
        build: scripts.build ? "npm run build" : null,
        test: scripts.test ? "npm test" : null,
        typecheck: scripts.typecheck ? "npm run typecheck" : null,
        lint: scripts.lint ? "npm run lint" : null,
    },
    structure: topEntries,
};

/**
 * Last stage (Output)
 * Save to disk if an output path was passed as the second argument, otherwise print to the terminal
 */
const outputPath = process.argv[3];
const json = JSON.stringify(manifest, null, 2);

if (outputPath) {
    fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
    fs.writeFileSync(path.resolve(outputPath), `${json}\n`, "utf8");
    console.log(`Skrev manifest til ${outputPath}`);
} else {
    console.log(json);
}
```

### Hvorfor dette mønsteret er så nyttig

- Hvis en kommando (som `typecheck` eller `lint`) ikke finnes i `package.json`, setter skriptet verdien til `null` fremfor å gjette. Det følger Data Forge prinsippet om å markere manglende felt tydelig.
- Skriptet kan skrive rett til terminalen eller lagre manifestet til en fil når du sender med et andre argument.

## Steg 3 Skriv SKILL.md for project-init

Opprett filen `lab/skills/project-init/SKILL.md` og lim inn innholdet under.

````markdown
---
name: project-init
description: >-
  Kartlegger et JavaScript eller TypeScript prosjekt og genererer et ferdig
  prosjektmanifest (project.manifest.json) med kommandoer, rammeverk og
  mappestruktur. Kjør når du starter på et nytt prosjekt eller når manifestet
  mangler eller er utdatert.
---

# project-init

Genererer et nøytralt prosjektmanifest slik at andre ferdigheter slipper å
gjette rammeverk, mappestruktur eller testkommandoer.

## Slik kjører du ferdigheten

1. Kjør skriptet mot prosjektmappen.

```bash
node lab/skills/project-init/scripts/discover.mjs <prosjektmappe> lab/manifests/<navn>.manifest.json
```

2. Les den genererte filen og vis et kort sammendrag til brukeren.
3. Spør kun om verdier skriptet ikke kan oppdage selv, for eksempel hvilke
   filer som er sikkerhetskritiske.
````

## Steg 4 Test project-init mot både demo-app og selve kursappen

Kjør først skriptet mot `demo-app/`.

```bash
node lab/skills/project-init/scripts/discover.mjs demo-app lab/manifests/demo-app.manifest.json
```

Åpne `lab/manifests/demo-app.manifest.json`. Den skal inneholde følgende.

```json
{
  "manifestVersion": "1.0",
  "project": {
    "name": "workshop-demo-app",
    "rootDir": "demo-app",
    "language": "javascript",
    "framework": "node-builtin"
  },
  "commands": {
    "dev": null,
    "build": null,
    "test": "npm test",
    "typecheck": null,
    "lint": null
  },
  "structure": [
    "README.md",
    "package.json",
    "public/",
    "server.js",
    "test.mjs"
  ]
}
```

Test deretter nøyaktig det samme skriptet mot roten av selve kursappen (`.`) uten å lagre til fil.

```bash
node lab/skills/project-init/scripts/discover.mjs .
```

Legg merke til at skriptet automatisk oppdager `"language": "typescript"`, `"framework": "nextjs"` og alle fire skriptene i `package.json`. Samme verktøy, to helt ulike prosjekter, null manuell endring.
