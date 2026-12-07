# Agent Skills workshop

Praktisk kursportal og øvingsprosjekt for å lære flyttbare `SKILL.md` ferdigheter, faste sjekkskript, **Proof Agent** og **Data Forge** fra grunnen av.

- `lessons/` inneholder kurset på norsk som rene `.md` filer (fasit for struktur, rekkefølge og slugs).
- `lessons-en/` inneholder tilsvarende engelske `.md` filer og `meta.json` med identiske mappenavn og filnavn.
- `demo-app/` er et lite, selvstendig øvingsprosjekt uten eksterne pakker som alle øvelsene testes mot.
- `lab/` er mappen der du bygger dine egne ferdigheter, skript og manifester.
- `docs/` inneholder delbare fagmoduloversikter på [norsk](docs/fagmodul-nb.md) og [engelsk](docs/fagmodul-en.md) som oppsummerer innholdet og alle fem modulene.

## Kom i gang

Les kurset direkte på [agentic.yosmel.no](https://agentic.yosmel.no) (progresjonen lagres automatisk i `localStorage`), og **fork** dette prosjektet til din egen GitHub konto for å løse oppgavene i `lab/` og `demo-app/` lokalt.

```bash
git clone https://github.com/<ditt-brukernavn>/agentic.git
cd agentic
```

Leser du kurset på `agentic.yosmel.no`, trenger du ikke engang kjøre `npm install` i rotmappen for å gjennomføre øvelsene. Vil du også kjøre selve kursportalen lokalt på maskinen din, starter du den i terminalen.

```bash
npm install
npm run dev
```

Åpne `http://localhost:3000` i nettleseren (eller `http://localhost:3000/en` for engelsk).

## Tospråklig arkitektur

Kursportalen støtter både **norsk** og **engelsk** uten eksterne i18n rammeverk og uten KI genererte ordlister. Alt er filbasert, statisk bygget og enkelt å vedlikeholde manuelt.

### Slik fungerer det

- **URL struktur.** Norsk ligger på roten (`/`, `/lessons/...`, `/begreper`, `/faq`). Engelsk ligger under `/en` (`/en`, `/en/lessons/...`, `/en/begreper`, `/en/faq`).
- **Automatisk språkvalg i `proxy.ts`.** Ved første besøk (når ingen cookie er satt) leser `proxy.ts` headeren `Accept-Language` fra nettleseren på serveren. Brukere uten nordisk språkpreferanse (`nb`, `nn`, `no`, `da`, `sv`) sendes automatisk til `/en/...`.
- **Manuell språkvelger.** Språkknappen i toppmenyen og sidemenyen (`components/LanguageSwitch.tsx`) lagrer valget i cookien `agentic-locale` og sender deg direkte til samme side på det andre språket. Progresjonen i `localStorage` deles på tvers av språk fordi `lessonId` er identisk.
- **Leksjoner i `lib/course.ts`.** `lessons/` er alltid fasit for mappestruktur, slugs og rekkefølge. På `/en/...` leses tilsvarende fil fra `lessons-en/<modul>/<leksjon>.md` og `lessons-en/<modul>/meta.json`. Mangler en engelsk fil, faller siden automatisk tilbake til den norske originalen med en liten varseltekst øverst.
- **Skjermbilder i `public/images/` og `public/images/en/`.** Norske skjermbilder ligger i `public/images/<filnavn>`. Engelske skjermbilder legges i `public/images/en/<filnavn>` med **samme filnavn** (eller samme grunnavn med `.png`, `.jpg` eller `.webp`). Når en engelsk leksjon vises, bytter `lib/course.ts` automatisk `src="/images/..."` til `/images/en/...` dersom filen finnes der, og faller ellers tilbake til originalbildet (slik at for eksempel `portrait.jpg` ikke trenger å dupliseres).
- **UI tekster, FAQ og Begreper.** Felles tekster i grensesnittet ligger i `lib/i18n/no.ts` og `lib/i18n/en.ts` (TypeScript gir feil ved bygg hvis en nøkkel mangler på engelsk). Innholdet for FAQ og Begreper ligger side om side for begge språk i `components/views/FaqView.tsx` og `components/views/GlossaryView.tsx`.

### Sjekkliste og fallgruver ved endringer

Skal du rette en feil, legge til en leksjon eller sende inn en Pull Request, må norsk og engelsk holdes samkjørt.

1. **Endrer du tekst i en leksjon.** Oppdater både `lessons/<modul>/<leksjon>.md` og tilsvarende fil i `lessons-en/<modul>/<leksjon>.md` (hvis den engelske versjonen finnes).
2. **Legger du til en ny leksjon eller modul.** Opprett alltid filen i `lessons/` først (det styrer rekkefølge og slugs). Legg deretter til den engelske versjonen med **nøyaktig samme mappenavn og filnavn** i `lessons-en/`.
3. **Gir du en leksjon nytt filnavn eller flytter den.** Legg inn gammel til ny slug i `lib/legacy-lessons.ts` (som styrer både `308` redirects i `next.config.ts` og migrering av `localStorage` progresjon i `lib/progress.ts`) og sjekk `lessonHref` i `components/views/GlossaryView.tsx`.
4. **Endrer du modulnavn eller beskrivelse.** Oppdater `meta.json` i både `lessons/<modul>/meta.json` og `lessons-en/<modul>/meta.json`.
5. **Legger du til eller bytter ut et skjermbilde.** Legg norsk versjon i `public/images/<filnavn>` og engelsk versjon i `public/images/en/<filnavn>`. Bruk `/images/<filnavn>` i begge språkfilene.
6. **Endrer du UI tekster, FAQ eller Begreper.** Oppdater både `lib/i18n/no.ts` og `lib/i18n/en.ts` (eller begge språkfeltene i `FaqView.tsx` og `GlossaryView.tsx`).
7. **Kjøremiljø i produksjon.** Språkdeteksjon i `proxy.ts` og `redirects()` i `next.config.ts` krever en vanlig Next.js server (`next start`, Vercel eller Docker) og kjører ikke under ren statisk eksport (`output: "export"`).
8. **Verifiser før du lager Pull Request.** Kjør `npm run typecheck` og `npm run build` for å sikre at både norske og engelske sider bygger uten feil.

## Bidra

Finner du feil i fagstoffet eller øvelsene, opprett gjerne en Issue. Har du forbedringer eller nye eksempler, send inn en Pull Request og følg sjekklisten over hvis endringen berører innhold som finnes på begge språk.

## Kommandoer

| Kommando | Gjør |
| :--- | :--- |
| `npm run dev` | Starter kursportalen lokalt |
| `npm run build` | Bygger alle norske og engelske Markdown leksjoner som statiske sider |
| `npm run typecheck` | Kjører `tsc --noEmit` |

## Forfatter og lisens

Laget av **Yosmel Chiang** ([LinkedIn](https://www.linkedin.com/in/yosmel-chiang/), [yosmel.no](https://yosmel.no)).

Prosjektet og kursinnholdet er publisert under [MIT-lisensen](LICENSE).
