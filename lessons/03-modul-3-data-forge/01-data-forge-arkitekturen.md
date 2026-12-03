---
title: "Data Forge arkitekturen"
description: "Forstå hvordan Shishir Tewari skiller arbeidsflyt fra prosjektdata, og hvordan du bruker de fire prinsippene i vanlige webprosjekter."
order: 1
duration: "12 min"
kind: "fagstoff"
---

## Den viktigste grensen i Data Forge

Shishir Tewari bygget **Data Forge** for datateam hos Procore. Selv om eksempelet hans jobber med datapipelines, er selve arkitekturen universell for enhver utvikler som bruker KI agenter.

Hele systemet hviler på en streng grense. Ingen av ferdighetene i Data Forge inneholder et eneste prosjektnavn, mappenavn eller forretningsord. Alt som tilhører det konkrete prosjektet ligger i en egen manifestfil som ferdighetene leser ved kjøring.

En enkel test avgjør om du har trukket grensen riktig. Hvis du kan dele ferdighetsmappen din med en medelev på et helt annet prosjekt uten å endre en linje i `SKILL.md`, er grensen ren.

## Fire ideer som løfter arbeidsflyten din

| Prinsipp i Data Forge | Hva det betyr i praksis | Hva du bygger i Modul 3 |
| :--- | :--- | :--- |
| Oppdagelse fremfor skriving | `forge-init` skanner kodebasen og genererer manifestet automatisk fremfor at du fyller ut lange konfigurasjonsfiler for hånd | `project-init` som skanner `package.json` og mappestrukturen i et vilkårlig prosjekt |
| Ett felles kjørelag | Ferdighetene gjetter aldri om et prosjekt bruker Vitest, Jest eller Node test, men leser testkommandoen fra manifestet | Manifestfeltet `commands.test` og `commands.start` som andre ferdigheter kaller |
| Referansefiler lastet ved behov | Store sjekklister ligger i `references/` og leses bare i den fasen de hører hjemme | Egne filer i `references/` for Fase 1, Fase 2 og Fase 3 |
| Kontekstbudsjett | Kvaliteten faller når kontekstvinduet passerer 50 prosent, så store oppgaver deles i korte faser med stoppunkter | En 3 fasers `feature-slice` arbeidsflyt med godkjenning etter hvert steg |

## Hvorfor kontekstbudsjettet betyr så mye

Erfaringen fra store agentprosjekter er tydelig. Mellom 0 og 30 prosent fylt minne gjør modellen grundige vurderinger og gode designvalg. Mellom 30 og 50 prosent skriver den stabil kode. Over 50 prosent begynner den å glemme krav og ta snarveier.

Ved å dele arbeidet i små, tydelige faser unngår du at agenten drukner i sin egen historikk. I de neste to labbene bygger du både prosjektskanneren `project-init` og den faseinndelte byggeferdigheten `feature-slice` fra bunnen av.
