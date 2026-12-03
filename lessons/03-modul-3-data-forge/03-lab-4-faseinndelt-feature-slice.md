---
title: "Lab 6 Faseinndelt bygging med feature-slice"
description: "Bygg en 3 fasers arbeidsflyt med egne filer i references/ per fase, og bruk den til å legge til en ny funksjon i demo-app."
order: 3
duration: "40 min"
kind: "lab"
---

## Dette skal du bygge i denne øvelsen

Nå skal du lage din første ekte flertrinns arbeidsflyt på Nivå 2 og 3. Du splitter oppskriften i tre små fasefiler under `references/` slik `forge-builder` gjør i Data Forge, fremfor å legge alt i en lang `SKILL.md`.

```text
lab/skills/feature-slice/
├── SKILL.md
└── references/
    ├── phase-1-plan.md
    ├── phase-2-build.md
    └── phase-3-verify.md
```

Hensikten er at agenten bare leser filen for den fasen den faktisk er i, og stopper for din godkjenning før den skriver kode.

## Steg 1 Opprett mappene

Windows PowerShell.

```powershell
New-Item -ItemType Directory -Force lab/skills/feature-slice/references
```

Mac eller Linux.

```bash
mkdir -p lab/skills/feature-slice/references
```

## Steg 2 Skriv de tre fasefilene i references

Opprett `lab/skills/feature-slice/references/phase-1-plan.md`.

```markdown
# Fase 1 Plan og rammer

Ikke rediger kode i denne fasen.

1. Les prosjektmanifestet (`project.manifest.json`) for å se rammeverk og
   testkommandoer.
2. Les kun de 2 til 3 filene som er direkte berørt av oppgaven.
3. Skriv en kort plan på maks 10 linjer med hvilke filer som skal endres,
   hvilken datamodell eller API kontrakt som legges til, og hvilke edge cases
   som må håndteres.
4. STOP og vent på at brukeren godkjenner planen før du går til Fase 2.
```

Opprett `lab/skills/feature-slice/references/phase-2-build.md`.

```markdown
# Fase 2 Smal vertikal skive

Bygg kun det som ble godkjent i Fase 1.

1. Hold endringen liten og fokusert (helst under 150 til 200 linjer).
2. Ikke refaktorer urelatert kode i samme steg.
3. Oppdater eller legg til minst en test som beviser at den nye funksjonen
   virker.
4. Gå direkte videre til Fase 3 når endringen er lagret på disk.
```

Opprett `lab/skills/feature-slice/references/phase-3-verify.md`.

```markdown
# Fase 3 Stabilisering og verifisering

1. Kjør alle tilgjengelige kommandoer fra `manifest.commands` (`test`,
   `typecheck`, `lint`, `build`). Hopp kun over kommandoer som er `null`.
2. Hvis en kommando feiler, rett feilen og kjør på nytt (maks 3 forsøk).
3. Slett eventuell midlertidig kode eller ubrukte variabler.
4. Rapporter nøyaktig hvilke filer som ble endret og hvilke kommandoer som
   bestod.
```

## Steg 3 Skriv hovedfilen SKILL.md

Opprett `lab/skills/feature-slice/SKILL.md`. Se hvor kort og ryddig den blir når detaljene bor i `references/`.

```markdown
---
name: feature-slice
description: >-
  Bygger en ny funksjon trinnvis i tre faser (plan, smal vertikal skive og
  verifisering) styrt av prosjektets manifest. Bruk når du skal legge til en
  ny funksjon, et nytt API endepunkt eller en ny UI komponent.
---

# feature-slice

Trinnvis bygging som holder kontekstbruken lav og hindrer at agenten skriver
feil kode før planen er godkjent.

## Forutsetning

Les prosjektets manifestfil før du starter. Hvis den ikke finnes, eller hvis
`package.json` eller `discover.mjs` er nyere enn manifestet, kjør
`project-init` (`discover.mjs`) først slik at manifestet alltid er oppdatert.

## Faser som lastes en om gangen

| Fase | Fil som skal leses | Stoppunkt |
| :--- | :--- | :--- |
| Fase 1 | `references/phase-1-plan.md` | Ja, vent på brukerens godkjenning |
| Fase 2 | `references/phase-2-build.md` | Nei, gå videre til Fase 3 |
| Fase 3 | `references/phase-3-verify.md` | Ja, presenter verifisert resultat |
```

## Steg 4 Prøv feature-slice på en ekte oppgave i demo-app

Pass på at øvingsprosjektet ditt er åpnet som aktivt workspace i editoren. Åpne en ny chat og send denne korte bestillingen.

> Bruk `lab/skills/feature-slice` til å legge til et `POST /api/tasks` endepunkt i `demo-app/server.js` som lar oss opprette en ny oppgave med `title` og returnerer `201 Created`, samt `400` hvis `title` mangler.

Legg merke til at du ikke engang trenger å nevne `demo-app.manifest.json` i meldingen. Når du står i riktig workspace, finner agenten selv `SKILL.md`, leser manifestet og laster *kun* `phase-1-plan.md` før den stopper for din godkjenning.

![Fase 1 plan fra feature-slice der agenten leser manifestet og stopper før kode skrives](/images/feature-slice-phase-1.jpg)

Observer hele løpet når du svarer *kjør på*.

1. Agenten stopper etter Fase 1 og viser en kort 10 linjers plan uten å ha rørt en eneste fil ennå.
2. Når du godkjenner planen, implementerer den kun endepunktet og legger til tester i `demo-app/test.mjs`.
3. I Fase 3 leser den `"test": "npm test"` fra manifestet, kjører testen automatisk og bekrefter grønt resultat.

Du har nå bygget din egen miniatyrutgave av Data Forge, helt uavhengig av hvilket prosjekt du jobber i.
