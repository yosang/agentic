---
title: "Veikartet gjennom resten av kurset"
description: "Skillet mellom skjønn og mekanisk presisjon, en oversikt over byggeklossene i Modul 2 til 5, og en rask sjekk av demo-app før vi går videre."
order: 7
duration: "7 min"
kind: "fagstoff"
---

## Fra rene tekstregler til pålitelige arbeidsflyter

Du har nå prøvd både en slank `AGENTS.md` i Lab 1 og din første flyttbare `SKILL.md` i Lab 2. Det alene gir et merkbart løft i kvalitet, men rene tekstregler har en tydelig grense. Språkmodellen må fortsatt huske hver regel selv og vurdere med eget skjønn om den fikk med seg alt.

I GitHub sin praktiske guide til Agent Skills (skrevet av ingeniørene Andrea Griffiths og Shishir Tewari basert på arbeid hos GitHub og Procore) vises hvordan man bygger videre lag for lag når prosjekter vokser. Slik henger resten av workshopen sammen.

| Modul | Hva vi kobler på | Hvorfor det trengs |
| :--- | :--- | :--- |
| **Modul 1. Grunnlaget** | Korte rammer i `AGENTS.md` og flyttbare `SKILL.md` mapper | Holder kontekstvinduet rent og gjenbruker kunnskap (unnagjort!) |
| **Modul 2. Proof Agent** | Små Node skript for mekaniske sjekker og en uavhengig kontrollagent | Fanger opp konkrete feil uten gjetting og lar en separat agent sjekke rå `git diff` |
| **Modul 3. Data Forge** | Prosjektmanifest og bygging i korte, godkjente faser | Skiller prosjektdata ut av ferdighetene og hindrer at agenten spinner av gårde i feil retning |
| **Modul 4 og 5. Orkestrering og eierskap** | Tilstandsfil, GitHub Actions, hooks og passivt kodekart | Låser de viktigste reglene fast og gjør det enkelt å ta over koden selv senere |

## Regelen som skiller skjønn fra presisjon

Et godt prinsipp gjennom resten av workshopen er å spørre seg selv om en oppgave krever **skjønn** eller **mekanisk presisjon**.

- Oppgaver som krever skjønn (strukturere CSS filer, luke ut fylltekst, vurdere sikkerhet i en ny rute eller skrive en plan for en ny funksjon) hører hjemme i `AGENTS.md` og `SKILL.md`.
- Oppgaver som krever mekanisk presisjon (finne forbudte tegn med eksakt linjenummer, hente rå `git diff`, formatere innrykk eller kjøre tester) hører hjemme i små skript i `scripts/` og faste verktøy.

## Klargjør demo-app før Modul 2

Fra og med Modul 2 skrur vi opp et hakk og bygger små sjekkskript i Node. Da bruker vi øvingsprosjektet `demo-app/` som følger med i repoet. Det krever ingen eksterne pakker fra start, kun Node 20 eller nyere.

Åpne terminalen i roten av `agentic` og kjør disse kommandoene linje for linje for å bekrefte at alt virker på maskinen din (fungerer likt i både PowerShell og Mac eller Linux).

```bash
node -v
cd demo-app
npm test
cd ..
```

Du skal se et versjonsnummer som `v22.x.x` (eller `v20.x.x`) og følgende svar fra testen.

```text
Alle tester i demo-app bestod.
```

Vil du se øvingsappen i nettleseren, kjører du `cd demo-app` etterfulgt av `npm start`, åpner `http://localhost:4000`, og trykker `Ctrl + C` (og `cd ..`) når du er klar for å bygge ditt første skript i Modul 2.
