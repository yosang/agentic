---
title: "Fra lab til ekte automatikk"
description: "Flytt proof-verify og proof.json inn i demo-app/.agents/skills/, test at agenten kjører skriptet og subagenten selv, og se veien videre til hooks."
order: 6
duration: "10 min"
kind: "lab"
---

## Fra manuell kommando til ekte agentflyt

I Lab 3 og Lab 4 kjørte du `check-copy.mjs` og `prepare-diff.mjs` manuelt i terminalen for å forstå hva som skjer under panseret. Nå bruker du det du lærte om `.agents/skills/` i Modul 1 til å gjøre `proof-verify` helt selvgående inne i `demo-app/`.

## Steg 1 Kopier proof-verify og manifestet inn i demo-app

Kjør kommandoen for operativsystemet ditt fra roten av prosjektet.

Windows PowerShell.

```powershell
New-Item -ItemType Directory -Force demo-app/.agents/skills
Copy-Item -Recurse lab/skills/proof-verify demo-app/.agents/skills/proof-verify
Copy-Item lab/manifests/demo-app.proof.json demo-app/proof.json
```

Mac eller Linux.

```bash
mkdir -p demo-app/.agents/skills
cp -r lab/skills/proof-verify demo-app/.agents/skills/proof-verify
cp lab/manifests/demo-app.proof.json demo-app/proof.json
```

## Steg 2 Oppdater skriptstien i demo-app/.agents/skills/proof-verify/SKILL.md

Åpne kopien under `demo-app/.agents/skills/proof-verify/SKILL.md` og endre punkt 1 slik at den peker til skriptet og `proof.json` inne i `demo-app/`.

```markdown
1. Kjør `node .agents/skills/proof-verify/scripts/prepare-diff.mjs . proof.json`
   inne i `demo-app/` for å hente rå `git diff` og prosjektets regler.
```

## Steg 3 Test at agenten kjører skriptet og subagenten selv

Åpne `demo-app/server.js` og kommenter ut `// return;` inne i `if (!expectedToken || token !== expectedToken)` blokken på `/api/admin/export`. Lagre filen uten å committe.

Åpne `demo-app/` som aktivt workspace i editoren slik at agenten automatisk oppdager ferdigheten i `.agents/skills/`. Start en **ny chat** og send denne korte beskjeden, uten å nevne verken `proof-verify`, `prepare-diff.mjs` eller `proof.json`.

> Ta en kontroll før jeg committer.

Se hva som skjer. Agenten oppdager selv `.agents/skills/proof-verify/SKILL.md`, kjører `prepare-diff.mjs` mot `git diff` og `proof.json`, starter en uavhengig kontrollagent uten chathistorikk, og avviser endringen med `FAIL` og eksakt linjenummer.

![Agenten kjører prepare-diff.mjs selv, starter uavhengig Proof Agent og returnerer FAIL på manglende return i server.js](/images/proof-agent-auto-fail.jpg)

![Kontrollagenten oppsummerer øvrige sjekker, uregistrerte filer i Git og anbefalt tiltak før commit](/images/proof-agent-auto-fail-2.png)

Rull tilbake testfeilen i `demo-app/server.js` når du har bekreftet resultatet.

```bash
git checkout -- demo-app/server.js
```

## Hva skiller dette fra full automatikk

Du har nå bevist **Nivå 1** for både ren tekst (`clean-ui`) og skriptbasert uavhengig kontroll (`proof-verify`). Det eneste du fortsatt gjorde manuelt var å skrive *"ta en kontroll før jeg committer"*.

| Nivå | Mekanisme | Hvor den bor | Hvor du lærer det |
| :--- | :--- | :--- | :--- |
| Nivå 1 Oppdagelse | Flyttbare `SKILL.md` mapper | `.agents/skills/<navn>/SKILL.md` eller globalt | Modul 1 til Modul 3 (her er vi nå) |
| Nivå 2 Faste regler | Prosjektinstruks som alltid minner agenten før commit | `AGENTS.md` i prosjektmappen | Modul 1 (grunnlag) og Modul 4 (Lab 9) |
| Nivå 3 Fast automatikk | Livssyklus hooks som kjører skript etter filredigering | Verktøyets hook konfigurasjon (`hooks.json`) | Modul 4 (Lab 9) |

I Modul 3 går vi videre til **Data Forge** mønsteret med prosjektmanifester og faseinndelt bygging av nye funksjoner.
