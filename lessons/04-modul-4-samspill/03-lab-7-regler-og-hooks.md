---
title: "Lab 9 Hooks"
description: "Løft sjekkene fra Nivå 1 til Nivå 2 med en slank AGENTS.md og Nivå 3 med automatiske livssyklus hooks."
order: 3
duration: "25 min"
kind: "lab"
---

## Fra frivillig oppdagelse til fast automatikk

I Modul 2 så du de tre nivåene av automatikk. For sjekkskriptene dine har alt hittil ligget på **Nivå 1** (`SKILL.md` mapper der modellen selv vurderer når den skal aktivere ferdigheten). I denne labben kobler du sjekkskriptene inn i **Nivå 2** (`AGENTS.md`) og **Nivå 3** (livssyklus hooks).

## Steg 1 Skriv en slank AGENTS.md på Nivå 2

En god `AGENTS.md` er kort. Den gjentar ikke alt som står i `SKILL.md` filene dine, men slår fast hvilke prosjektregler som alltid gjelder og peker til skriptene som skal kjøres.

Opprett filen `demo-app/AGENTS.md` og lim inn innholdet under.

```markdown
# Prosjektregler for demo-app

Dette er en liten Node app uten eksterne pakker.

## Faste krav

- Endepunktet `/api/admin/export` skal alltid kreve gyldig `x-admin-token` og svare `401` ellers.
- Hold koden avhengighetsfri (kun innebygde Node moduler).

## Obligatoriske sjekker før commit

- Kjør `npm test` inne i `demo-app/`.
- Etter redigering av HTML eller Markdown, kjør `node .agents/skills/copy-guard/scripts/check-copy.mjs .`.
- Ved endringer i `server.js` eller tre eller flere filer, kjør uavhengig kontroll etter `.agents/skills/proof-verify/SKILL.md`.
```

Legg merke til lengden. Hele filen er under 20 linjer, så den koster nesten ingenting i kontekstvinduet, samtidig som agenten alltid husker kravene i `demo-app`.

Du har kanskje lagt merke til at vi ikke har opprettet noen `AGENTS.md` i `demo-app/` før nå. Vi sparte det beste til slutt fordi vi nærmer oss mål: med denne filen på plass er `demo-app/` nå nesten som en helt selvstendig app som alle agenter umiddelbart forstår, med sine egne ferdigheter i `.agents/skills/` som de kan kjøre etter behov.

I praksis kunne du nå bare kopiert `demo-app/` ut av dette repoet, kjørt `git init`, pushet den som ditt eget GitHub repo og bygget videre på den. Fordi hele den agentiske arbeidsflyten allerede ligger på plass, vil agentene følge kjørereglene du har satt helt fra første bestilling. Hvis du vil øve deg ekstra, anbefales det å prøve nettopp det og legge til flere nye funksjoner på egen hånd, for eksempel:

- redigering av tittelen på eksisterende oppgaver,
- prioritetsnivå (lav, middels, høy) eller kategorier,
- søkefelt som filtrerer oppgavelisten fortløpende,
- lagring til en lokal JSON fil slik at oppgavene ikke forsvinner når serveren startes på nytt.

## Steg 2 Sett opp og test en livssyklus hook på Nivå 3

Selv med en god `AGENTS.md` er det fortsatt språkmodellen som må huske å kjøre kommandoen. Hvis du vil at et skript skal kjøre med **100 prosent garanti** hver gang en bestemt hendelse skjer, bruker du en **hook**.

Det er en viktig forskjell på en ferdighet og en hook. En ferdighet (`SKILL.md`) velger agenten å aktivere etter behov, mens en hook fyres av selve verktøyet **hver eneste gang** den valgte hendelsen skjer (for eksempel ved hvert kall til `edit_file` eller `write_file`, også når det er en `.js` fil, slik at selve skriptet bare hopper lynraskt over filer som ikke er relevante).

