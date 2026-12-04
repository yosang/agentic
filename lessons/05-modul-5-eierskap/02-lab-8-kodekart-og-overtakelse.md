---
title: "Lab 10 Kodekart"
description: "Legg en snubletråd i AGENTS.md, bygg ferdigheten architecture-trail, og test at den tier stille på småting og oppdaterer sikringsskapet ved arkitekturendringer."
order: 2
duration: "25 min"
kind: "lab"
---

## Dette skal du bygge i denne øvelsen

Du skal bygge en mekanisme som holder kodekartet og arkitekturloggen i `demo-app` oppdatert uten å spise opp kontekstvinduet til vanlig.

> Valg av arbeidsflyt. I Steg 1 og 2 starter vi i roten av øvingsrepoet, bygger ferdigheten i `lab/skills/` og kopierer den over til `demo-app/.agents/skills/` før vi bytter workspace til `demo-app/`. Står du fortsatt inne i `demo-app/` som workspace etter Lab 9 og foretrekker å bli der, kan du like gjerne opprette filen rett i `.agents/skills/architecture-trail/SKILL.md` og hoppe over kopieringen. Uansett hvilket valg du tar, er det viktig at `demo-app/` er åpnet som aktivt workspace når du kjører testene i Steg 4 og 5, slik at `AGENTS.md` og `.agents/` i `demo-app/` blir lastet automatisk.

1. Ferdigheten `architecture-trail` (`SKILL.md`) som oppdaterer `docs/README.md` og `developerlog.md`.
2. En kort snubletråd i `demo-app/AGENTS.md` (fra Lab 9).
3. To praktiske tester i `demo-app/` (en liten tekstendring som *ikke* skal utløse sporing, og en lagringsendring som *skal* oppdatere sikringsskapet).

## Steg 1 Opprett mappen til ferdigheten

Står du i roten av øvingsrepoet, opprett mappen under `lab/skills/`. (Jobber du direkte i `demo-app/`, oppretter du i stedet `.agents/skills/architecture-trail`.)

Windows PowerShell.

```powershell
New-Item -ItemType Directory -Force lab/skills/architecture-trail
```

Mac eller Linux.

```bash
mkdir -p lab/skills/architecture-trail
```

## Steg 2 Skriv ferdigheten architecture-trail og kopier den til demo-app

Opprett filen `lab/skills/architecture-trail/SKILL.md` og lim inn innholdet under.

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

Kopier deretter ferdigheten inn i `demo-app/.agents/skills/` slik at `demo-app/` forblir selvstendig (hopp over dette hvis du allerede opprettet filen direkte der).

Windows PowerShell.

```powershell
Copy-Item -Recurse lab/skills/architecture-trail demo-app/.agents/skills/architecture-trail
```

Mac eller Linux.

```bash
cp -r lab/skills/architecture-trail demo-app/.agents/skills/architecture-trail
```

Legg merke til at `SKILL.md` ikke inneholder noen prosjektnavn eller hardkodede stier, så du trenger ikke endre en eneste linje i filen etter at du har kopiert den over.

## Steg 3 Legg inn snubletråden i demo-app/AGENTS.md

Åpne `demo-app/AGENTS.md` som du opprettet i Lab 9, og legg til disse fire linjene nederst.

```markdown
## Arkitekturspor og dokumentasjon

- Kodekart og ADR ligger i `docs/README.md` og `developerlog.md` (les kun ved behov).
- Vanlige funksjoner, tekstendringer og små bugfikser skal IKKE dokumenteres.
- Hvis en endring berører sikkerhet, autentisering, datamodell, lagring eller kjernestruktur, kjør `.agents/skills/architecture-trail/SKILL.md` før du avslutter.
```

## Steg 4 Test at snubletråden tier stille på hverdagsendringer

Bytt nå workspace til **`demo-app/`** (hvis du startet i roten av øvingsrepoet), slik at editoren automatisk laster `demo-app/AGENTS.md` og `.agents/skills/architecture-trail/SKILL.md`. Start en ny chat og be om en helt vanlig tekstendring.

> Endre overskriften `<h1>` i `public/index.html` til `Dagens oppgaver`.

Bekreft etterpå at agenten kun oppdaterte `index.html` (og eventuelt kjørte `copy-guard`), og at det **ikke** ble opprettet noen `docs/` mappe eller `developerlog.md`. Snubletråden brukte null ekstra arbeid på en triviell endring.

## Steg 5 Test at sikringsskapet oppdateres ved arkitekturendring

Be nå agenten i en ny chat (fortsatt med `demo-app/` som workspace) om å gjøre en reell endring i hvordan data lagres.

> Bytt ut den flyktige minnelisten `tasks` i `server.js` slik at oppgaver leses fra og lagres til en lokal fil `data/tasks.json` (opprett filen med startoppgavene hvis den mangler), og sørg for at `npm test` fortsatt består.

Fordi denne endringen endrer lagringsmodellen, slår snubletråden i `AGENTS.md` inn. Sjekk prosjektmappen når agenten er ferdig.

1. `demo-app/docs/README.md` er opprettet med tabellen *Hvor i koden endrer jeg X?* og eksakte funksjonsnavn å søke på med `Ctrl+F`.
2. `demo-app/developerlog.md` har fått rad `#1` som forklarer hvorfor lokal JSON fil ble valgt og hva du må passe på ved testing og skriving til disk.

## Steg 6 Ta tilbake tastaturet på 20 sekunder

Når du senere kommer tilbake til et prosjekt du ikke har rørt på flere uker, har du nå to raske veier inn i koden.

1. Åpne `docs/README.md` selv, finn området i tabellen og hopp rett til funksjonen med `Ctrl+F`.
2. Eller start en blank chat i prosjektet og skriv *Les `docs/README.md` og `developerlog.md` og gi meg en 5 punkts teknisk briefing på hvordan lagring og sikkerhet henger sammen før jeg koder selv*.
