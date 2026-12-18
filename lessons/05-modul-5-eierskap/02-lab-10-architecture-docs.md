---
title: "Lab 10. ARCHITECTURE.md, ADR og overtakelse"
description: "Legg en snubletråd i AGENTS.md, bygg ferdigheten architecture-docs, og test at den tier stille på småting og oppdaterer ARCHITECTURE.md og docs/adr.md ved arkitekturendringer."
order: 2
duration: "25 min"
kind: "lab"
---

## Hold oversikten levende uten ekstra papirarbeid

I denne labben bygger du sløyfen fra forrige leksjon inne i `demo-app/` og tester at den kun slår inn når selve arkitekturen endrer seg.

1. Ferdigheten `.agents/skills/architecture-docs/SKILL.md` som oppdaterer `ARCHITECTURE.md` og `docs/adr.md`.
2. En kort snubletråd på tre linjer i `demo-app/AGENTS.md` (fra Lab 7).
3. To tester på rad: først en vanlig tekstendring som skal la dokumentasjonen ligge i ro, og deretter en reell lagringsendring som skal oppdatere både `ARCHITECTURE.md` og `docs/adr.md`.

> **Bytt workspace før du starter.** Åpne **`demo-app/` som eget workspace** i editoren (bytt fra `agentic` etter GitHub Actions i Lab 9), så både `AGENTS.md`, `.agents/` og hooks lastes automatisk.

## Steg 1. Opprett mappen til ferdigheten

Kjør kommandoen for operativsystemet ditt i terminalen inne i `demo-app/`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force .agents/skills/architecture-docs
```

```bash
# Mac og Linux
mkdir -p .agents/skills/architecture-docs
```

## Steg 2. Skriv ferdigheten architecture-docs

Opprett filen `.agents/skills/architecture-docs/SKILL.md` inne i `demo-app/` og lim inn innholdet under.

```markdown
---
name: architecture-docs
description: >-
    Oppdaterer passiv prosjektoversikt i ARCHITECTURE.md (modulstruktur og
    arkitekturgrenser) og docs/adr.md (Architecture Decision Records). Aktiver
    KUN når en endring berører sikkerhet, autentisering, datamodell, lagring
    eller ny modulstruktur. Skal aldri kjøres ved vanlige UI endringer,
    tekstfikser eller små bugfikser.
---

# architecture-docs

Holder passiv arkitekturdokumentasjon kort og oppdatert på disk slik at
utviklere og nye agentøkter raskt får overblikk, uten å fylle opp AGENTS.md.

## 1. Oppdater ARCHITECTURE.md på modulnivå

Opprett eller oppdater `ARCHITECTURE.md` i prosjektroten (maks 45 linjer).
Beskriv kun grove moduler, dataflyt og faste arkitekturgrenser som sjelden
endrer seg. Unngå linjenumre og små hjelpefunksjoner som fort blir utdatert.

## 2. Legg til en ny ADR i docs/adr.md

Opprett eller oppdater `docs/adr.md` med et kort nytt avsnitt nummerert i
rekkefølge (`## ADR 001 ...`, `## ADR 002 ...`). Hver beslutning skal ha fire
korte punkter på til sammen maks ti linjer.

- **Status** (`Godkjent` eller `Erstattet av ADR ...`)
- **Kontekst** (hvilket problem eller hvilken begrensning som utløste valget)
- **Beslutning** (hva vi faktisk valgte og hvilke moduler som eier logikken)
- **Konsekvenser** (gevinsten vi får og hvilken fallgruve man må passe på senere)
```

> **Tips.** Siden `SKILL.md` ikke inneholder prosjektnavn eller hardkodede stier, kan du også kopiere `architecture-docs` mappen rett over til `../lab/skills/` eller ditt eget globale skills bibliotek etterpå uten å endre en eneste linje.

## Steg 3. Legg inn snubletråden i AGENTS.md

Åpne `AGENTS.md` inne i `demo-app/` (som du opprettet i Lab 7), og legg til denne korte blokken nederst.

```markdown
## Arkitektur og beslutningslogg

