---
title: "Lab 1 Din første AGENTS.md med ren CSS"
description: "Bruk en enkel AGENTS.md til å få agenten til å bygge modulær HTML og CSS med variabler og @import, rett fra frontendpensum."
order: 3
duration: "25 min"
kind: "lab"
---

## Hvorfor vi starter med ren HTML og CSS

Ber du en KI modell om å lage en nettside uten rammer, får du nesten alltid en lang fil full av inline stiler, en eneste diger CSS fil med hardkodede fargekoder, og unødvendig JavaScript bare for å åpne en mobilmeny.

På frontendstudiet lærer du derimot å bygge ryddig arkitektur helt uten rammeverk, slik referanseprosjektet [github.com/yosang/minimal-csss](https://github.com/yosang/minimal-csss) er satt opp. Der er CSS delt opp i gjenbrukbare småfiler med variabler og `@import`, og mobilmenyen løses med ren HTML (`<details>`).

I denne første øvelsen skal du ikke skrive CSS selv. Du skal skrive en kort `AGENTS.md` som får en KI agent til å kode etter nøyaktig denne pensumstrukturen på første forsøk.

## Steg 1 Opprett øvingsmappen

Kjør kommandoen for operativsystemet ditt fra roten av prosjektet.

Windows PowerShell.

```powershell
New-Item -ItemType Directory -Force lab/minimal-css
```

Mac eller Linux.

```bash
mkdir -p lab/minimal-css
```

## Steg 2 Skriv reglene i lab/minimal-css/AGENTS.md

Opprett filen `lab/minimal-css/AGENTS.md` og lim inn innholdet under. Les gjennom punktene så du ser hvor konkrete og korte de er.

```markdown
# Regler for HTML og CSS i denne mappen

Alle filer i dette prosjektet skal følge ren, modulær CSS arkitektur uten JavaScript eller eksterne rammeverk (etter mønster fra `yosang/minimal-csss`).

## Mappestruktur som skal brukes

- `index.html` skal kun lenke til `css/styles.css`. Bruk aldri `style=""` attributter eller `<style>` blokker i HTML.
- `css/styles.css` skal kun inneholde `@import url(...)` linjer, ingen direkte CSS regler.
- Grunnmuren skal ligge i `css/imports/` fordelt på `variables.css`, `reset.css`, `links.css` og `layout.css`.
- Komponenter skal ligge som egne filer i `css/` (for eksempel `nav.css`, `buttons.css` og `cards.css`).

## Faste krav til CSS og HTML

- Definer farger, avstander (`--spacing-sm`, `--spacing-md`, `--spacing-lg`), `--radius` og sidepadding (`--breathing-mobile`, `--breathing-tablet`, `--breathing-desktop`) i `:root` inne i `variables.css`, og bruk variablene overalt.
- Sett opp sticky footer i `layout.css` med `min-height: 100vh; display: grid; grid-template-rows: auto 1fr auto;`.
- Bygg mobilmeny uten JavaScript ved å bruke `<details class="mobile-menu"><summary>Meny</summary>...</details>` sammen med `.desktop-nav`.
- Skriv mobile-first CSS med bruddpunkter på `@media (min-width: 740px)` og `@media (min-width: 1200px)`.
- Bruk 4 mellomrom til innrykk i alle HTML og CSS filer.
```

Hele filen er på rundt 20 linjer. Den prøver ikke å lære modellen hva HTML eller CSS er, den setter bare krystallklare rammer for arkitekturen i dette huset.

## Steg 3 La agenten bygge nettsiden innenfor rammene

Pass på at du har øvingsprosjektet åpent som aktivt workspace i editoren din. Åpne en ny chat og gi denne korte bestillingen.

> Lag en enkel produktside inne i `lab/minimal-css/` med header, introduksjon med to knapper, et rutenett med fire kort, et sidefelt og en footer. Følg reglene i `lab/minimal-css/AGENTS.md`.

## Steg 4 Sjekk resultatet i kode og nettleser

Når agenten er ferdig, gjør du to raske sjekker.

1. Åpne `lab/minimal-css/css/styles.css`. Bekreft at den *kun* inneholder `@import url(...)` linjer, og sjekk at `variables.css`, `reset.css` og `layout.css` ligger ryddig under `css/imports/` uten en eneste linje JavaScript eller inline CSS i `index.html`.
2. Åpne `lab/minimal-css/index.html` direkte i nettleseren (dobbeltklikk på filen eller bruk Live Server), og gjør nettleservinduet smalt og bredt. Se at `<details>` mobilmenyen bytter til desktop meny ved `740px` helt uten JavaScript.

Du har nå sett effekten av en presis `AGENTS.md` i praksis. I de to siste korte leksjonene i Modul 1 ser vi hvor grensen går for `AGENTS.md`, og hvorfor vi trenger **Agent Skills** (`SKILL.md` og skript) når oppgavene blir større.
