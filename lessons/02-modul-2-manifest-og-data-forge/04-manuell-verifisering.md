---
title: "Manuell verifisering"
description: "Hvorfor grønne agenttester ikke er nok, hvordan du tester endepunktet selv i Postman eller curl, og når en agent hopper over Fase 1."
order: 4
duration: "15 min"
kind: "lab"
---

## Hvorfor grønne tester ikke er hele sannheten

Etter Lab 4 svarer `npm test` med grønt lys. Likevel er det en viktig begrensning du alltid må huske når en KI agent skriver både koden og testene. Agenten tester kun det du ba om i bestillingen, aldri det du glemte å nevne.

Derfor avslutter du alltid en ny funksjon med å faktisk bruke appen selv som et menneske.

## Steg 1 Test den kjørende serveren i Postman eller terminalen

Start `demo-app` lokalt.

```bash
cd demo-app
npm start
```

Åpne Postman (eller en ny terminal med `curl`) og test tre konkrete kall mot `http://localhost:4000/api/tasks`.

1. Send en bevisst skrivefeil i nøkkelen (`tile` fremfor `title`) som en `POST` forespørsel.

```json
{
  "tile": "min nye oppgave"
}
```

Serveren skal avvise kallet med `400 Bad Request`.

2. Send en gyldig `POST` forespørsel med riktig felt.

```json
{
  "title": "min nye oppgave"
}
```

Serveren skal svare `201 Created` med den nye oppgaven.

3. Send nøyaktig den samme `POST` forespørselen en gang til, og hent deretter listen med `GET http://localhost:4000/api/tasks`.

Nå oppdager du noe de automatiske testene aldri fanget opp. Serveren lar deg opprette flere oppgaver med helt identisk tittel.

## Steg 2 Hva som skjer når du ber agenten fikse et edge case

Be nå agenten i den **samme chatten** om å hindre duplikate oppgavetitler. Her skjer det noe svært lærerikt.

Agenten hopper ofte rett forbi en ny Fase 1 plan, legger inn `409 Conflict` i `server.js`, legger til en ny test i `test.mjs` og kjører `npm test`.

![Agenten legger til duplikatsjekk med 409 Conflict og test uten ny Fase 1 godkjenning](/images/feature-slice-followup.jpg)

Det er to konkrete grunner til at agenten hoppet over Fase 1 her.

For det første befant du deg i den samme samtalen der Fase 1 allerede var godkjent for `POST /api/tasks`. Modellen tolket en 20 linjers duplikatsjekk som en liten justering på oppgaven dere allerede holdt på med, ikke en ny funksjon.

For det andre er setningen `STOP og vent på godkjenning` inne i `phase-1-plan.md` fortsatt bare myk tekst. Modellen følger den nesten alltid når du starter en ny oppgave og peker på ferdigheten, men tar ofte snarveier på oppfølgingsspørsmål senere i samme chat. Det er nettopp derfor **Modul 3 (Lab 5)** innfører en mekanisk fasesjekk med tilstandsfil på disk.

## Tommelfingerregelen erfarne utviklere bruker

At agenten hoppet over en tung planleggingsrunde for en 20 linjers fiks med ny test er ikke nødvendigvis feil i hverdagen. Det viktige er å vite når du krever full fasekontroll og når du slipper den løs.

| Situasjon | Anbefalt arbeidsmåte |
| :--- | :--- |
| Ny funksjon, nytt endepunkt eller endring over flere filer | Start en helt ny chat (holder kontekstvinduet under 30 prosent) og kall `feature-slice` så Fase 1 alltid stopper for godkjenning |
| Lite edge case eller justering på funksjonen du nettopp bygget | Helt greit at agenten retter direkte og kjører `npm test` i samme chat, så lenge `proof-verify` kontrollerer hele diffen før commit |

## Steg 3 Automatisk formatering i Fase 3 (slutt å rydde kode for hånd)

Når en `feature-slice` er ferdig, går du alltid inn i `demo-app/server.js` for å lese koden selv. Da legger du fort merke til at språkmodeller ofte skriver tettpakket kode med ujevnt innrykk.

Ikke lag en egen `SKILL.md` for å mase på modellen om mellomrom. Det er mekanisk arbeid som hører hjemme i et verktøy, ikke i en prompt. Slik kobler du **Prettier** rett inn i `demo-app`, manifestet og Fase 3 av `feature-slice` på fem minutter.

### 1. Installer Prettier som utviklingsverktøy i demo-app

Kjør denne kommandoen inne i `demo-app/` (den endrer ikke runtime koden, bare dev verktøy).

```bash
cd demo-app
npm install --save-dev prettier
```

### 2. Lag konfigurasjonsfilen demo-app/.prettierrc

Opprett filen `demo-app/.prettierrc` og lim inn innholdet under.

```json
{
  "tabWidth": 4,
  "semi": true,
  "singleQuote": false,
  "printWidth": 100
}
```

### 3. Legg til format kommando i demo-app/package.json

Oppdater `scripts` delen i `demo-app/package.json` slik at den ser slik ut.

```json
"scripts": {
  "start": "node server.js",
  "test": "node test.mjs",
  "format": "prettier --write ."
}
```

Test kommandoen med en gang inne i `demo-app/`.

```bash
npm run format
```

Du ser nå at Prettier skriver ut listen over filene den formaterte (`server.js`, `test.mjs`, `public/index.html`) med 4 mellomroms innrykk på under et sekund.

### 4. La project-init oppdage den nye kommandoen

Gå tilbake til roten av prosjektet (`cd ..`) og legg til en linje under `commands` inne i `lab/skills/project-init/scripts/discover.mjs`.

```javascript
format: scripts.format ? "npm run format" : null,
```

Kjør `discover.mjs` på nytt slik at manifestet oppdateres automatisk.

```bash
node lab/skills/project-init/scripts/discover.mjs demo-app lab/manifests/demo-app.manifest.json
```

Åpne `lab/manifests/demo-app.manifest.json` og bekreft at `"format": "npm run format"` nå dukker opp under `commands`.

### 5. Koble formatering inn i Fase 3 og lesbarhet inn i Fase 2

Oppdater punkt 1 i `lab/skills/feature-slice/references/phase-3-verify.md` slik at Fase 3 alltid formaterer koden automatisk før testene kjøres.

```markdown
1. Kjør alle tilgjengelige kommandoer fra `manifest.commands` i rekkefølgen
   `format`, `test`, `typecheck`, `lint`, `build`. Hopp kun over kommandoer
   som er `null`.
```

Legg deretter til ett punkt nederst i `lab/skills/feature-slice/references/phase-2-build.md` for de to tingene en formaterer *ikke* kan gjøre for deg.

```markdown
5. Legg til en kort JSDoc blokk over nye hjelpefunksjoner og tomme linjer
   mellom logiske steg så koden er lett å lese ved manuell gjennomgang.
```

Nå tar Prettier seg av innrykk og tegnsetting 100 prosent mekanisk i hver eneste Fase 3, mens `phase-2-build.md` styrer struktur og kommentarer.

Stopp serveren med `Ctrl + C` når du har bekreftet i Postman at duplikater nå gir `409 Conflict`.
