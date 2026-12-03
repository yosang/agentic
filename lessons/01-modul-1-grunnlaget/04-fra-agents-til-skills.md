---
title: "Fra AGENTS.md til SKILL.md"
description: "Hvorfor vi ikke legger alle oppskrifter inn i AGENTS.md, hvordan en SKILL.md mappe er bygget opp, og sjekk av demo-app før neste modul."
order: 4
duration: "8 min"
kind: "fagstoff"
---

## Når AGENTS.md alene ikke strekker til

I Lab 1 fungerte `AGENTS.md` utmerket fordi reglene var korte og gjaldt hver eneste fil i den mappen. Utfordringen dukker opp når et prosjekt vokser og du også får faste prosedyrer som bare trengs iblant, slik som sikkerhetskontroll av `git diff`, automatisk oppsett av prosjektfiler eller trinnvis bygging av nye API endepunkter.

Legger du ti slike lange oppskrifter rett inn i `AGENTS.md`, er du tilbake i fellen fra leksjon 1 der hundrevis av linjer lastes inn på hver eneste melding.

## Slik er en Agent Skill bygget opp

Løsningen er å flytte oppgavespesifikke oppskrifter og verktøy ut i egne mapper kalt **Agent Skills**. En slik mappe består av en `SKILL.md` fil og eventuelt to undermapper kalt `references/` og `scripts/`.

```text
min-ferdighet/
├── SKILL.md          # Kort hovedfil med YAML øverst og stegvis oppskrift
├── references/       # Ekstra sjekklister eller maler som kun leses ved behov
└── scripts/          # Små skript i Node eller Bash som gjør eksakte sjekker
```

## Innlasting i tre steg

Denne måten å laste informasjon på kalles gradvis innlasting, på engelsk *progressive disclosure*. Agenten leser mappen i tre tydelige steg slik at kontekstvinduet holdes rent.

| Steg | Hva agenten leser | Hvorfor det sparer kontekst |
| :--- | :--- | :--- |
| Ved oppstart | Kun `name` og `description` øverst i `SKILL.md` | Koster bare 20 til 40 ord per ferdighet |
| Når oppgaven treffer | Resten av selve `SKILL.md` (helst under 100 til 150 linjer) | Lastes bare når du faktisk ber om den typen jobb |
| Under utførelse | Kun den ene filen i `references/` eller det ene skriptet i `scripts/` som trengs | Tunge tabeller og sjekker holdes helt ute av minnet ellers |

Fordi alt er vanlige tekstfiler og standard skript, fungerer den samme mappen på tvers av Antigravity, GitHub Copilot, Claude Code og Cursor (*Build once, run on any agent*).

## Klargjør demo-app før vi går over til Node

Fra og med Modul 2 skrur vi opp tempoet et hakk og begynner å bygge ekte `SKILL.md` mapper med Node skript. Da bruker vi øvingsprosjektet `demo-app/` som ligger i dette prosjektet. Det har null eksterne avhengigheter og krever kun Node 20 eller nyere.

Åpne terminalen i roten av dette prosjektet og kjør disse to kommandoene for å se at alt er klart.

```bash
node -v
cd demo-app && npm test
```

Du skal se et versjonsnummer som `v22.x.x` (eller `v20.x.x`) og følgende svar fra testen.

```text
Alle tester i demo-app bestod.
```

Hvis du vil se øvingsappen i nettleseren, starter du den med `npm start` inne i `demo-app/`, åpner `http://localhost:4000`, og trykker `Ctrl + C` for å stoppe den igjen.
