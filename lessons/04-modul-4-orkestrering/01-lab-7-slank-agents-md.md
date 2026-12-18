---
title: "Lab 7. Slank AGENTS.md og faste rammer"
description: "Sett opp en kort AGENTS.md på Nivå 2, legg til .prettierignore, koble proof-verify inn i Fase 3 av feature-slice, og test hele kjeden med en ny chat."
order: 1
duration: "20 min"
kind: "lab"
---

## Hvorfor ny chat og slanke regler slår tunge tilstandsfiler

Husker du hva som skjedde i *Manuell verifisering* i Modul 3 da du ba om duplikatsjekk i samme chat? Agenten hoppet rett forbi Fase 1 fordi setningen `STOPP og vent på godkjenning` bare var myk tekst i en lang samtale.

I større oppsett som **Data Forge** finnes det mekanismer for å lagre tilstandsfiler på disk mellom økter. I vanlig hverdagsutvikling gir det derimot mye mindre friksjon og minst like god kontroll å holde seg til tre enkle vaner:

1. **Start en ny, ren chat for hver oppgave.** Konteksten starter blank uten gammel støy fra forrige runde.
2. **Hold en slank `AGENTS.md` under 20 linjer (Nivå 2).** Den leses automatisk i hver eneste samtale og låser de få reglene og kommandoene som alltid gjelder.
3. **La mekaniske hooks og CI gjøre resten (Nivå 3).** Det bygger du i Lab 8 og Lab 9.

En god `AGENTS.md` gjentar ikke innholdet i `SKILL.md` filene dine. Den slår bare fast hva som alltid gjelder i akkurat denne kodebasen, og peker kort til sjekkene som skal kjøres.

> **Aktivt workspace.** Behold **`demo-app/` åpent som eget workspace** fra slutten av Modul 3 (åpne `demo-app/` med `File` og `Open Folder` hvis du ikke allerede står der). Agentverktøy laster kun `AGENTS.md`, `.agents/` og hooks fra det åpne workspacet og oppover, aldri nedover i undermapper.

## Steg 1. Skriv en slank AGENTS.md på Nivå 2

Opprett filen `AGENTS.md` rett inne i `demo-app/` og lim inn innholdet under.

```markdown
# Prosjektregler for demo-app

Dette er en kompakt oppgaveapp i Node.js med innebygd HTTP server.

## Faste krav

- Endepunktet `/api/admin/export` skal alltid kreve gyldig `x-admin-token` og svare `401` ellers.
- Hold selve serverkoden fri for eksterne pakker i `dependencies`. Behold kun utviklerverktøy under `devDependencies`, og installer ikke nye uten godkjenning.

## Obligatoriske sjekker før commit

- Kjør `npm run format` og `npm test`.
```

Hele filen er under 15 linjer. Du la kanskje merke til at `copy-guard` *ikke* står i denne listen. Vi brukte `copy-guard` i Modul 2 som en enkel første øvelse i exit koder, men på ekte prosjekter kobler du de faste portene rett på prosjektets faktiske tester, formatering, linter og typesjekk.

## Steg 2. Legg til .prettierignore i demo-app

Før du lar Prettier sjekke hele mappen automatisk i hooks og CI, bør du fortelle den hvilke mapper og genererte filer den skal hoppe over. Opprett `demo-app/.prettierignore` og lim inn innholdet under.

```text
node_modules/
data/
package-lock.json
```

Da slipper du at Prettier kaster bort tid på `node_modules/`, lager støy i `package-lock.json`, eller endrer lokale datafiler i `data/` som vi legger til i Modul 5.

## Steg 3. Koble proof-verify inn i Fase 3 av feature-slice

Åpne `.agents/skills/feature-slice/references/phase-3-verify.md` inne i `demo-app/` og sørg for at Fase 3 automatisk ber om uavhengig kontroll når kritiske filer eller flere filer er endret.

```markdown
# Fase 3. Stabilisering og verifisering

1. Kjør alle tilgjengelige kommandoer fra `manifest.commands` i rekkefølgen
   `format`, `test`, `typecheck`, `lint`, `build`. Hopp kun over kommandoer som er
   `null`.
2. Hvis en kommando feiler, rett feilen og kjør på nytt (maks 3 forsøk).
3. Fjern eventuell midlertidig feilsøkingskode eller ubrukte variabler.
4. Hvis endringen berører `server.js` eller tre eller flere filer, kjør uavhengig
   kontroll etter `.agents/skills/proof-verify/SKILL.md` før du foreslår commit.
5. Rapporter nøyaktig hvilke filer som ble endret og hvilke kommandoer som
   bestod.
```

Med dette ene punktet har du bundet sammen planlegging, fokusert bygging, formatering, automatiske tester og uavhengig diff kontroll i en ren og lettvekts kjede.

## Steg 4. Test hele kjeden selvgående i demo-app

Start en **helt ny chat** med `demo-app/` som aktivt workspace og send denne brukerbestillingen, uten å nevne verken `GET /api/tasks`, `AGENTS.md`, `proof-verify` eller faser.

> Legg til mulighet for å filtrere oppgaver på alle, aktive og ferdige.

Legg merke til effekten av å bestille fra **brukerens ståsted** fremfor smalt på API nivå. I Fase 1 tar planen med både `server.js`, filterknapper i `public/index.html` og tester i `test.mjs`, og stopper før en eneste kodelinje blir skrevet. Hadde du bare bedt om en query parameter på `GET /api/tasks`, ville `feature-slice` holdt seg strengt til planen og latt `public/index.html` ligge urørt.

Godkjenn planen, og følg med på at alle leddene slår inn etter tur gjennom `npm run format`, `npm test` og uavhengig `proof-verify` kontroll fordi `server.js` ble endret.

Start gjerne serveren raskt med `npm start`, test filterknappene i nettleseren på `http://localhost:4000`, og stopp serveren med `Ctrl + C`.

Commit endringene fra Lab 7 i `demo-app/` før du går videre, slik at filterfunksjonen og den nye `AGENTS.md` filen er lagret i Git før vi tester hooks i Lab 8.

```bash
git add .
git commit -m "Legg til slank AGENTS.md, prettierignore og oppgavefilter"
```

> **Før du går til Lab 8.** Behold **`demo-app/` åpent som aktivt workspace** i editoren, slik at vi kan legge inn en sikkerhetsvakt (`PreToolUse`) og en kvalitetsport (`Stop` hook) rett i `demo-app/`.
