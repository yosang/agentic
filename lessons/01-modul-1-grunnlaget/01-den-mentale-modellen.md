---
title: "Den mentale modellen"
description: "Hvorfor et stort kontekstvindu skaper støy, og hvordan du fordeler arbeidet rent mellom chat, AGENTS.md, verktøy og Agent Skills."
order: 1
duration: "6 min"
kind: "fagstoff"
---

## Kontekstvinduet har en pris

En språkmodell husker ingenting fra forrige samtale, og i samtalen du har åpen nå har den et begrenset kontekstvindu. Alt du laster inn på forhånd konkurrerer om oppmerksomheten med selve koden agenten skal skrive eller feilsøke.

Legger du inn en instruksjonsfil på 500 linjer ved oppstart, må modellen lese alle 500 linjene på hver eneste melding, selv når du bare ber den flytte en knapp. Når kritiske arkitekturkrav ligger begravd sammen med tretti små stilpreferanser, mister modellen fokus, glemmer viktige sjekker eller skriver unødvendig komplisert kode.

## Tre verktøy med hver sin jobb

Derfor skiller erfarne utviklere tydelig mellom hva som skal ligge fast i minnet og hva som bare hentes frem ved behov.

| Verktøy | Når det lastes inn | Hva som hører hjemme her |
| :--- | :--- | :--- |
| **Chat** | Kun i samtalen du har åpen nå | Konkret bestilling for oppgaven du løser her og nå. Forsvinner når chatten lukkes. |
| **`AGENTS.md`** | Alltid ved oppstart i prosjektet | Kun de faste rammene i akkurat dette prosjektet (mappestruktur, arkitektur og testkommando). Hold den kort, under 50 til 80 linjer. |
| **Agent Skills (`SKILL.md`)** | Kun tittel og kort beskrivelse ved oppstart | Faste prosedyrer, sjekklister og skript som først åpnes når oppgaven faktisk treffer. |

## Fire spørsmål før du skriver en regel

1. Må agenten vite dette på **hver eneste oppgave** i dette prosjektet? Legg en kort linje i `AGENTS.md`.
2. Kan et verktøy sjekke det mekanisk med **ja eller nei**? Bruk et verktøy fremfor lange tekstforklaringer.
3. Er dette en fast prosedyre som **bare trengs for bestemte jobber**? Pakk den som en egen `SKILL.md` så den ikke stjeler plass til vanlig.
4. Er det bare en detalj i lokal kode (som `for...of` mot `.map()`)? Ikke skriv noen regel. Mindre detaljstyring gir renere problemløsning.

Før vi skriver vår egen `AGENTS.md` i Lab 1, tar vi en rask kikk på en ekte `AGENTS.md` som allerede ligger åpen i roten av dette prosjektet.
