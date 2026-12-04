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

## Steg 2 Forstå livssyklus hooks på Nivå 3

Selv med en god `AGENTS.md` er det fortsatt språkmodellen som må huske å kjøre kommandoen. Hvis du vil at et skript skal kjøre **100 prosent automatisk** hver gang en fil lagres eller redigeres av en agent, bruker du en **hook**.

Selve hook filformatet varierer litt mellom editorer (slik du også ser i Data Forge som har egne små filer for ulike verktøy), men selve kommandoen som kjøres (`check-copy.mjs`) er helt identisk overalt.

Her er et eksempel på hvordan en enkel hook konfigurasjon ser ut i JSON (samme mønster som brukes i Claude Code, Cursor og Antigravity) for å kjøre `check-copy.mjs` automatisk etter filredigering.

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "edit_file|write_file",
        "command": "node lab/skills/copy-guard/scripts/check-copy.mjs demo-app"
      }
    ]
  }
}
```

## Steg 3 Når du bør velge hvert nivå i egne prosjekter

| Behov i prosjektet | Anbefalt nivå | Eksempel |
| :--- | :--- | :--- |
| Arbeidsflyter og sjekklister som bare trengs iblant | Nivå 1 (`SKILL.md`) | `feature-slice`, `project-init`, designmaler |
| Regler som alltid gjelder for dette ene prosjektet | Nivå 2 (`AGENTS.md`) | Sikkerhetskrav, datamodell, testkommandoer |
| Kritiske sjekker som aldri må glemmes | Nivå 3 (Hooks og GitHub Actions) | `check-copy.mjs`, `npm test`, `tsc --noEmit` |

Kombinasjonen av disse tre nivåene er hele hemmeligheten bak stabil KI assistert utvikling. Du lar modellen bruke kreativitet og skjønn der den er sterk, mens små skript, hooks og uavhengig kontroll passer på grensene.
