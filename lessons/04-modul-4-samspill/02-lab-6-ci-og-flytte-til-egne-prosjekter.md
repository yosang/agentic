---
title: "Lab 8 GitHub Actions"
description: "Kjør sjekkskriptene dine automatisk i CI, og lær hvordan du flytter ferdighetene fra lab/ over i dine egne prosjekter."
order: 2
duration: "25 min"
kind: "lab"
---

## Hvorfor sjekkene også bør kjøre i CI

En lokal ferdighet hjelper deg mens du sitter i editoren. Når du i tillegg legger de raske Node skriptene dine inn i **GitHub Actions**, fanger du feil selv når du committer raskt fra en annen maskin eller samarbeider med medelever som ikke har installert ferdighetene dine lokalt.

Du lurer kanskje på hvorfor du trenger GitHub Actions når du i dag kan koble Claude, GitHub Copilot eller andre KI agenter rett på repoet. Forskjellen er viktig:

- **Mekanisk og forutsigbar:** En GitHub Action kjører `npm test` og `check-copy.mjs` helt deterministisk (`exit 0` eller `1`). Den glemmer aldri en fil, hallusinerer ikke, koster null tokens og kan brukes som en hard port som hindrer merge ved feil.
- **Følger repoet for alle:** Arbeidsflyten ligger i selve prosjektet og kjører likt for alle som pusher, uansett hvilken editor, KI agent eller konto de bruker (eller om de skriver kode helt uten KI).

I denne labben ser `check-copy.mjs` bare etter tankestreker og kolon i overskrifter, men potensialet er langt større enn som så. Med nøyaktig samme mønster kan små skript i CI beskytte et repo mot lekkede API nøkler og hemmeligheter, ødelagte lenker, uønskede tredjepartspakker, for store bildefiler eller brudd på arkitekturregler før koden noen gang når `main`.

I praksis utfyller de hverandre. GitHub Actions passer på de harde, mekaniske kravene på sekunder, mens KI agenter (som `proof-verify` lokalt eller PR gjennomgang i GitHub) brukes der det kreves skjønn og kontekst.

## Steg 1 Legg til en enkel GitHub Actions arbeidsflyt

Opprett mappen `.github/workflows/` i roten av et prosjekt (du kan teste rett her i prosjektet) og lag filen `.github/workflows/skills-check.yml`.

```yaml
name: Skills og kvalitetssjekk

on:
  push:
    branches: [main]
  pull_request:

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - name: Hent kode
        uses: actions/checkout@v4

      - name: Sett opp Node
        uses: actions/setup-node@v4
        with:
          node-version: "22"

      - name: Kjør tester i demo-app
        run: cd demo-app && npm test

      - name: Kjør språksjekk på demo-app
        run: node lab/skills/copy-guard/scripts/check-copy.mjs demo-app
```

Fordi skriptet ditt bruker ren innebygd Node uten tredjepartspakker, trenger du ikke engang kjøre `npm install` i CI steget. Hele jobben kjører ferdig på noen få sekunder.

## Steg 2 Ta ferdighetene med deg til egne prosjekter

Når du har testet ferdighetene i `lab/skills/` og er trygg på hvordan de virker, kan du ta dem i bruk i et hvilket som helst annet prosjekt på to måter.

| Metode | Hvor du legger mappen | Når det passer best |
| :--- | :--- | :--- |
| Per prosjekt | `.agents/skills/<ferdighet>/` inne i prosjektet | Når du samarbeider med andre eller vil at alle i prosjektet skal bruke samme arbeidsflyt |
| Globalt på din maskin | `~/.gemini/config/skills/<ferdighet>/` (Antigravity) eller tilsvarende mappe i din editor | Når du vil ha dine egne verktøy tilgjengelig i alle prosjekter du åpner |

## Sjekkliste før du flytter en ferdighet ut av lab

Gå gjennom disse fire punktene før du kopierer en ferdighet fra `lab/skills/` inn i ditt eget hovedbibliotek eller deler den med medelever.

1. Inneholder `SKILL.md` null prosjektnavn, null hardkodede stier og null hemmeligheter?
2. Er hovedfilen `SKILL.md` kort (under 100 til 150 linjer) med tunge steg flyttet til `references/`?
3. Har `description` i YAML frontmatter tydelige ord for både *hva* ferdigheten gjør og *når* den skal utløses?
4. Har alle skript i `scripts/` tydelig exit kode `0` ved suksess og `1` ved feil?

Hvis svaret er ja på alle fire, har du bygget en produksjonsklar Agent Skill etter samme arkitektur som brukes av erfarne team.
