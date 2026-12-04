# Agent Skills workshop

Praktisk kursportal og øvingsprosjekt for å lære flyttbare `SKILL.md` ferdigheter, faste sjekkskript, **Proof Agent** og **Data Forge** fra grunnen av.

- `lessons/` inneholder hele kurset som rene `.md` filer.
- `demo-app/` er et lite, selvstendig øvingsprosjekt uten eksterne pakker som alle øvelsene testes mot.
- `lab/` er mappen der du bygger dine egne ferdigheter, skript og manifester.
- `docs/` inneholder delbare fagmoduloversikter på [norsk](docs/fagmodul-nb.md) og [engelsk](docs/fagmodul-en.md) som oppsummerer innholdet og alle fem modulene.

## Kom i gang

Les kurset direkte på [agentic.yosmel.no](https://agentic.yosmel.no) (progresjonen lagres automatisk i `localStorage`), eller **fork** dette prosjektet til din egen GitHub konto og klon din egen fork for å løse oppgavene i `lab/` lokalt.

```bash
git clone https://github.com/<ditt-brukernavn>/agentic.git
cd agentic
npm install
npm run dev
```

Åpne `http://localhost:3000` i nettleseren.

## Bidra

Finner du feil i fagstoffet eller øvelsene, opprett gjerne en Issue. Har du forbedringer eller nye eksempler, send inn en Pull Request.

## Kommandoer

| Kommando | Gjør |
| :--- | :--- |
| `npm run dev` | Starter kursportalen lokalt |
| `npm run build` | Bygger alle Markdown leksjoner som statiske sider |
| `npm run typecheck` | Kjører `tsc --noEmit` |

