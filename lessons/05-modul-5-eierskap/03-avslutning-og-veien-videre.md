---
title: "Avslutning og veien videre"
description: "Oppsummering av hele kjeden du har bygget gjennom fem moduler, hvordan du tar den med inn i hverdagen, og hvordan du kan bidra videre."
order: 3
duration: "8 min"
kind: "fagstoff"
---

## Gratulerer, du er i mål

Du har jobbet deg gjennom alle fem modulene og ti praktiske labber, fra din aller første `AGENTS.md` til en komplett, selvgående utviklingsflyt med faser, tilstandsfil, uavhengig kontroll, hooks, CI og passivt kodekart. Det er ingen liten prestasjon.

## Hele kjeden du har bygget

I stedet for løse tips i en chat har du nå satt sammen en hel arkitektur der hver del har en tydelig jobb.

| Del i kjeden | Hvor den bor | Hva den gjør for deg |
| :--- | :--- | :--- |
| **Faste prosjektregler (Nivå 2)** | `AGENTS.md` | Holder faste krav, testkommandoer og snubletråder synlige i hver chat uten å fylle kontekstvinduet |
| **Prosjektkart (Nivå 1)** | `project-init` og `project.manifest.json` | Skanner `package.json` og mappestruktur så agenten aldri gjetter kommandoer |
| **Faseinndelt bygging (Nivå 1)** | `feature-slice`, `.build-state/` og `verify-phase.mjs` | Tvinger frem godkjent plan i Fase 1, fokusert bygging i Fase 2 og mekanisk fasesjekk mellom økter |
| **Mekanisk kvalitetssjekk (Nivå 3)** | `copy-guard`, hooks og GitHub Actions | Fanger regelbrudd deterministisk med `exit 0` eller `1`, både lokalt via `Stop` hook og i CI |
| **Uavhengig kontroll (Nivå 1 og 2)** | `proof-verify`, `prepare-diff.mjs` og `proof.json` | Sender rå `git diff` til en blank kontrollagent uten chathistorikk som svarer `PASS`, `FAIL` eller `PARTIAL` |
| **Eierskap og overtakelse (Nivå 1 og 2)** | `architecture-trail`, `docs/README.md` og `developerlog.md` | Holder `Ctrl+F` kodekart og kompakte ADR beslutninger oppdatert kun ved reelle arkitekturendringer |

Sammen danner disse seks delene en lukket sløyfe: du beskriver hva brukeren trenger, godkjenner en kort plan, lar agenten bygge og teste innenfor faste rammer, lar en uavhengig kontrollagent og en hook vokte grensene, og sitter igjen med kode du selv forstår og eier.

## Hva du har lært under panseret

Bak alle filene og skriptene ligger fire enkle prinsipper som varer lenger enn både dagens modeller og dagens editorer.

1. **Kort kontekst slår lange prompter.** Gradvis innlasting (*progressive disclosure*) i `.agents/skills/` gjør at agenten kun laster det den faktisk trenger akkurat nå.
2. **La modeller bruke skjønn og la skript ta fakta.** Språkmodeller er sterke på problemløsning, men svake på å huske mekaniske regler i lange chatter. Små Node skript tar aldri feil.
3. **Bruk de tre kontrollnivåene bevisst.** **Nivå 1** (`SKILL.md`) for arbeidsflyter ved behov, **Nivå 2** (`AGENTS.md`) for faste prosjektregler, og **Nivå 3** (hooks og GitHub Actions) som siste sikkerhetsnett for det som aldri får lov til å glippe.
4. **Du eier koden.** En god arbeidsflyt handler ikke om å gi fra seg kontrollen, men om å beholde oversikten slik at du kan ta over tastaturet på 20 sekunder når det virkelig gjelder.

## Slik oversetter du dette til daglig praksis

Du trenger ikke kopiere hele verktøykassen inn i hvert eneste nye prosjekt på dag en. Start lett og bygg på etter hvert som prosjektet vokser.

- **Dag 1 i et nytt prosjekt:** Legg inn en kort `AGENTS.md` på under 20 linjer med testkommandoer og de viktigste sikkerhetsreglene, og ta med deg `feature-slice` og `architecture-trail` i `.agents/skills/`.
- **Når prosjektet får flere filer eller medutviklere:** Legg til `proof-verify` med en enkel `proof.json` for de mest kritiske filene, og sett opp en rask GitHub Actions sjekk på `push` og `pull_request`.
- **Når en feil aldri må skje:** Lag et lite deterministisk skript og koble det på som en hook eller CI port.
- **Vil du øve mer med en gang:** Kopier ut `demo-app/`, kjør `git init` og bygg videre på den som ditt eget repo med nye funksjoner, så får du kjent hele kjeden i fingrene på et ekte lite prosjekt.

## Spørsmål, tilbakemeldinger og bidrag

Denne workshopen er et levende åpen kildekodeprosjekt, og tilbakemeldinger fra deg som har gått gjennom den gjør den bedre for alle som kommer etter.

- Har du spørsmål rundt noe i pensumet, fant en feil eller stusset over en forklaring, opprett gjerne en **Issue** på [github.com/yosang/agentic/issues](https://github.com/yosang/agentic/issues).
- Har du forslag til forbedringer, flere eksempler eller rettelser du vil bidra med selv, er en **Pull Request** på [github.com/yosang/agentic](https://github.com/yosang/agentic) hjertelig velkommen.

Igjen, gratulerer med å ha kommet deg helt gjennom workshopen, og masse lykke til videre med kodingen!