Derfor bør hooks være raske og forbeholdt regler som er **kritiske å aldri glemme**, for eksempel:

- blokkere farlige terminalkommandoer (som `rm -rf` eller `git push --force`) før de får kjøre (`PreToolUse`),
- låse sensitive filer som `.env` eller nøkler mot uønskede endringer,
- skanne etter lekkede API nøkler med en gang en fil lagres (`PostToolUse`),
- kjøre lynrask formatering eller et lettvekts skript som `check-copy.mjs` automatisk etter filredigering.

I motsetning til `SKILL.md` og `AGENTS.md`, varierer filplasseringen og JSON formatet litt mellom verktøyene, men selve skriptet som kjøres (`check-copy.mjs`) er helt identisk overalt.

| Verktøy | Hvor hook filen ligger |
| :--- | :--- |
| Antigravity | `.agents/hooks.json` |
| Claude Code | `.claude/settings.json` (under `"hooks"`) |
| Cursor | `.cursor/hooks.json` |
| GitHub Copilot | `.github/hooks/copy-guard.json` |

### Slik setter du opp hooken i demo-app

Sørg først for at `copy-guard` er kopiert over til `demo-app/.agents/skills/copy-guard/` (samme måte som du gjorde for de andre ferdighetene).

Bruker du **Antigravity**, oppretter du filen `demo-app/.agents/hooks.json` med innholdet under.

```json
{
  "copy-guard": {
    "PostToolUse": [
      {
        "matcher": "edit_file|write_file",
        "hooks": [
          {
            "type": "command",
            "command": "node skills/copy-guard/scripts/check-copy.mjs ..",
            "timeout": 15
          }
        ]
      }
    ]
  }
}
```

Legg merke til `..` på slutten av kommandoen. En hook i `.agents/hooks.json` kjører med `.agents/` som arbeidsmappe, så `..` peker rett ut til roten av `demo-app/`.

Bruker du **Claude Code**, legger du i stedet en tilsvarende `PostToolUse` blokk i `.claude/settings.json` (og tilsvarende i `.cursor/hooks.json` for Cursor eller `.github/hooks/` for Copilot).

### Slik tester du at den faktisk fyrer

1. Mens du står i roten av dette prosjektet, start en ny chat og send denne bestillingen (uten å nevne `copy-guard` eller `check-copy.mjs`).

> Inne i demo-app, lag en ny h2 overskrift som slutter på kolon i demo-app/public/index.html.
2. Rett etter at agenten har lagret filen, fyrer verktøyet `PostToolUse` hooken helt automatisk og kjører `check-copy.mjs` i bakgrunnen.
3. Skriptet avslutter med exit kode `1` og rapporterer regelbruddet uten at du eller modellen trengte å huske kommandoen.
4. Når du er ferdig med testen, kan du rulle tilbake `demo-app/public/index.html` med `git checkout -- demo-app/public/index.html` (og sette `"enabled": false` i `hooks.json` hvis du vil slå av hooken midlertidig).

## Steg 3 Når du bør velge hvert nivå i egne prosjekter

| Behov i prosjektet | Anbefalt nivå | Eksempel |
| :--- | :--- | :--- |
| Arbeidsflyter og sjekklister som bare trengs iblant | Nivå 1 (`SKILL.md`) | `feature-slice`, `project-init`, designmaler |
| Regler som alltid gjelder for dette ene prosjektet | Nivå 2 (`AGENTS.md`) | Sikkerhetskrav, datamodell, testkommandoer |
| Kritiske sjekker som aldri må glemmes | Nivå 3 (Hooks og GitHub Actions) | `check-copy.mjs`, `npm test`, `tsc --noEmit` |

Kombinasjonen av disse tre nivåene er hele hemmeligheten bak stabil KI assistert utvikling. Du lar modellen bruke kreativitet og skjønn der den er sterk, mens små skript, hooks og uavhengig kontroll passer på grensene.
