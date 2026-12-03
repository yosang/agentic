---
title: "Proof Agent under panseret"
description: "Hvorfor en agent aldri bør godkjenne sitt eget arbeid, og hvordan en uavhengig kontrollagent fungerer i praksis."
order: 3
duration: "12 min"
kind: "fagstoff"
---

## Hvorfor egenkontroll feiler

Tenk deg at du ber en KI agent om å legge til et nytt endepunkt i en server. Agenten leser filer, gjør et par antagelser og skriver 80 linjer kode. Hvis du i neste melding spør den samme agenten om alt ser trygt og riktig ut, vil den nesten alltid svare ja.

Årsaken er enkel. Hele samtalehistorikken inneholder agentens egne argumenter for hvorfor løsningen er god. Den ser sin egen historie, ikke bare koden som faktisk ble skrevet.

**Proof Agent** fra Andrea Griffiths bygger på én ufravikelig regel. Agenten som utfører arbeidet og agenten som kontrollerer arbeidet skal alltid være to helt separate agenter.

## De tre delene i Proof Agent

For at uavhengig kontroll skal fungere raskt og forutsigbart i hverdagen, består arkitekturen av tre enkle deler.

1. En liten konfigurasjonsfil per prosjekt (for eksempel `proof.yaml`) som forteller når kontrollen skal trigges. Typiske terskler er tre eller flere endrede filer, eller enhver endring i kritiske stier som `server.js`, `auth`, `.env` eller `Dockerfile`.
2. Et lite skript som kjører `git diff` direkte mot disken og lager en ren kontrollpakke. Skriptet inkluderer *kun* den opprinnelige bestillingen, hvilke filer som er endret, hvilke kritiske regler som gjelder, og selve diffen. Arbeideragentens forklaring slippes aldri inn.
3. En fersk kontrollagent (en egen subagent eller ny chat) som leser kontrollpakken og tvinges til å avgi nøyaktig én av tre dommer.

## De tre lovlige dommene

| Dom | Hva dommen betyr | Neste steg |
| :--- | :--- | :--- |
| `PASS` | Alle krav i bestillingen er oppfylt og bevist med eksakte linjer i diffen | Trygt å committe |
| `FAIL` | Minst én feil, sikkerhetsmangel eller uønsket bieffekt ble funnet, oppgitt med filnavn, linje og konkret konsekvens | Rettes av arbeideragenten og kontrolleres på nytt (maks tre forsøk) |
| `PARTIAL` | Noe lot seg bekrefte statisk i diffen, men andre påstander (som kjørende database eller nettverkskall) ble ikke verifisert | Mennesket får tydelig liste over hva som mangler bevis og tar avgjørelsen |

## Konkret eksempel i demo-app

Åpne `demo-app/server.js` og se på ruten `/api/admin/export`. Den sjekker headeren `x-admin-token` mot `process.env.ADMIN_TOKEN` og returnerer `401` hvis den mangler.

Hvis en arbeideragent senere rydder i `server.js` og ved et uhell fjerner `return` etter `401` eller hopper over tokensjekken, kan koden fortsatt starte uten feilmelding. En uavhengig kontrollagent som kun leser diffen og sikkerhetsreglene i `proof.yaml` vil derimot umiddelbart flagge dette som `FAIL` med eksakt linjenummer før koden noen gang når GitHub.

I de to neste leksjonene skal du bygge både det første sjekkskriptet og din egen Proof Agent linje for linje.
