---
title: "Hverdagsoppsett (80/20) og kilder"
description: "Hva du faktisk bruker i vanlige prosjekter på jobb, hva du trygt kan sløyfe, et ekte produksjonseksempel, og alle primærkilder bak workshopen."
order: 2
duration: "10 min"
kind: "fagstoff"
---

## Undervisningsbenk mot hverdag på jobb

Underveis i workshopen har du bygget hver mekanisme fra bunnen av i ren Node.js slik at ingenting fremstår som svart magi. I vanlig produktutvikling på jobb trenger du derimot **ikke** sette opp alle lagene i hvert eneste prosjekt.

Her er den ærlige oversikten over 80/20 kjernen som faktisk gir mest verdi hver dag (og tar omtrent 15 minutter å rigge), sammenlignet med mønstrene du trygt kan sløyfe i vanlige enkeltrepoer.

| Verktøy fra workshopen | Bruk i vanlige prosjekter (80/20 kjernen) | Når du trenger full pakke eller kan sløyfe det |
| :--- | :--- | :--- |
| Slank `AGENTS.md` (20 til 50 linjer) | **Alltid med fra dag 1.** Låser bygg og testkommandoer, mappestruktur og de få arkitekturgrensene som gjelder hver oppgave. | Hold filen kort og flytt alt oppgavespesifikt ut i ferdigheter så konteksten ikke fylles med støy. |
| Flyttbare ferdigheter i `.agents/skills/` (`SKILL.md`) | **Alltid med.** Pakk 3 til 5 gjenbrukbare ferdigheter for kodekvalitet, UI rammer, sikkerhetsgjennomgang og fasebygging. | Bruk `references/` så tunge detaljer kun lastes inn når oppgaven faktisk treffer. |
| Kort plan før kode (`feature-slice` eller Plan Mode) + ny chat | **Alltid med på nye funksjoner.** Stopp og godkjenn en kort plan før agenten endrer filer, og start ny chat per oppgave. | Små tekstfikser og åpenbare enkeltlinjer tar du direkte uten trefaset seremoni. |
| Lokale hooks (`PreToolUse` og `Stop`) og GitHub Actions | **Alltid med.** Blokkér destruktive terminalkommandoer (`git reset --hard`, `git push --force`) med `PreToolUse`, og tving grønne tester og Prettier i `Stop` hook og CI. | `copy-guard` i Modul 2 var en enkel første øvelse i exit koder. På jobb kobler du hooks og CI rett på prosjektets faktiske tester, formatering, linter og typesjekk. |
| Uavhengig kontroll av rå `git diff` (`proof-verify`) | **Bruk før Pull Request og på følsom kode** (autentisering, betaling, tilgangskontroll og datamodell). | I enkeltprosjekter kan kontrolløkten lese reglene rett fra `AGENTS.md`. En separat `proof.json` er mest nyttig når en felles CI sjekk deles på tvers av mange repoer. |
| Prosjektskanner og `project.manifest.json` (`discover.mjs`) | **Kan trygt sløyfes i vanlige enkeltrepoer.** Moderne agenter leser en vanlig `package.json` eller `tsconfig.json` direkte på et øyeblikk. | Hent frem mønsteret når du jobber i store monorepoer med mange ulike pakker, eller mot eksterne datavarehus og skjemaer som agenten ikke ser lokalt. |
| `ARCHITECTURE.md` og `docs/adr.md` (`ADR`) | **Alltid verdt de 30 minuttene det tar.** Gir både nye kolleger og ferske agentøkter raskt overblikk over moduler og hvorfor sentrale valg ble tatt. | Oppdater kun når modulstruktur, sikkerhet eller lagring endres, aldri på vanlige hverdagscommits. |

## Slik ser det ut i et ekte produksjonsprosjekt

Det er lett å vise ryddige regler på en liten øvingsapp, så her er et konkret eksempel fra produksjonsprosjektet **ramma** (bygget med React, TypeScript, Zustand, Vite, Tailwind, Vercel, Supabase, Stripe, Cloudflare R2 og GPU worker hos Modal):

- **`AGENTS.md` (46 linjer):** Fortsatt under 50 linjer, selv med betaling, skyeksport og videopipeline.
- **`ARCHITECTURE.md` (29 linjer):** Nøyaktig de samme tre delene som i Modul 5 (moduler, dataflyt og faste arkitekturgrenser), uten linjenumre.
- **`docs/adr.md` (43 linjer):** Seks korte ADR er for reelle arkitekturvalg (atomisk kredittmodell i Supabase, isolert dev bro, R2 og GPU maskering, SVG sanitisering mot XSS og serverhåndhevet gratisplan).
- **`proof.json` (26 linjer):** `alwaysVerify` på `api/`, `supabase/`, `workers/`, `vercel.json` og `.env`, med regler mot endring av faktureringskolonner, SVG injeksjon og shell injeksjon.

Og minst like viktig er det som **ikke** ligger der: ingen `project-init`, ingen `project.manifest.json`, og ingen tung `copy-guard` hook. `package.json`, `oxlint`, `tsc -b` og `vite build` gjør den jobben.

## Primærkilder per modul

