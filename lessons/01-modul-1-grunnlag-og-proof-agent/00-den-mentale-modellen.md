---
title: "Den mentale modellen"
description: "Hvorfor vi skiller mellom det en agent alltid må vite og det den først henter frem når oppgaven krever det."
order: 0
duration: "6 min"
kind: "fagstoff"
---

## Kontekstvinduet er et begrenset minne

Når en språkmodell jobber, har den et begrenset kontekstvindu. Alt du legger inn i det vinduet konkurrerer om oppmerksomheten til modellen. Jo mer støy som ligger der fra før, desto lettere mister modellen fokus på selve koden den skal skrive eller feilsøke akkurat nå.

Derfor skiller erfarne utviklere tydelig mellom tre ulike måter å gi en agent kunnskap på.

| Nivå | Hverdagssammenligning | Hvordan det fungerer for agenten |
| :--- | :--- | :--- |
| Chat | Beskjeder gitt muntlig i farta | Raskt der og da, men forsvinner så snart samtalen lukkes |
| `AGENTS.md` | Husordensregler på kjøleskapet | Nyttig for regler som gjelder alltid i akkurat dette huset, men blir tungt å lese hver gang du bare skal smøre en brødskive |
| Agent Skills | Innholdsfortegnelse og oppskriftsbok | Agenten har bare overskriften og beskrivelsen i minnet, velger riktig oppskrift når oppgaven dukker opp, og blar opp akkurat den siden eller kjører akkurat det verktøyet som trengs |

## Hva dette gir i praksis

Når du bygger opp kunnskapen som en oppskriftsbok med `SKILL.md`, `references/` og `scripts/`, merker du tre tydelige forskjeller med en gang.

Lavere støy i konteksten gjør at modellen slipper å veie irrelevante regler mot oppgaven den løser akkurat nå.

Bedre presisjon når oppgaven blir kompleks kommer av at detaljerte sjekklister, eksempler og sjekkskript ligger klare i undermapper og hentes først inn når situasjonen krever det.

Gjenbruk uten kopiering betyr at selve kartet og oppskriftene vedlikeholdes på ett sted, og brukes likt på tvers av mange prosjekter uten at kopier driver fra hverandre.

I neste leksjon ser du nøyaktig hvordan denne oppskriftsboka er skrudd sammen som filer og mapper, og vi tester at øvingsprosjektet `demo-app/` kjører lokalt.