- Moduloversikt og arkitekturgrenser ligger i `ARCHITECTURE.md`, og arkitekturbeslutninger ligger i `docs/adr.md` (leses kun ved behov).
- Vanlige UI endringer, tekstfikser og små bugfikser skal IKKE dokumenteres der.
- Når en endring berører sikkerhet, autentisering, datamodell, lagring eller modulstruktur, oppdater dokumentasjonen etter `.agents/skills/architecture-docs/SKILL.md`.
```

## Steg 4. Test at snubletråden tier stille på hverdagsendringer

Start en ny chat med **`demo-app/` som aktivt workspace** og be om en helt vanlig tekstendring.

> Endre overskriften `<h1>` i `public/index.html` til `Dagens oppgaver`.

Sjekk filutforskeren etterpå. Agenten skal kun ha endret `public/index.html`, uten å opprette verken `ARCHITECTURE.md` eller `docs/adr.md`. Snubletråden ga null ekstra støy på en liten hverdagsoppgave.

## Steg 5. Test at sikringsskapet oppdateres ved arkitekturendring

Start en ny chat (fortsatt med `demo-app/` som workspace) og be om en endring som faktisk bytter ut hvordan appen lagrer data.

> Bytt ut den flyktige minnelisten `tasks` i `server.js` slik at oppgaver leses fra og lagres til en lokal fil `data/tasks.json` (med overstyring via miljøvariabelen `DATA_FILE`). Sørg for at `test.mjs` bruker en isolert midlertidig fil i `os.tmpdir()` slik at lokale data ikke påvirkes, og at alle tester består.

Fordi lagringsmodellen ble lagt om, slår snubletråden i `AGENTS.md` inn. Se over prosjektmappen når agenten er ferdig:

1. `ARCHITECTURE.md` er opprettet i `demo-app/` (under 45 linjer) med oversikt over moduler, dataflyt og faste arkitekturgrenser, uten skjøre linjenumre.
2. `docs/adr.md` har fått `## ADR 001` med Status, Kontekst, Beslutning og Konsekvenser som forklarer hvorfor lokal JSON lagring ble valgt, at `DATA_FILE` isolerer testene, og hva begrensningen er ved samtidige prosesser.
3. Lot du `Stop` hooken fra Lab 8 stå på, kjørte den samtidig `test.mjs` og `prettier --check .` automatisk før agenten fikk avslutte.

> **Merk.** Du ser kanskje ingen `data/tasks.json` i mappen før du starter serveren selv, fordi testene bruker en midlertidig fil via `DATA_FILE`. Kjør `npm start`, åpne `http://localhost:4000`, kryss av eller legg til en oppgave, og se at `data/tasks.json` nå ligger på disk og husker alt selv om du stopper og starter serveren på nytt.

## Steg 6. Ta tilbake tastaturet på 30 sekunder

Kjenn på hvordan dette fungerer når du eller en ny kollega kommer tilbake til prosjektet tre uker senere og skal skrive kode selv.

Start en **helt ny, tom chat** i `demo-app/` og send denne meldingen:

> Les `ARCHITECTURE.md` og `docs/adr.md` og gi meg en kort teknisk gjennomgang i fem punkter av hvordan lagring, dataflyt og sikkerhet henger sammen før jeg koder videre selv.

På noen få sekunder har du full oversikt over modulene, ansvarsdelingen og fallgruvene i kodebasen uten at agenten trengte å lese gjennom hele prosjektet. Det er slik det føles å beholde eierskapet til egen kode.

Lagre til slutt det ferdige oppsettet i Git (kjør fra `demo-app/`) før du går videre til den siste modulen.

```bash
git add .
git commit -m "Fullfør Modul 5 med architecture-docs og fillagring i demo-app"
```
