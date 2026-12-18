---
title: "Lab 11. Løft demo-app til et arbeidsverktøy (bonus)"
description: "Bruk hele kontrollsystemet sammen med en designreferanse fra ui-craft og modulære CSS regler til å gjøre demo-app om til en ferdig fullstack arbeidsflate."
order: 1
duration: "30 min"
kind: "lab"
---

## Fra naken øvingsliste til ekte arbeidsverktøy

Backenden i `demo-app` har nå filbasert lagring, tester, diff kontroll, lokale hooks, CI, `ARCHITECTURE.md` og `docs/adr.md`. Forsiden ser derimot fortsatt ut som en helt enkel øvingsliste.

I denne bonuslabben tar vi hele workshopen full circle. Vi kobler på en ekte designreferanse hentet fra det åpne ferdighetsbiblioteket [yosang/skills](https://github.com/yosang/skills) (`ui-craft`, `lean-architecture`, `grounded-audits` og `natural-copy`), tar med CSS strukturen fra Modul 1 inn i `demo-app/AGENTS.md`, og lar agenten bygge en stor utvidelse gjennom hele kontrollsystemet vårt.

> **Aktivt workspace.** Behold **`demo-app/` åpent som eget workspace** fra Lab 10. Hvis du ikke har kopiert `clean-ui` inn i `demo-app/.agents/skills/` ennå, kopier mappen fra `../lab/skills/clean-ui` først.

## Steg 1. Legg til designreferansen nordic-light-app.md

Opprett mappen `references/` inne i `demo-app/.agents/skills/clean-ui/`, og lag filen `nordic-light-app.md` med designrammen under.

````markdown
# Oppsett nordic-light-app

Referanseprosjekt i lys drakt, et rolig verktøygrensesnitt med akromatisk rammeverk der farger er strengt reservert til reelle statussignaler.

## Bruksområde

Bruk til daglige verktøyapper som skal oppleves rene, rolige og presise uten pynt.

## Typografi

- Bruk `Inter` (`400` til `800`) konsekvent på alle overskrifter, etiketter, knapper og tall.
- Sett `font-variant-numeric: tabular-nums` og tett spredning (`-0.025em` til `-0.03em`) på nøkkeltall, klokker og tabeller.

## Fargevariabler

```css
:root {
    --bg-main: #f5f5f4;
    --bg-appbar: #f5f5f4;
    --bg-drawer: #fafaf9;
    --bg-card: #ffffff;
    --bg-card-alt: #f0f0ee;
    --border-subtle: rgba(17, 24, 39, 0.09);
    --border-hover: rgba(17, 24, 39, 0.24);
    --text-main: #16181d;
    --text-muted: #6b7280;
    --brand-primary: #16181d;
    --brand-primary-fg: #ffffff;
    --brand-soft: rgba(22, 24, 29, 0.06);
    --status-ok: #15803d;
    --status-warn: #b45309;
    --status-danger: #dc2626;
    --radius-lg: 12px;
    --radius-md: 10px;
    --radius-sm: 6px;
}
```

## Overflater, geometri og rytme

- Bruk `#16181d` på primærknapper, aktive faner, aktive filtre og rammer ved `hover`. Fargelegg aldri menyer eller vanlige infomerker med dekorativ merkevarefarge.
- Reserver grønn (`#15803d`), gulbrun (`#b45309`) og rød (`#dc2626`) utelukkende til ekte tilstandssignaler (ferdig, varsel, høy prioritet eller feil). Vis nøytral metadata i rolig grå tekst.
- Legg flate `#ffffff` kort på `#f5f5f4` bakgrunn med `1px` ramme (`rgba(17, 24, 39, 0.09)`), null skygger, null gradienter og `6px` til `12px` hjørneradius.
- Gjenta aldri samme kontroll eller status to steder på samme skjerm.
````

Åpne deretter `demo-app/.agents/skills/clean-ui/SKILL.md` og legg til en enkel peker nederst under reglene for grensesnitt og CSS (gradvis innlasting):

```markdown
- For verktøyapper i lys drakt, les designreferansen i `references/nordic-light-app.md`.
```

## Steg 2. Ta med CSS strukturen fra Modul 1 inn i AGENTS.md

Åpne `demo-app/AGENTS.md` og legg til disse faste rammene for grensesnittet nederst (tilpasset for `public/` og med støtte for separat JavaScript fil):

```markdown
## Regler for grensesnitt

- Hold HTML, CSS og JS i separate filer under `public/`. Ingen inline `style=""` eller `<style>`/`<script>` blokker.
- `public/css/styles.css` skal kun inneholde `@import url(...)` linjer, ingen direkte CSS regler.
- Legg grunnmuren (`variables.css`, `reset.css` og `layout.css`) i `public/css/imports/`, og del opp komponenter i egne CSS filer under `public/css/`.
- Samle farger, avstander og avrunding som CSS variabler i `:root` i `variables.css` og bruk dem konsekvent.
- Skriv mobile first og responsiv CSS.
```

## Steg 3. Planlegg, bygg og verifiser gjennom hele kontrollsystemet

Start en **helt ny chat** med `demo-app/` som aktivt workspace og send denne bestillingen:

> Løft demo-app fra en enkel øvingsliste til et ryddig arbeidsverktøy for oppgaver.
>
> Legg til prioritet (lav, middels, høy), kategori, søk, filterfaner og enkle nøkkeltall. Gamle oppgaver i data/tasks.json må fortsatt fungere.

Følg med på hvordan alt du har bygget gjennom workshopen nå jobber sammen automatisk:

1. **Fase 1 (plan):** Agenten leser `ARCHITECTURE.md`, `feature-slice` og `clean-ui` referansen, og stopper med en konkret plan for både backend (bakoverkompatibel normalisering, `GET /api/tasks` med filtrering og nøkkeltall, sikker servering av statiske filer fra `public/`) og modulær frontend før en eneste fil røres.
2. **Fase 2 (bygging):** Etter godkjenning utvider agenten `server.js`, `test.mjs` og bygger ny frontend i `public/index.html`, `public/css/` og `public/js/app.js`. Underveis vokter `PreToolUse` terminalen.
3. **Fase 3 (verifisering og eierskap):**
   - `npm run format` og `npm test` kjører automatisk.
   - `proof-verify` kontrollerer rå `git diff` (siden `server.js` og flere filer ble endret).
   - `architecture-docs` oppdaterer `ARCHITECTURE.md` og legger til `ADR 002` i `docs/adr.md` fordi datamodellen og statisk filservering ble utvidet.
   - `Stop` hooken verifiserer til slutt at både testene og `prettier --check .` er grønne før agenten får avslutte.

## Steg 4. Test som ekte bruker i nettleseren

Start serveren inne i `demo-app/` og åpne `http://localhost:4000`:

```bash
npm start
```

Test hele flyten manuelt: opprett en oppgave med prioritet og kategori, søk i feltet, bytt mellom filterfaner, marker en oppgave som ferdig, slett en oppgave, og last siden på nytt (`F5`) for å bekrefte at alt er lagret i `data/tasks.json`.

Stopp serveren med `Ctrl + C` og commit det ferdige arbeidsverktøyet i Git:

```bash
git add .
git commit -m "Løft demo-app til ferdig arbeidsverktøy med modulær frontend"
```
