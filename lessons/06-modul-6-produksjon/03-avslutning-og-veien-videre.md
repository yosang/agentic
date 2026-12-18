---
title: "Avslutning og veien videre"
description: "Oppsummering av hele kjeden du har bygget, hvordan du tar den med inn i hverdagen, en siste utfordring og hvordan du kan bidra videre."
order: 3
duration: "6 min"
kind: "fagstoff"
---

## Gratulerer, du er i mål

Du har jobbet deg gjennom workshopen fra din aller første `AGENTS.md` til en komplett, praktisk utviklingsflyt med korte faser, uavhengig kontroll, lokale hooks, CI, `ARCHITECTURE.md` og `ADR`.

## Hele kjeden du har bygget

I stedet for løse tips i en chat har du nå satt sammen en hel arkitektur der hver del har en tydelig jobb.

| Del i kjeden | Hvor den bor | Hva den gjør for deg |
| :--- | :--- | :--- |
| **Faste prosjektregler (Nivå 2)** | `AGENTS.md` | Holder faste krav, testkommandoer og snubletråder synlige i hver chat uten å fylle kontekstvinduet |
| **Prosjektkart (Nivå 1)** | `project-init` og `project.manifest.json` | Skanner `package.json` og mappestruktur (mest nyttig i store monorepoer eller mot eksterne skjemaer) |
| **Faseinndelt bygging (Nivå 1)** | `feature-slice` + ny chat per oppgave | Tvinger frem godkjent plan i Fase 1, fokusert bygging i Fase 2 og stabilisering i Fase 3 |
| **Mekanisk kvalitetssjekk (Nivå 3)** | `PreToolUse`, `Stop` hook og `.github/workflows/ci.yml` | Blokkerer destruktive kommandoer lokalt og krever grønne tester og Prettier før avslutning og merge |
| **Uavhengig kontroll (Nivå 1 og 2)** | `proof-verify`, `prepare-diff.mjs` og `proof.json` | Sender rå `git diff` til en blank kontrollagent uten chathistorikk som svarer `PASS`, `FAIL` eller `PARTIAL` |
| **Eierskap og overtakelse (Nivå 1 og 2)** | `architecture-docs`, `ARCHITECTURE.md` og `docs/adr.md` | Holder moduloversikt og kompakte ADR beslutninger oppdatert kun ved reelle arkitekturendringer |

## Fire prinsipper som varer

Bak alle filene og skriptene ligger fire enkle prinsipper som varer lenger enn både dagens modeller og dagens editorer.

1. **Kort kontekst slår lange prompter.** Gradvis innlasting (*progressive disclosure*) i `.agents/skills/` gjør at agenten kun laster det den faktisk trenger akkurat nå.
2. **La modeller bruke skjønn og la skript ta fakta.** Språkmodeller er sterke på problemløsning, men svake på å huske mekaniske regler i lange chatter. Små skript, tester, lintere og formatere tar aldri feil.
3. **Bruk de tre kontrollnivåene bevisst.** **Nivå 1** (`SKILL.md`) for arbeidsflyter ved behov, **Nivå 2** (`AGENTS.md`) for faste prosjektregler, og **Nivå 3** (hooks og GitHub Actions) som siste sikkerhetsnett for det som aldri får lov til å glippe.
4. **Du eier koden.** En god arbeidsflyt lar deg beholde oversikten slik at du eller en kollega kan ta over tastaturet på 30 sekunder når det virkelig gjelder.

Når du skal **lage helt nye ferdigheter selv**, trenger du ikke starte med en tom fil og gjette alle regler på forhånd. Løs oppgaven en gang sammen med agenten i en vanlig chat og rett opp feilene underveis til resultatet sitter. Før du lukker samtalen, ber du agenten oppsummere det som fungerte og feilene dere rettet som en ny, slank `SKILL.md` i `.agents/skills/`.

Før du åpner en Pull Request eller sender en endring til produksjon, ta en enkel sjekk med lukket editor. Kan du forklare med egne ord hvorfor datamodellen, rammene og sikkerhetssjekken er bygget som de er, og skrive videre i filene uten hjelp? Hvis svaret er nei, har agenten tatt faglige valg du selv skulle tatt.

## Foretrekker du videoformat

Innholdet i denne workshopen er også videreutviklet til et komplett, praktisk videokurs på **Utdannet.no** (*Strukturert utvikling med KI agenter*), med korte steg for steg videoer, quizer, huskekort og ferdige Git grener per kapittel. Du finner kurset og flere oppdateringer på [kursholderprofilen min på Utdannet.no](https://utdannet.no/kursholdere/yosmel-chiang).

## Spørsmål, tilbakemeldinger og bidrag

Denne workshopen er et levende, åpent kildekodeprosjekt, og tilbakemeldinger fra deg som har gått gjennom den gjør den bedre for alle som kommer etter.

- Har du spørsmål rundt innholdet, fant en feil eller stusset over en forklaring, opprett gjerne en **Issue** på [github.com/yosang/agentic/issues](https://github.com/yosang/agentic/issues).
- Har du forslag til forbedringer, flere eksempler eller rettelser du vil bidra med selv, er en **Pull Request** på [github.com/yosang/agentic](https://github.com/yosang/agentic) hjertelig velkommen.

<details>
<summary>Psst... kommet helt hit? Klikk her for et lite easter egg og en siste utfordring</summary>

Frem til nå har du jobbet med labber og en `demo-app` som du bygde opp selv. Vil du teste oppsettet på en **ekte kodebase** som allerede er i bruk, kan du bryne deg på selve kursportalen du sitter i akkurat nå.

Jeg skulle gjerne hatt en funksjon der man kan **åpne og lukke sidenavigasjonen** på desktop, slik at innholdet i kursportalen blir sentrert og fritt for distraksjoner når man leser.

Slik går du frem:

1. **Åpne `agentic` i eget workspace.** Opprett en ny branch fra `main` (for eksempel `git checkout -b funksjon/skjul-sidemeny`).
2. **Sett opp `.agents/skills/` og reglene dine.** Kopier inn ferdighetene du faktisk trenger (for eksempel `feature-slice` og `proof-verify`) i `.agents/skills/`.
3. **Bygg videre på eksisterende `AGENTS.md`.** I rotmappen ligger det allerede en `AGENTS.md` generert av Next.js. La den eksisterende blokken ligge i fred, og legg til dine egne prosjektregler under (som å kjøre `npm run typecheck`, følge stilen i `app/globals.css` og bevare mobilmenyen).
4. **Fyr løs og test manuelt.** Kjør `npm install` og `npm run dev`, åpne kursportalen lokalt på `http://localhost:3000` og test løsningen grundig selv i nettleseren.
5. **Send inn en Pull Request.** Legg kun til filene som tilhører selve funksjonen i commiten din (så øvelsene dine i `lab/` og `.agents/` ikke blir med) og send en **Pull Request** på [github.com/yosang/agentic](https://github.com/yosang/agentic).

Lykke til!

</details>

Igjen, gratulerer med å ha kommet deg helt gjennom workshopen, og masse lykke til videre med utviklingen.
