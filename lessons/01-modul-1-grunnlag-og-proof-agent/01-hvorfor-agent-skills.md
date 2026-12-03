---
title: "Hvorfor Agent Skills og første oppsett"
description: "Start fra null. Forstå forskjellen på chat, AGENTS.md og SKILL.md, og verifiser at øvingsprosjektet demo-app kjører lokalt."
order: 1
duration: "12 min"
kind: "fagstoff"
---

## Læringsmål for leksjonen

Etter denne leksjonen vet du nøyaktig hva en `SKILL.md` mappe er, hvorfor den slår lange engangsprompter, og du har verifisert at øvingsprosjektet `demo-app/` fungerer på maskinen din.

## Problemet alle møter med KI i utvikling

Når du åpner en ny chat i en kodeeditor, starter språkmodellen alltid helt blank. Du forklarer hvordan du liker at kode skal skrives, hvilke språkregler du følger og hvordan tester skal kjøres. Så snart du åpner en ny samtale neste dag, er alt glemt.

Mange løser dette første steget ved å legge en `AGENTS.md` (eller `.cursorrules`) i roten av prosjektet. Det er nyttig for regler som alltid gjelder i akkurat det ene prosjektet, men det skaper to problemer når du jobber på flere prosjekter.

1. Alle instruksjoner lastes inn i minnet på hver eneste melding, selv når de ikke er relevante. Etter hvert som kontekstvinduet fylles opp, begynner modellen å glemme viktige detaljer.
2. En regel du forbedrer i ett prosjekt må kopieres manuelt til alle andre prosjekter du jobber med.

## Hva en SKILL.md mappe faktisk er

En **Agent Skill** er ganske enkelt en liten mappe med en `SKILL.md` fil og eventuelt to undermapper kalt `references/` og `scripts/`.

```text
min-ferdighet/
├── SKILL.md          # Kort hovedfil med YAML øverst og stegvis oppskrift
├── references/       # Ekstra sjekklister eller maler som kun leses ved behov
└── scripts/          # Små skript i Node eller Bash som gjør eksakte sjekker
```

Grunnen til at denne strukturen fungerer så godt heter gradvis innlasting, på engelsk *progressive disclosure*. En agent leser filene i tre steg i stedet for å laste alt på én gang.

| Steg | Hva agenten leser | Hvorfor det sparer kontekst |
| :--- | :--- | :--- |
| Ved oppstart | Kun `name` og `description` øverst i `SKILL.md` | Koster bare 20 til 40 ord per ferdighet |
| Når oppgaven treffer | Resten av selve `SKILL.md` (helst under 100 til 150 linjer) | Lastes bare når du faktisk ber om den typen jobb |
| Under utførelse | Kun den ene filen i `references/` eller det ene skriptet i `scripts/` som trengs | Tunge tabeller og sjekker holdes helt ute av minnet ellers |

Fordi alt er vanlige tekstfiler og standard skript, fungerer den samme mappen på tvers av Antigravity, GitHub Copilot, Claude Code og Cursor. Det er kjernen i prinsippet *Build once, run on any agent*.

## Sjekk at verktøyene og demo-app er klare

I denne workshopen bruker vi øvingsprosjektet `demo-app/` som ligger rett i dette repoet. Det har null eksterne avhengigheter og krever kun Node 20 eller nyere.

Åpne terminalen i roten av dette repoet og kjør disse to kommandoene.

```bash
node -v
cd demo-app && npm test
```

Du skal se et versjonsnummer som `v22.x.x` (eller `v20.x.x`) og følgende svar fra testen.

```text
Alle tester i demo-app bestod.
```

Hvis du vil se selve øvingsappen i nettleseren, kan du starte den med `npm start` inne i `demo-app/` og åpne `http://localhost:4000`, og deretter trykke `Ctrl + C` for å stoppe den igjen. Du er nå klar for neste leksjon.
