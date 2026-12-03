---
title: "De fire modenhetsnivåene"
description: "Oversikt over trappen fra enkle tekstregler opp til skript, manifester og uavhengig kontroll gjennom resten av workshopen."
order: 5
duration: "6 min"
kind: "fagstoff"
---

## Fra regler i tekst til pålitelige arbeidsflyter

Du har nå prøvd en enkel tekstbasert styring med `AGENTS.md` i Lab 1. Det gir et langt bedre utgangspunkt enn løse chatmeldinger, men ren tekst alene har fortsatt en begrensning. Språkmodellen må selv huske alle detaljene og gjette om den fulgte dem.

GitHub sin praktiske guide til Agent Skills (presentert av Andrea Griffiths og Shishir Tewari) viser fire tydelige nivåer som tar deg fra enkle tekstregler til produksjonssikre arbeidsflyter.

| Nivå | Hva oppsettet inneholder | Hvor i kurset du bygger det |
| :--- | :--- | :--- |
| Nivå 1 Kvalitetsrammer | Ren tekst i `AGENTS.md` eller `SKILL.md` | Modul 1 (Lab 1 med `minimal-css` er unnagjort) |
| Nivå 2 Faseinndelt arbeidsflyt | Tydelige steg med stoppunkt der du godkjenner planen før kode skrives | Modul 3 (**Data Forge** og `feature-slice`) |
| Nivå 3 Manifest og skript | Prosjektdata skilles ut i en egen JSON eller YAML fil, og små Node skript tar mekaniske sjekker | Modul 2 og Modul 3 (`check-copy.mjs` og `discover.mjs`) |
| Nivå 4 Uavhengig kontroll | En helt separat agent uten chathistorikk kontrollerer rå `git diff` mot bestillingen | Modul 2 (**Proof Agent** og `proof-verify`) |

## Regelen som skiller skjønn fra presisjon

Et godt prinsipp gjennom resten av workshopen er å spørre seg selv om en oppgave krever **skjønn** eller **mekanisk presisjon**.

- Oppgaver som krever skjønn (strukturere CSS filer, velge gode variabelnavn, skrive en plan for et nytt API endepunkt) hører hjemme i `AGENTS.md` og `SKILL.md`.
- Oppgaver som krever mekanisk presisjon (finne forbudte tegn med linjenummer, hente rå `git diff`, formatere innrykk eller kjøre tester) hører hjemme i små skript i `scripts/` og faste verktøy.

I Modul 2 bygger du både ditt første sjekkskript i Node og din egen uavhengige **Proof Agent**.
