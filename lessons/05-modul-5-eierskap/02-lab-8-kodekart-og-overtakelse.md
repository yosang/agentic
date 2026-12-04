---
title: "Lab 10 Kodekart"
description: "Legg en snubletråd i AGENTS.md, bygg ferdigheten architecture-trail, og test at den tier stille på småting og oppdaterer sikringsskapet ved arkitekturendringer."
order: 2
duration: "25 min"
kind: "lab"
---

## Dette skal du bygge i denne øvelsen

Du skal bygge en mekanisme som holder kodekartet og arkitekturloggen i `demo-app` oppdatert uten å spise opp kontekstvinduet til vanlig. Pass på at **`demo-app/` er åpnet som aktivt workspace** i editoren (slik den allerede er etter Lab 9), så `AGENTS.md` og `.agents/` lastes automatisk gjennom hele øvelsen.

1. Ferdigheten `.agents/skills/architecture-trail/SKILL.md` som oppdaterer `docs/README.md` og `developerlog.md`.
2. En kort snubletråd i `AGENTS.md` (fra Lab 9).
3. To praktiske tester i `demo-app/` (en liten tekstendring som *ikke* skal utløse sporing, og en lagringsendring som *skal* oppdatere sikringsskapet).

## Steg 1 Opprett mappen til ferdigheten

Kjør kommandoen inne i `demo-app/`.

Windows PowerShell.

```powershell
New-Item -ItemType Directory -Force .agents/skills/architecture-trail
```

Mac eller Linux.

```bash
mkdir -p .agents/skills/architecture-trail
```

## Steg 2 Skriv ferdigheten architecture-trail

Opprett filen `.agents/skills/architecture-trail/SKILL.md` inne i `demo-app/` og lim inn innholdet under.

```markdown
---
name: architecture-trail
description: >-
  Oppdaterer passiv prosjektoversikt i docs/README.md (Ctrl+F kodekart) og
  developerlog.md (kompakt ADR tabell). Aktiver KUN når en endring berører
  sikkerhet, autentisering, datamodell, lagring eller ny kjernestruktur.
  Skal aldri kjøres ved vanlige UI endringer, tekstfikser eller små bugfikser.
---

# architecture-trail

Holder kursfortegnelsen i prosjektet oppdatert slik at en utvikler raskt kan
ta over koden manuelt senere, uten å legge lang dokumentasjon inn i AGENTS.md.

## 1. Oppdater kodekartet i docs/README.md

Opprett eller oppdater `docs/README.md` i prosjektet (hold hele filen under 50
linjer) med en tabell kalt `## Hvor i koden endrer jeg X?` med tre kolonner
(`Område`, `Fil`, `Sentrale funksjoner og søkeord (Ctrl+F)`).

## 2. Legg til en rad i developerlog.md

Opprett eller oppdater tabellen `## Sentrale arkitekturbeslutninger (ADR)` i
`developerlog.md` i prosjektroten med tre kolonner (`#`, `Område`, `Beslutning
og begrunnelse`).

Skriv maks 2 til 3 setninger i raden som svarer på tre ting.
1. Hvorfor denne løsningen ble valgt.
2. Hvilke nøkkelfiler som eier logikken.
3. Hvilken fallgruve man må passe på ved manuell endring senere.
```

> Tips. `SKILL.md` inneholder ingen prosjektnavn eller hardkodede stier. Hvis du også vil ha en kopi samlet sammen med de andre ferdighetene dine i `lab/skills/`, er det bare å kopiere hele `architecture-trail` mappen over dit manuelt uten å endre en eneste linje.

## Steg 3 Legg inn snubletråden i AGENTS.md

Åpne `AGENTS.md` inne i `demo-app/` (som du opprettet i Lab 9), og legg til disse fire linjene nederst.

```markdown
## Arkitekturspor og dokumentasjon

- Kodekart og ADR ligger i `docs/README.md` og `developerlog.md` (les kun ved behov).
- Vanlige funksjoner, tekstendringer og små bugfikser skal IKKE dokumenteres.
- Hvis en endring berører sikkerhet, autentisering, datamodell, lagring eller kjernestruktur, kjør `.agents/skills/architecture-trail/SKILL.md` før du avslutter.
```

## Steg 4 Test at snubletråden tier stille på hverdagsendringer

Start en ny chat med **`demo-app/` som aktivt workspace** og be om en helt vanlig tekstendring.

> Endre overskriften `<h1>` i `public/index.html` til `Dagens oppgaver`.

Bekreft etterpå at agenten kun oppdaterte `index.html` (og eventuelt kjørte `copy-guard`), og at det **ikke** ble opprettet noen `docs/` mappe eller `developerlog.md`. Snubletråden brukte null ekstra arbeid på en triviell endring.

## Steg 5 Test at sikringsskapet oppdateres ved arkitekturendring

Be nå agenten i en ny chat (fortsatt med `demo-app/` som workspace) om å gjøre en reell endring i hvordan data lagres.

> Bytt ut den flyktige minnelisten `tasks` i `server.js` slik at oppgaver leses fra og lagres til en lokal fil `data/tasks.json` (opprett filen med startoppgavene hvis den mangler), og sørg for at `npm test` fortsatt består.

Fordi denne endringen endrer lagringsmodellen, slår snubletråden i `AGENTS.md` inn. Sjekk prosjektmappen når agenten er ferdig.

1. `demo-app/docs/README.md` er opprettet med tabellen *Hvor i koden endrer jeg X?* og eksakte funksjonsnavn å søke på med `Ctrl+F`.
2. `demo-app/developerlog.md` har fått rad `#1` som forklarer hvorfor lokal JSON fil ble valgt og hva du må passe på ved testing og skriving til disk.

> Merk. Du vil ikke se noen `data/tasks.json` i mappen før serveren faktisk kjøres (testene bruker en midlertidig mappe som ryddes opp etterpå). Kjør `npm start` inne i `demo-app/`, åpne `http://localhost:4000`, og se at `data/tasks.json` opprettes automatisk. Alle endringer du gjør i grensesnittet skrives nå rett til disk og overlever en omstart av serveren, i motsetning til en array i minnet som forsvinner så snart serveren stoppes.

## Steg 6 Siste øvelse Ta tilbake tastaturet på 20 sekunder

Før du avslutter labben, test hvordan det faktisk føles å komme tilbake til prosjektet med blanke ark, som om det har gått tre uker siden du sist åpnet koden.

1. Åpne `docs/README.md` selv og bruk `Ctrl+F` i editoren på ett av funksjonsnavnene i tabellen (for eksempel funksjonen som leser eller skriver `tasks.json`) for å hoppe rett inn i riktig sted i `server.js`.
2. Start deretter en **helt ny, blank chat** i `demo-app/` og send denne bestillingen.

> Les `docs/README.md` og `developerlog.md` og gi meg en 5 punkts teknisk briefing på hvordan lagring og sikkerhet henger sammen før jeg koder selv.

Se på svaret du får. På noen få sekunder har du full oversikt over arkitekturen, nøkkelfilene og fallgruvene i prosjektet, uten at agenten trengte å skanne hele kodebasen på nytt. Du sitter fortsatt i førersetet.
