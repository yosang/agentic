---
title: "De fire modenhetsnivåene"
description: "Oversikt over de fire nivåene fra enkle tekstregler til skript, manifester og uavhengig kontroll."
order: 2
duration: "10 min"
kind: "fagstoff"
---

## Fra tips i tekst til pålitelige arbeidsflyter

De fleste som begynner med `SKILL.md` stopper på første nivå. De skriver en liste med gode råd i ren tekst og håper at språkmodellen husker alt. Det hjelper, men det er fortsatt basert på håp og gjetting.

GitHub sin praktiske guide til Agent Skills (presentert av Andrea Griffiths og Shishir Tewari) viser fire tydelige nivåer som tar deg fra enkle huskeregler til produksjonssikre arbeidsflyter.

| Nivå | Hva ferdigheten inneholder | Styrke og begrensning |
| :--- | :--- | :--- |
| Nivå 1 Kvalitetsrammer | Kun tekstregler i `SKILL.md`, eventuelt med referansefiler i `references/` | Enkel å lage og gir bedre stil, men modellen kan fortsatt overse detaljer eller glemme regler i lange økter |
| Nivå 2 Faseinndelt arbeidsflyt | Tydelige steg med stoppunkt der et menneske godkjenner planen før kode skrives | Hindrer at agenten løper av gårde i feil retning på store oppgaver |
| Nivå 3 Manifest og skript | Prosjektspesifikke verdier skilles ut i en egen YAML fil, og små skript tar mekaniske sjekker | Samme ferdighet fungerer på alle prosjekter, og skriptet tar aldri feil på tegn, lenker eller syntaks |
| Nivå 4 Uavhengig kontroll | En helt separat agent uten chathistorikk kontrollerer rå `git diff` mot bestillingen | Fanger blinde flekker, sikkerhetshull og uverifiserte påstander før commit |

## Regelen som skiller tekst fra kode

Et godt tommelfingerprinsipp i denne workshopen er å spørre seg selv om en oppgave krever **skjønn** eller **presisjon**.

- Oppgaver som krever skjønn (strukturere en komponent, velge gode variabelnavn, vurdere om en funksjon er lett å lese) hører hjemme i instruksjonene i `SKILL.md`.
- Oppgaver som krever mekanisk presisjon (sjekke om en fil inneholder forbudte tegn, sjekke om tester passerer, hente ut eksakt `git diff`) hører hjemme i et lite skript i `scripts/`.

## Slik jobber vi gjennom workshopen

I resten av **Modul 1** bygger du deg opp til Nivå 3 og Nivå 4 ved å lage et ekte sjekkskript i Node og en uavhengig kontrollagent (**Proof Agent**) i `lab/` mappen. I **Modul 2** tar du for deg **Data Forge** mønsteret med prosjektmanifester og faseinndelt bygging. I **Modul 3** kobler du alt sammen med lagret tilstand og automatisk CI sjekk.
