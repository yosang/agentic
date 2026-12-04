---
title: "Fra lab til automatikk"
description: "Flytt project-init og feature-slice inn i demo-app/.agents/skills/, og test at agenten selv genererer manifest, lager plan, formaterer og tester fra en helt enkel bestilling."
order: 6
duration: "15 min"
kind: "lab"
---

## Fra manuelle kall til selvgående byggeflyt

I de siste leksjonene ba du agenten eksplisitt om å bruke `lab/skills/feature-slice` og kjørte `discover.mjs` manuelt for å se hvordan alle delene henger sammen. Nå gjør du det samme steget som på slutten av Modul 2, og flytter ferdighetene inn i `demo-app/.agents/skills/` slik at agenten finner ut av hele flyten på egen hånd.

## Steg 1 Kopier project-init og feature-slice inn i demo-app

Hvis du fullførte Modul 2, har du allerede mappen `demo-app/.agents/skills/` på plass. Kjør kommandoen for operativsystemet ditt fra roten av prosjektet for å kopiere over de to nye ferdighetene.

Windows PowerShell.

```powershell
Copy-Item -Recurse lab/skills/project-init demo-app/.agents/skills/project-init
Copy-Item -Recurse lab/skills/feature-slice demo-app/.agents/skills/feature-slice
```

Mac eller Linux.

```bash
cp -r lab/skills/project-init demo-app/.agents/skills/project-init
cp -r lab/skills/feature-slice demo-app/.agents/skills/feature-slice
```

Mangler du `demo-app/.agents/skills/` fordi du hoppet rett til Modul 3, oppretter du den først med `New-Item -ItemType Directory -Force demo-app/.agents/skills` (PowerShell) eller `mkdir -p demo-app/.agents/skills` (Mac/Linux).

Du trenger ikke å kopiere `lab/manifests/demo-app.manifest.json` over. Fordi `feature-slice/SKILL.md` sjekker om manifestet finnes før den starter, vil agenten selv kjøre `project-init` første gang og lage en fersk `demo-app/project.manifest.json` med riktige stier.

## Steg 2 Oppdater skriptstien i demo-app/.agents/skills/project-init/SKILL.md

Åpne kopien under `demo-app/.agents/skills/project-init/SKILL.md` og endre punkt 1 slik at den peker til skriptet og manifestet inne i `demo-app/`.

````markdown
1. Kjør skriptet mot prosjektmappen.

```bash
node .agents/skills/project-init/scripts/discover.mjs . project.manifest.json
```
````

## Steg 3 Send en helt enkel bestilling i en ny chat

Åpne `demo-app/` som aktivt workspace i editoren slik at agenten automatisk oppdager ferdighetene i `.agents/skills/`. Start en **helt ny chat** og send denne korte beskjeden, uten å nevne verken `feature-slice`, `project-init`, manifest, faser, Prettier eller tester.

> Legg til mulighet for å markere en oppgave som ferdig.

Se hva som skjer uten at du styrer prosessen.

1. Agenten oppdager selv `.agents/skills/feature-slice/SKILL.md` fordi beskrivelsen matcher en ny funksjon.
2. Under forutsetningen i `SKILL.md` ser den at `demo-app/project.manifest.json` ikke finnes ennå, kjører `project-init` (`discover.mjs`) på egen hånd og oppdager både `npm run format` og `npm test`.
3. Den laster kun `references/phase-1-plan.md`, foreslår en kort plan (for eksempel et `PATCH /api/tasks/:id` endepunkt med `404` når oppgaven mangler) og stopper før den rører en eneste fil.
4. Når du godkjenner planen, bygger den endepunktet og tester i Fase 2 med JSDoc og god lesbarhet, og kjører automatisk både `npm run format` og `npm test` i Fase 3.
5. Fordi tre filer inkludert kritiske `server.js` ble endret, kobler agenten til og med på `proof-verify` fra Modul 2 helt av seg selv, starter en uavhengig kontrollagent uten chathistorikk og leverer `### PASS` til slutt.

![Agenten bygger funksjonen, kjører tester og starter uavhengig Proof Agent automatisk helt til PASS](/images/feature-slice-auto-proof.jpg)

Legg spesielt merke til en detalj i skjermbildet over. I denne testen lå det fortsatt igjen en gammel feil fra Modul 2 (den utkommenterte `// return;` linjen etter `401` i `/api/admin/export`). Uten at noen ba om det, fanget testene og sikkerhetsreglene i `proof.json` opp feilen og fikk den rettet før kontrollagenten ga grønt lys. Slik ser det ut når arkitekturen fungerer akkurat som designet.

## Steg 4 Test den ferdige funksjonen i nettleseren

Legg merke til at agenten ikke bare la til `PATCH /api/tasks/:id` i `server.js`, den oppdaterte også `public/index.html` av seg selv med avkrysningsbokser og gjennomstreking i oppgavelisten.

Start serveren inne i `demo-app/` og åpne `http://localhost:4000` i nettleseren for å se det i aksjon.

```bash
npm start
```

> Viktig. Ikke åpne `public/index.html` med Live Server i editoren. Live Server starter bare statiske filer på en annen port uten backend, slik at `fetch("/api/tasks")` feiler og listen forblir tom. Kjør alltid `npm start` fra `demo-app/` slik at `server.js` serverer både HTML filen og API endepunktene på `http://localhost:4000`.

Klikk på en oppgave i nettleseren for å markere den som ferdig, og oppdater siden (`F5`) for å bekrefte at tilstanden faktisk er lagret på serveren. Stopp serveren med `Ctrl + C` når du er ferdig.

## Hva du har oppnådd i Modul 3

Nå ligger både uavhengig kontroll (`proof-verify`) fra Modul 2 og faseinndelt bygging (`project-init` og `feature-slice`) fra Modul 3 klare inne i `demo-app/.agents/skills/`. Du trenger ikke lenger skrive lange prompter som forklarer hvordan prosjektet skal planlegges, bygges, formateres og testes. Du beskriver bare funksjonen du ønsker.

I Modul 4 kobler vi alt sammen med en mekanisk tilstandsfil som hindrer at agenten hopper over faser, automatisk kjøring i GitHub Actions og faste regler i `AGENTS.md` og hooks.
