# Agent Skills workshop

Praktisk kursportal og øvingsprosjekt for å lære flyttbare `SKILL.md` ferdigheter, deterministiske skript, **Proof Agent** og **Data Forge** fra grunnen av.

- `lessons/` inneholder hele kurset som rene `.md` filer.
- `demo-app/` er et lite, selvstendig øvingsprosjekt uten eksterne pakker som alle øvelsene testes mot.
- `lab/` er mappen der du bygger dine egne ferdigheter, skript og manifester.

## Kom i gang lokalt

```bash
npm install
npm run dev
```

Åpne `http://localhost:3000` i nettleseren.

## Kommandoer

| Kommando | Gjør |
| :--- | :--- |
| `npm run dev` | Starter kursportalen lokalt |
| `npm run build` | Bygger alle Markdown leksjoner som statiske sider |
| `npm run typecheck` | Kjører `tsc --noEmit` |

## Publisere med passord på Vercel Pro

Push prosjektet til GitHub og importer det i Vercel. Gå til **Project Settings**, velg **Deployment Protection**, og skru på **Password Protection**. Da kan du også dele kurset med medelever uten å skrive autentiseringskode.
