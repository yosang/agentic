---
title: "De fire modenhetsnivåene"
description: "Oversikt over trappen fra rene tekstregler til Node skript, manifester og uavhengig kontroll, pluss en rask sjekk av demo-app før Modul 2."
order: 6
duration: "7 min"
kind: "fagstoff"
---

## Fra regler i tekst til pålitelige arbeidsflyter

Du har nå prøvd både en slank `AGENTS.md` i Lab 1 og din første flyttbare `SKILL.md` i Lab 2. Det alene gir et stort løft i kvalitet, men rene tekstregler har en tydelig grense. Språkmodellen må fortsatt huske hver regel selv og vurdere med eget skjønn om den fikk med seg alt.

GitHub sin praktiske guide til Agent Skills (presentert av Andrea Griffiths og Shishir Tewari) viser fire tydelige nivåer som tar deg fra tekstregler til produksjonssikre arbeidsflyter.

| Nivå | Hva oppsettet inneholder | Hvor i kurset du bygger det |
| :--- | :--- | :--- |
| Nivå 1 Kvalitetsrammer | Ren tekst i `AGENTS.md` eller `SKILL.md` | Modul 1 (Lab 1 og Lab 2 er allerede unnagjort) |
| Nivå 2 Faseinndelt arbeidsflyt | Tydelige steg med stoppunkt der du godkjenner planen før kode skrives | Modul 3 (**Data Forge** og `feature-slice`) |
| Nivå 3 Manifest og skript | Prosjektdata skilles ut i en egen JSON fil, og små Node skript tar mekaniske sjekker | Modul 2 og Modul 3 (`check-copy.mjs` og `discover.mjs`) |
| Nivå 4 Uavhengig kontroll | En helt separat agent uten chathistorikk kontrollerer rå `git diff` mot bestillingen | Modul 2 (**Proof Agent** og `proof-verify`) |

## Regelen som skiller skjønn fra presisjon

Et godt prinsipp gjennom resten av workshopen er å spørre seg selv om en oppgave krever **skjønn** eller **mekanisk presisjon**.

- Oppgaver som krever skjønn (strukturere CSS filer, luke ut fylltekst, skrive en plan for et nytt API endepunkt) hører hjemme i `AGENTS.md` og `SKILL.md`.
- Oppgaver som krever mekanisk presisjon (finne forbudte tegn med eksakt linjenummer, hente rå `git diff`, formatere innrykk eller kjøre tester) hører hjemme i små skript i `scripts/` og faste verktøy.

## Klargjør demo-app før Modul 2

Fra og med Modul 2 skrur vi opp et hakk og bygger små sjekkskript i Node. Da bruker vi øvingsprosjektet `demo-app/` som ligger i dette prosjektet. Det krever ingen eksterne pakker, kun Node 20 eller nyere.

Åpne terminalen i roten av prosjektet og kjør disse to kommandoene for å bekrefte at alt er klart.

```bash
node -v
cd demo-app && npm test
```

Du skal se et versjonsnummer som `v22.x.x` (eller `v20.x.x`) og følgende svar fra testen.

```text
Alle tester i demo-app bestod.
```

Vil du se øvingsappen i nettleseren, starter du den med `npm start` inne i `demo-app/`, åpner `http://localhost:4000`, og trykker `Ctrl + C` for å stoppe den igjen.
