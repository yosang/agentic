---
title: "Sikringsskapet"
description: "Slik løser du overtakelsesproblemet etter ukesvis med KI agenter ved å skille aktiv kontekst fra passiv dokumentasjon med ARCHITECTURE.md og ADR."
order: 1
duration: "7 min"
kind: "fagstoff"
---

## Overtakelsesproblemet

Når du lar agenter bygge funksjoner over flere uker, oppstår et nytt problem den dagen du eller en kollega skal ta over tastaturet for å endre autentisering eller datamodell. Koden virker, men ingen husker lenger hvilke moduler som eier logikken eller hvorfor en bestemt løsning ble valgt.

Tenk på en håndverker som pusser opp mens du er på jobb. Du trenger ikke en skriftlig rapport hver gang det skrus i en skrue eller byttes en lyspære. Det tar `git log` seg av. Hvis håndverkeren derimot flytter stoppekrana eller legger opp en ny hovedkurs, må kursfortegnelsen i **sikringsskapet** oppdateres før arbeidsdagen er over.

To vanlige feil i KI drevne prosjekter er enten å generere lange rapporter på hver eneste commit, eller å fylle opp `AGENTS.md` med sidevis av dokumentasjon.

## Aktiv kontekst mot passiv dokumentasjon

Hele grepet ligger i å aldri blande det agenten må ha i hodet på hver eneste melding med oppslagsverket som ligger rolig på disk. Her bruker vi to veletablerte ingeniørmønstre i stedet for å finne opp noe eget:

| Del | Fil i prosjektet | Rolle og kontekstkostnad |
| :--- | :--- | :--- |
| Snubletråden | `AGENTS.md` (3 til 4 linjer) | **Aktiv kontekst.** Koster nesten ingenting i hverdagen fordi agenten ignorerer den på vanlige oppgaver, og kun reagerer ved endringer i sikkerhet, datamodell, lagring eller modulstruktur. |
| Moduloversikten | `ARCHITECTURE.md` | **Passiv dokumentasjon (0 tokens til vanlig).** Et kort fugleperspektiv under 45 linjer over grovmaskede moduler, dataflyt og faste arkitekturgrenser. |
| Beslutningsloggen | `docs/adr.md` | **Passiv dokumentasjon (0 tokens til vanlig).** Korte **Architecture Decision Records (ADR)** som forklarer *hvorfor* sentrale valg ble tatt og hvilke konsekvenser de har. |

## De to etablerte mønstrene

1. **`ARCHITECTURE.md` (Alex Kladov / `matklad`, 2021).** I den klassiske artikkelen [ARCHITECTURE.md](https://matklad.github.io/2021/02/06/ARCHITECTURE.md.html) forklarer opphavsmannen til `rust-analyzer` at en god arkitekturfil skal være kort og beskrive det som *sjelden* endrer seg: grove moduler, hoveddataflyt og faste grenser. Unngå eksakte linjenumre og små hjelpefunksjoner, for de blir utdaterte så snart koden endres.
2. **Architecture Decision Records i `docs/adr.md` (Michael Nygard, 2011).** I [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) introduserte Nygard korte, versjonsstyrte notater rett i kildekoden. Hver beslutning svarer på fire korte punkter: **Status**, **Kontekst**, **Beslutning** og **Konsekvenser**.

Når du eller en ny kollega åpner prosjektet om en måned, bruker dere 30 sekunder på `ARCHITECTURE.md` og `docs/adr.md` og har full oversikt over moduler, grenser og begrunnelser. I neste leksjon bygger du hele denne sløyfen praktisk i `demo-app`.
