---
title: "Data Forge arkitekturen"
description: "Hvordan du skiller gjenbrukbar arbeidsflyt fra prosjektdata, og hvorfor korte faser gir langt mer treffsikker kode."
order: 1
duration: "10 min"
kind: "fagstoff"
---

## En ren grense mellom arbeidsflyt og prosjektdata

I Modul 2 bygde du verktøy som kontrollerer koden *etter* at den er skrevet. Men i større oppgaver er det vel så viktig hvordan agenten jobber *mens* den bygger, slik at den ikke gjetter feil kommandoer eller skriver 400 linjer kode i feil retning før du rekker å si stopp.

I GitHub guiden deler ingeniøren Shishir Tewari hvordan teamet hans hos Procore løste dette med en arkitektur han kalte **Data Forge**. Selv om teamet hans bygde datapipelines, passer selve grepet rett inn i vanlige webprosjekter.

Hele oppsettet hviler på en fast regel. Ingen av ferdighetene inneholder prosjektnavn, mappenavn eller domeneord fra akkurat din app. Alt som er spesifikt for prosjektet ligger i en egen manifestfil på disk som ferdighetene slår opp i når de kjører.

En god tommelfingerregel avgjør om du har trukket grensen riktig. Kan du gi ferdighetsmappen din til en medelev på et helt annet prosjekt uten å endre en eneste linje i `SKILL.md`, har du truffet blink.

## Fire grep som gjør byggeflyten forutsigbar

| Grep i Data Forge | Hva det betyr i praksis | Hva du bygger i Modul 3 |
| :--- | :--- | :--- |
| **Skann fremfor å skrive for hånd** | Et lite skript undersøker kodebasen og lager manifestet automatisk fremfor at du skriver konfigurasjon manuelt | `project-init` som leser `package.json` og mappestrukturen i et vilkårlig prosjekt |
| **Faste kommandoer fra manifestet** | Ferdighetene gjetter aldri om et prosjekt bruker Vitest, Jest eller Node sin testkjører, men leser fasiten fra manifestet | Manifestfeltene `commands.test`, `commands.format` og `commands.build` |
| **Referansefiler ved behov** | Detaljerte oppskrifter ligger i `references/` og åpnes kun i den fasen agenten faktisk befinner seg i | Egne filer i `references/` for Fase 1, Fase 2 og Fase 3 |
| **Kontekstbudsjett** | Kvaliteten faller merkbart når kontekstvinduet passerer 50 prosent, så større funksjoner deles opp i korte steg med stoppunkt | En trefasers `feature-slice` ferdighet som krever godkjent plan før kode skrives |

## Hvorfor kontekstbudsjettet avgjør kodekvaliteten

Erfaringen fra større agentprosjekter går igjen på tvers av modeller. Mellom 0 og 30 prosent fylt kontekstvindu gjør modellen gode arkitekturvalg og ser sammenhenger klart. Mellom 30 og 50 prosent skriver den stabil kode. Når samtalen bikker 50 prosent, begynner den å glemme tidligere krav og ta snarveier.

### Slik sjekker du hvor fullt kontekstvinduet faktisk er

Kontekstvinduet er ikke en abstrakt teori, men et konkret tall som vokser for hver melding, fil og terminalutskrift agenten leser. De fleste agentverktøy lar deg følge med på fyllingsgraden underveis, og gir deg måter å komprimere eller tømme historikken før kvaliteten faller.

| Agentverktøy | Slik ser du fyllingsgraden | Slik frigjør du plass |
| :--- | :--- | :--- |
| **Google Antigravity** | Hver samtale logger nøyaktige tokentall i `transcript.jsonl` (`input_tokens + cache_read_tokens` på siste `PLANNER_RESPONSE`). Du kan også bruke en `PreInvocation` hook til å varsle eller stoppe automatisk når grensen nås. | Kjør `/compact` for å komprimere samtalen, eller start en ny chat etter at planen er lagret på disk. |
| **VS Code med GitHub Copilot** | En liten indikator (måler eller ring) ved chatfeltet viser prosentvis bruk. Hold musepekeren over eller klikk på den for detaljert tokenfordeling. | Skriv `/compact` i chatfeltet (gjerne med fokus, som `/compact behold API kravene`), eller åpne en ny chatøkt. |
| **Claude Code** | Skriv `/context` for å se nøyaktig fordeling av tokens på systemregler, filer og historikk, eller slå på en fast måler i bunnlinjen med `/statusline`. | Kjør `/compact` for å oppsummere historikken mens `CLAUDE.md` og aktive planer beholdes, eller `/clear` for helt blanke ark. |
| **Cursor** | Et kompakt ikon eller statusfelt øverst i chatpanelet viser bruken. Hold musepekeren over ikonet eller samtaletittelen for å se eksakt prosentandel. | Start en ny Agent chat når en deloppgave er ferdig, før verktøyet må oppsummere automatisk i bakgrunnen. |

> **Prøv det selv på 10 sekunder.** Åpne en samtale du allerede har jobbet en stund i og sjekk tokenbruken i ditt verktøy. Legg merke til hvor raskt tallet hopper når agenten leser store filer eller lange feillogger.

### Tiltak for å holde deg under 50 prosent

Du trenger ikke gjette deg frem til et rent kontekstvindu. Fire enkle vaner holder deg i den grønne sonen.

1. **Lagre planen på disk og start ny chat.** Når arkitekturvalg og sjekkliste er skrevet ned i en fil, kan du starte en fersk samtale for neste fase. Den nye chatten leser bare den korte planen fremfor hundrevis av linjer med gammel diskusjon.
2. **Komprimer før det kniper.** Bruk `/compact` når en delfase er ferdig, ikke først når agenten allerede har begynt å surre.
3. **Deleger tung leting til subagenter.** Når en subagent leser ti filer for å finne et svar, skjer lesingen i subagentens eget kontekstvindu. Bare det korte sammendraget havner tilbake i hovedsamtalen din.
4. **Håndhev grensen mekanisk (valgfritt).** I verktøy som støtter hooks (som Antigravity og Claude Code, som du får et ferdig oppsett for i Lab 8 i Modul 4) kan et lite skript lese tokenbruken før hvert modellkall og gi deg et varsel når du passerer 30 eller 50 prosent.

Ved å dele arbeidet i tre korte faser (planlegging, fokusert bygging og verifisering) slipper agenten å drukne i sin egen chathistorikk. I de neste to labbene bygger du både prosjektskanneren `project-init` og den faseinndelte byggeferdigheten `feature-slice` fra bunnen av.
