---
title: "Fra lab til ekte automatikk"
description: "Slik tar du copy-guard og proof-verify fra manuell testing i lab til automatisk oppdagelse, regler og hooks i ekte agentmiljøer."
order: 6
duration: "10 min"
kind: "fagstoff"
---

## Fra manuell kommando til ekte agentflyt

I Lab 2 og Lab 3 kjørte du skriptene `check-copy.mjs` og `prepare-diff.mjs` manuelt i terminalen for å forstå nøyaktig hva som skjer under panseret. I vanlig utvikling trenger du ikke skrive de kommandoene selv.

Prøv å legge inn en liten feil i `demo-app/server.js` (for eksempel kommentere ut `return;` etter `res.end(...)` på `/api/tasks`), og be KI agenten din i editoren om å kontrollere diffen etter reglene i `proof-verify`. Da kjører agenten `prepare-diff.mjs` selv, starter en separat kontrollagent (subagent), kjører `npm test`, og rapporterer `### FAIL` med eksakt fil, linjenummer og feilmelding.

## Hvorfor ferdighetene i lab ikke kjører av seg selv ennå

Hvis du lurer på hvorfor `copy-guard` og `proof-verify` ikke slo inn helt automatisk med en gang du redigerte en fil, skyldes det tre helt konkrete mekanismer i hvordan agentverktøy som Antigravity, Claude Code, Cursor og GitHub Copilot fungerer.

For det første skanner agenten kun prosjektet du har åpent som aktivt workspace (pluss dine globale innstillinger) ved oppstart. Ferdigheter som ligger i en annen mappe på disken blir ikke synlige i konteksten.

For det andre er `lab/skills/` vår egen treningsmappe i denne workshopen, ikke en standard sti som editoren skanner automatisk. Skal ferdigheter oppdages av seg selv i et prosjekt, oppretter du mappen `.agents/` helt i roten av prosjektet, rett ved siden av `package.json` og `README.md` (samme sted som `.git/` og `.github/`).

```text
mitt-prosjekt/
├── .agents/
│   └── skills/
│       ├── copy-guard/
│       │   ├── SKILL.md
│       │   └── scripts/
│       └── proof-verify/
│           ├── SKILL.md
│           └── scripts/
├── package.json
└── README.md
```

Vil du heller at ferdigheten skal gjelde i alle prosjekter du åpner, legger du den i brukerens globale skills mappe under hjemmemappen din (`C:\Users\<brukernavn>\.gemini\config\skills\` på Windows, eller `~/.gemini/config/skills/` på Mac og Linux for Antigravity).

For det tredje lastes bare `name` og `description` inn i minnet ved oppstart selv når en ferdighet er oppdaget. Ber du om en ren diff kontroll uten å redigere tekstfiler, vil ikke `copy-guard` slå inn fordi beskrivelsen sier at den skal kjøre *etter redigering av tekstfiler*.

## Tre nivåer av automatikk i ekte prosjekter

Når du senere skal ta med deg det du bygde i Lab 2 og Lab 3 inn i et ekte prosjekt, velger du hvor sterkt sjekkene skal håndheves. I Modul 2 og Modul 3 holder vi oss kun på **Nivå 1** for ferdighetene slik at du blir helt trygg på `SKILL.md` formatet. **Nivå 2** og **Nivå 3** for sjekkskriptene setter du i system i **Lab 8** mot slutten av Modul 4.

| Nivå | Mekanisme | Hvor den bor | Hvor du lærer det |
| :--- | :--- | :--- | :--- |
| Nivå 1 Oppdagelse | Flyttbare `SKILL.md` mapper | `.agents/skills/<navn>/SKILL.md` eller globalt | Modul 2 og Modul 3 (her er vi nå) |
| Nivå 2 Faste regler | Prosjektinstruks som alltid er lastet | `AGENTS.md` i prosjektmappen | Modul 1 (grunnlag) og Modul 4 (Lab 8) |
| Nivå 3 Deterministisk automatikk | Livssyklus hooks som kjører skript etter filredigering | Verktøyets hook konfigurasjon (for eksempel `hooks.json`) | Modul 4 (Lab 8) |

## Slik bruker du dette videre i workshopen

Vi lar med vilje ferdighetene ligge i `lab/skills/` gjennom resten av kurset slik at alt holdes ryddig og isolert mens du lærer. I Modul 3 bygger du **Data Forge** mønsteret med prosjektmanifester og faseinndelt utvikling, og i Modul 4 og 5 tar du steget videre med tilstandsfil, GitHub Actions, hooks og kodekart.
