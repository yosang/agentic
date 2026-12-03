---
title: "Veien videre"
description: "Koble Prettier inn i manifestet og Fase 3 av feature-slice, og test forskjellen ved å bygge et nytt DELETE endepunkt i en frisk chat."
order: 5
duration: "20 min"
kind: "lab"
---

## Slutt å håndformatere KI skrevet kode

Når en `feature-slice` er ferdig, går du alltid inn for å lese koden den har laget med egne øyne. Da legger du fort merke til at språkmodeller ofte skriver kode som er vanskelig å lese, den er gjerne tettpakket med ujevnt innrykk.

Ikke lag en egen `SKILL.md` for å mase på modellen om mellomrom. Formatering er mekanisk presisjon som hører hjemme i et verktøy, ikke i en prompt. Her kobler du **Prettier** (den eneste npm pakken vi installerer i denne øvelsen) inn i `demo-app`, manifestet og Fase 3 av `feature-slice`, og tester resultatet på en helt ny funksjon.

## Steg 1 Installer Prettier som dev verktøy i demo-app

Kjør denne kommandoen inne i `demo-app/`.

```bash
cd demo-app
npm install --save-dev prettier
```

## Steg 2 Opprett demo-app/.prettierrc

Opprett filen `demo-app/.prettierrc` og lim inn innholdet under.

```json
{
  "tabWidth": 4,
  "semi": true,
  "singleQuote": false,
  "printWidth": 100
}
```

## Steg 3 Legg til format kommando i demo-app/package.json

Oppdater `scripts` blokken i `demo-app/package.json` slik at den ser slik ut.

```json
"scripts": {
  "start": "node server.js",
  "test": "node test.mjs",
  "format": "prettier --write ."
}
```

Test kommandoen inne i `demo-app/`.

```bash
npm run format
```

Du vil nå se at Prettier allerede retter opp en del av koden som er skrevet av språkmodellene med 4 mellomroms innrykk på under et sekund.

```text
> workshop-demo-app@1.0.0 format
> prettier --write .

.prettierrc 57ms
package-lock.json 4ms
package.json 2ms
public/index.html 64ms
README.md 47ms
server.js 57ms
test.mjs 23ms
```

## Steg 4 La project-init oppdage format kommandoen

Gå tilbake til roten av prosjektet (`cd ..`) og legg til en linje under `commands` i `lab/skills/project-init/scripts/discover.mjs`.

```javascript
    format: scripts.format ? "npm run format" : null,
```

Fordi `feature-slice/SKILL.md` fra Lab 4 sjekker om `package.json` eller `discover.mjs` er nyere enn manifestet, vil agenten selv regenerere `demo-app.manifest.json` neste gang du bruker den i Steg 6.

## Steg 5 Koble formatering inn i Fase 3 og lesbarhet inn i Fase 2

Oppdater punkt 1 i `lab/skills/feature-slice/references/phase-3-verify.md` slik at Fase 3 alltid formaterer koden før testene kjøres.

```markdown
1. Kjør alle tilgjengelige kommandoer fra `manifest.commands` i rekkefølgen
   `format`, `test`, `typecheck`, `lint`, `build`. Hopp kun over kommandoer
   som er `null`.
```

Legg deretter til ett punkt nederst i `lab/skills/feature-slice/references/phase-2-build.md` for de to tingene en formaterer *ikke* kan gjøre for deg.

```markdown
5. Legg til en kort JSDoc blokk over nye hjelpefunksjoner og tomme linjer
   mellom logiske steg så koden er lett å lese ved manuell gjennomgang.
```

## Steg 6 Test forskjellen med et nytt DELETE endepunkt

Nå bruker du både det oppgraderte `feature-slice` oppsettet og regelen fra forrige leksjon om å starte en **helt ny chat** for en ny funksjon.

Åpne en ny chat i editoren med øvingsprosjektet som aktivt workspace og send denne bestillingen.

> Bruk `lab/skills/feature-slice` til å legge til et `DELETE /api/tasks/:id` endepunkt i `demo-app/server.js` som sletter oppgaven med gitt `id` og returnerer `204 No Content`, samt `404` hvis oppgaven ikke finnes.

Observer forskjellen fra første runde i Lab 4.

1. Fordi `feature-slice/SKILL.md` sjekker alderen på filene, oppdager agenten selv at `demo-app.manifest.json` er eldre enn `package.json` og `discover.mjs`, og regenererer manifestet med `npm run format` før den lager planen.

![Agenten oppdager at manifestet er utdatert, oppdaterer det selv med npm run format og stopper ved Fase 1](/images/manifest-auto-refresh.jpg)

2. Fordi du startet i en frisk chat, stopper agenten etter Fase 1 og ber om godkjenning før den rører en eneste fil.
3. Når du godkjenner planen, bygger den `DELETE /api/tasks/:id` og tester med JSDoc og ryddig formatering etter logiske steg.
4. I Fase 3 kjører den automatisk både `npm run format` og `npm test` fra manifestet.

Åpne `demo-app/server.js` etterpå og se på koden. Nå skal den ligge ferdig formatert med 4 mellomrom, god lesbarhet og beståtte tester uten at du har ryddet et eneste mellomrom for hånd. Test gjerne `DELETE http://localhost:4000/api/tasks/1` i Postman også.
