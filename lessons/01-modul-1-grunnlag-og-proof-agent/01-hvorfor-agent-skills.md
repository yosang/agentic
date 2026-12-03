---
title: "Hvorfor Agent Skills"
description: "Slik er en SKILL.md mappe bygget opp teknisk med gradvis innlasting, og slik sjekker du at øvingsprosjektet demo-app kjører lokalt."
order: 1
duration: "8 min"
kind: "fagstoff"
---

## Fra mental modell til mappestruktur

I forrige leksjon så du hvorfor agenten bør ha en kort innholdsfortegnelse i minnet og bare bla opp detaljene når oppgaven krever det. Teknisk løses dette med en liten mappe kalt en **Agent Skill**, som består av en `SKILL.md` fil og eventuelt undermappene `references/` og `scripts/`.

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

Fordi alt er vanlige tekstfiler og standard skript, fungerer den samme mappen på tvers av Antigravity, GitHub Copilot, Claude Code og Cursor. Det er kjernen i prinsippet *Build once, run on any agent*.

## Sjekk oppsettet i demo-app

I denne workshopen bruker vi øvingsprosjektet `demo-app/` som ligger rett i dette prosjektet. Det har null eksterne avhengigheter og krever kun Node 20 eller nyere.

Åpne terminalen i roten av dette prosjektet og kjør disse to kommandoene.

```bash
node -v
cd demo-app && npm test
```

Du skal se et versjonsnummer som `v22.x.x` (eller `v20.x.x`) og følgende svar fra testen.

```text
Alle tester i demo-app bestod.
```

Hvis du vil se øvingsappen i nettleseren, starter du den med `npm start` inne i `demo-app/`, åpner `http://localhost:4000`, og trykker `Ctrl + C` for å stoppe den igjen.