Hele workshopen bygger på åpne bransjestandarder, forskningsartikler og velprøvde ingeniørmønstre.

### Kontekstvinduet og hvorfor lange chatter sprekker (Velkommen)

- **Nelson F. Liu mfl. (Stanford University og UC Berkeley, TACL 2024)** i [Lost in the Middle](https://arxiv.org/abs/2307.03172) dokumenterer hvordan språkmodeller mister taket på regler og fakta som havner midt i lange kontekster.
- **Anthropic Engineering** i [Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices) og [Effective Context Engineering for AI Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) beskriver korte økter, slanke prosjektfiler og arbeidsflyten *Explore, Plan, Code, Commit*.
- **Birgitta Böckeler (Thoughtworks / MartinFowler.com)** i [Context Engineering for Coding Agents](https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html) gjennomgår hvordan strukturerte instrukser, ferdigheter og smale oppgaver styrer kodeagenter i profesjonelle team.

### Åpne standarder for AGENTS.md og SKILL.md (Modul 1)

- **AGENTS.md standarden** på [agents.md](https://agents.md/) (opprinnelig lansert av OpenAI og videreført under Linux Foundation sin *Agentic AI Foundation* sammen med Anthropic og Block) definerer en verktøyuavhengig konvensjon for maskinlesbare prosjektregler på tvers av kodeagenter.
- **Agent Skills spesifikasjonen** på [agentskills.io](https://agentskills.io/specification) (opprinnelig utviklet av Anthropic og donert som åpen standard til *Agentic AI Foundation*) definerer mappestrukturen `.agents/skills/<navn>/SKILL.md` med gradvis innlasting (*progressive disclosure*), `scripts/` og `references/`.
- **Andrea Griffiths (GitHub) og Shishir Tewari (Procore)** i [Build once, run on any agent](https://github.blog/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/) på GitHub Blog viser hvordan ingeniørteam bygger flyttbare ferdigheter som kjører på tvers av GitHub Copilot, Claude Code og Cursor.

### Deterministiske skript og uavhengig diff kontroll (Modul 2)

- **Andrea Griffiths (GitHub)** sitt åpne prosjekt [AndreaGriffiths11/proof-agent](https://github.com/AndreaGriffiths11/proof-agent) introduserer mønsteret der arbeideragent og kontrollagent holdes strengt adskilt, slik at kontrolløkten kun vurderer rå `git diff` og returnerer `PASS`, `FAIL` eller `PARTIAL`.
- **Anthropic Engineering** i [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) beskriver arkitekturmønsteret *Evaluator Optimizer*, der en separat vurderingsinstans kontrollerer resultatet uten å farges av generatorens egne forklaringer.
- **Yosmel Chiang** sitt åpne ferdighetsbibliotek [yosang/skills](https://github.com/yosang/skills) (`grounded-audits`, `lean-architecture`, `ui-craft` og `natural-copy`) dokumenterer praktiske regler mot oppdiktede pirkefeil under kodegjennomgang (*Zero Findings Is a Valid Outcome*).

### Manifeststyrt kartlegging og bygging i korte faser (Modul 3)

- **Shishir Tewari (Procore)** sitt åpne rammeverk [tewarishishir/dataforge](https://github.com/tewarishishir/dataforge) viser hvordan prosjektspesifikke fakta og skjemadata kan skilles ut i en egen manifestfil slik at selve byggeferdighetene forblir gjenbrukbare på tvers av miljøer.
- **Dan North** i [Spike and Stabilize](https://dannorth.net/blog/on-craftsmanship/) beskriver arbeidsformen med å bygge en smal, vertikal skive ende til ende og deretter stabilisere med tester og opprydding i små steg.

### Lokale Lifecycle Hooks og automatisk kontroll i CI (Modul 4)

- **Anthropic dokumentasjon** for [Claude Code Hooks](https://docs.anthropic.com/en/docs/claude-code/hooks) dokumenterer livssyklushendelser som `PreToolUse`, `PostToolUse` og `Stop` for deterministisk blokkering av farlige kommandoer og tvungen testkjøring før avslutning.
- **Visual Studio Code dokumentasjon** for [Agent Hooks i GitHub Copilot](https://code.visualstudio.com/docs/copilot/customization/hooks) dokumenterer hvordan editorer skanner og kjører lokale hooks automatisk i et åpent workspace.
- **Corridor** sin tekniske oversikt [Guide to Hooks](https://www.corridor.dev/learn/hooks) sammenligner sikkerhetsvakter og stoppflagget mot evige løkker på tvers av moderne kodeagenter.

### Teknisk eierskap med ARCHITECTURE.md og ADR (Modul 5)

- **Alex Kladov (`matklad`, opphavsmannen til `rust-analyzer`)** i [ARCHITECTURE.md](https://matklad.github.io/2021/02/06/ARCHITECTURE.md.html) (2021) forklarer hvordan et kort dokument i prosjektroten bør kartlegge grovmaskede moduler, dataflyt og faste arkitekturgrenser uten skjøre linjenumre.
- **Michael Nygard (Cognitect)** i [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) (2011) introduserte **Architecture Decision Records (ADR)** som korte, versjonsstyrte notater med status, kontekst, beslutning og konsekvenser i kildekoden.
