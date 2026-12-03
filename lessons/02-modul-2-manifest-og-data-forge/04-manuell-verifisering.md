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

## Steg 3 Les gjennom koden og slutt å håndformatere

Når en `feature-slice` er ferdig, går du alltid inn i filene (som `demo-app/server.js`) og leser koden med egne øyne. Da legger du fort merke til en typisk uvane hos språkmodeller. De skriver ofte tettpakket kode uten luft mellom logiske blokker, slik at det føles tungt å lese.

Fristelsen er å lage en ny `SKILL.md` som ber modellen om 4 mellomrom og tomme linjer før hver `if` og `return`. Det er feil verktøy for jobben, fordi det bryter regelen fra Modul 1 om **skjønn mot mekanisk presisjon**. En språkmodell som blir bedt om formatering i ren tekst treffer kanskje syv av ti ganger og bruker unødvendig kontekst hver runde.

Del heller ansvaret rent i to.

| Hva du vil ha ryddig | Hvem som gjør jobben | Slik setter du det opp i egne prosjekter |
| :--- | :--- | :--- |
| Innrykk (for eksempel 4 mellomrom), anførselstegn og luft mellom kodeblokker | Et deterministisk verktøy (Prettier eller ESLint `padding-line-between-statements`) | Legg en `.prettierrc` (`"tabWidth": 4`) i prosjektet og la kommandoen kjøre automatisk i **Fase 3** av `feature-slice` eller via en hook i Modul 3 |
| God struktur, tidlige `return`, JSDoc på hjelpefunksjoner og *hvorfor* kommentarer | Kort regel i en arkitekturferdighet eller `AGENTS.md` | Skriv 2 til 3 konkrete linjer om lesbarhet, siden en formaterer ikke kan skrive JSDoc eller dele opp lange funksjoner for deg |

Da snapper koden automatisk på plass i din foretrukne stil på under et tidels sekund, og når du åpner filen for manuell lesing etter en `feature-slice`, kan du bruke tiden din på logikk og sikkerhet fremfor mellomrom.

Stopp serveren med `Ctrl + C` når du har bekreftet i Postman at duplikater nå gir `409 Conflict`.
