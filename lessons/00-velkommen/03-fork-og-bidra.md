---
title: "Arbeidsflyt i åpen kildekode"
description: "Slik forker du prosjektet til din egen GitHub konto, holder kopien oppdatert, og bidrar tilbake med Issues og Pull Requests."
order: 3
duration: "6 min"
kind: "fagstoff"
---

## Hvorfor du forker fremfor å klone direkte

Når du kloner et prosjekt du ikke eier direkte, får du feilmeldingen `Permission denied` så snart du prøver å kjøre `git push`. Ved å **forke** [github.com/yosang/agentic](https://github.com/yosang/agentic) oppretter GitHub din egen fullverdige kopi under din egen brukerkonto.

Det gir deg to fordeler med en gang. Du kan committe og pushe dine egne løsninger i `lab/` så ofte du vil, og du øver samtidig på den samme arbeidsflyten som brukes i åpne kildekodeprosjekter i arbeidslivet.

## Steg 1. Fork og klon din egen kopi

1. Gå til [github.com/yosang/agentic](https://github.com/yosang/agentic) og trykk på **Fork** øverst til høyre.
2. Klon din egen kopi ned til maskinen din (bytt ut `<ditt-brukernavn>` med ditt GitHub brukernavn).

```bash
git clone https://github.com/<ditt-brukernavn>/agentic.git
cd agentic
```

3. Leser du kurset på [agentic.yosmel.no](https://agentic.yosmel.no), trenger du ikke installere noe mer i rotmappen og kan åpne `agentic` rett i editoren din. Vil du derimot kjøre selve kursportalen lokalt på `http://localhost:3000`, installerer du pakkene og starter utviklingsserveren.

```bash
npm install
npm run dev
```

## Steg 2. Hold forken oppdatert med originalen

Hvis kurset får nye leksjoner eller feilrettinger senere, kan du hente dem ned til forken din ved å koble på originalprosjektet som `upstream` en gang.

```bash
git remote add upstream https://github.com/yosang/agentic.git
```

Når du senere vil hente siste nytt fra originalen, kjører du disse to kommandoene.

```bash
git fetch upstream
git merge upstream/main
```

## Steg 3. Meld inn feil med en Issue

Kommer du over en skrivefeil, en kommando som oppfører seg annerledes på Mac eller Windows, eller noe som var uklart forklart, åpner du en **Issue** på [github.com/yosang/agentic/issues](https://github.com/yosang/agentic/issues).

Skriv kort hvilken leksjon det gjelder, hva du kjørte, og hva som skjedde. En god feilmelding hjelper alle som kommer etter deg.

## Steg 4. Foreslå forbedringer med en Pull Request

Vil du rette en feil selv eller legge til et nytt eksempel som hjelper klassen, bruker du en egen branch slik at dine egne øvelser i `lab/` ikke blandes inn i forslaget.

1. Opprett en ny branch fra oppdatert `main`.

```bash
git checkout -b fiks/kort-beskrivelse
```

2. Gjør kun den konkrete endringen, commit den og push branchen til din egen fork.

```bash
git add <filene-du-endret>
git commit -m "Kort beskrivelse av endringen"
git push -u origin fiks/kort-beskrivelse
```

3. Åpne forken din på GitHub og trykk på **Compare & pull request** for å sende forslaget inn til `yosang/agentic`.

| Situasjon | Hva du bruker |
| :--- | :--- |
| Du vil jobbe med oppgavene i `lab/` for deg selv | Commit og push til din egen fork |
| Du fant en feil eller noe som bør forklares bedre | Opprett en **Issue** på `yosang/agentic` |
| Du har laget en konkret forbedring eller fiks | Lag egen branch og send en **Pull Request** |
