---
title: "Lab 9. GitHub Actions og gjenbruk"
description: "Sett opp en ekte CI pipeline i GitHub Actions med npm ci, Prettier og npm test, og bruk en kort sjekkliste når du flytter ferdigheter til egne prosjekter."
order: 3
duration: "20 min"
kind: "lab"
---

## Hvorfor sjekkene også hører hjemme i GitHub Actions

Lokale hooks hjelper deg mens du sitter i din egen editor. Når du i tillegg legger de samme deterministiske sjekkene inn på **Nivå 3** i **GitHub Actions**, fanger du opp feil selv om noen på teamet pusher raskt fra en annen maskin uten å ha satt opp hooks lokalt.

Du lurer kanskje på hvorfor man trenger vanlig CI når man kan koble KI agenter rett på pull requests i GitHub. Forskjellen handler om forutsigbarhet.

En GitHub Action er 100 prosent deterministisk fordi den kjører `npm ci`, `npx prettier --check .` og `npm test` mekanisk med exit kode `0` eller `1`. Den hallusinerer ikke, koster null tokens, og kan settes som et ufravikelig krav før en branch får lov til å merges inn i `main`.

Samtidig er sjekken lik for hele teamet. Arbeidsflyten ligger i `.github/workflows/` og kjører likt for alle som pusher, uansett hvilken editor eller modell de bruker, eller om de skriver koden helt for hånd.

> **Aktivt workspace.** Jobb fra hovedmappen `agentic` slik at `.github/workflows/` havner helt i roten av Git repoet ditt.

## Steg 1. Legg til en ekte CI pipeline i GitHub Actions

Opprett filen `.github/workflows/ci.yml` i roten av prosjektet og lim inn oppsettet under.

```yaml
name: CI kvalitetssjekk

on:
  push:
    branches: [main]
  pull_request:

jobs:
  verify:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: demo-app
    steps:
      - name: Hent kode
        uses: actions/checkout@v4

      - name: Sett opp Node
        uses: actions/setup-node@v4
        with:
          node-version: "22"

      - name: Installer pakker
        run: npm ci

      - name: Sjekk kodeformatering med Prettier
        run: npx prettier --check .

      - name: Kjør integrasjonstester
        run: npm test
```

Merk to praktiske detaljer her:

1. Vi bruker `npm ci` i stedet for `npm install` så CI installerer eksakt samme versjoner som i `demo-app/package-lock.json` (husk derfor å ikke legge `package-lock.json` i `.gitignore`).
2. Vi kobler CI på **ekte prosjektverktøy** (Prettier og tester) i stedet for `copy-guard`. I Modul 2 bygde du `copy-guard` for å lære hvordan deterministiske skript og exit koder fungerer under panseret. I produksjon kobler du hooks og CI rett på prosjektets faktiske tester, formatering, linter og typesjekk (og legger eventuelt til små spesialskript for ting som lekkede API nøkler eller ødelagte lenker).

## Steg 2. Commit, push og sjekk Actions på GitHub

Kjør gjerne en rask lokal sjekk inne i `demo-app/` først (`npm run format` og `npm test`) så du vet at alt passerer. Lagre deretter `lab/`, `demo-app/` og `.github/` og send opp til din egen fork på GitHub.

```bash
git add lab demo-app .github
git commit -m "Legg til hooks og GitHub Actions CI pipeline"
git push
```

Åpne din egen fork på GitHub i nettleseren og klikk på **Actions** fanen øverst (trykk på den grønne bekreftelsesknappen hvis GitHub spør om å aktivere arbeidsflyter første gang i en fork). Der ser du **CI kvalitetssjekk** fullføre med grønn hake på noen få sekunder.

Jobber du kun lokalt uten egen fork på GitHub, holder selve `git commit` kommandoen over slik at `demo-app/` har et rent utgangspunkt før Modul 5.

## Sjekkliste før du gjenbruker en ferdighet i egne prosjekter

Mappene du nå har liggende i `demo-app/.agents/skills/` og `lab/skills/clean-ui` bruker lokale `.agents/skills/` stier og kan kopieres rett inn i nye prosjekter. Se gjerne tilbake til [Hvor skal skills ligge](/lessons/01-modul-1-grunnlaget/06-hvor-bor-skills) når du velger mellom prosjektmappe og global mappe.

Gå raskt gjennom disse fire spørsmålene før du deler eller flytter en ferdighet videre.

1. Inneholder `SKILL.md` null prosjektnavn, null hardkodede stier til `lab/` og null hemmeligheter?
2. Er hovedfilen `SKILL.md` kort (under 100 til 150 linjer) med detaljerte faser lagt i `references/`?
3. Sier `description` øverst tydelig både *hva* ferdigheten gjør og *når* den skal aktiveres?
4. Returnerer alle skript i `scripts/` exit kode `0` ved grønt lys og `1` ved regelbrudd?

Kan du svare ja på alle fire, har du bygget en ren, flyttbar Agent Skill. Dermed er hele orkestreringskjeden på plass både lokalt og i CI. I neste modul løser vi hva som skjer når en agent har bygget kode over tid og du selv skal ta over tastaturet uten å miste oversikten.
