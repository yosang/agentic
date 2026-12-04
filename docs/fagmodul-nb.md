# Fagmodul i Agent Skills

En praktisk workshop for utviklere og studenter som vil gå fra tilfeldige chatprompter til en fast, gjenbrukbar arbeidsflyt for KI agenter. Alt bygger på prinsippene i GitHub sin guide [Build once, run on any agent](https://blog.github.com/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/), inkludert **Proof Agent** og **Data Forge**.

Hele kurset ligger åpent på [agentic.yosmel.no](https://agentic.yosmel.no) og kan følges i ditt eget tempo. Du bygger alt i en egen `lab/` mappe og tester mot den medfølgende `demo-app/` serveren, helt uten å risikere kode i egne prosjekter.

## Hva dette handler om

Når du bruker KI gjennom løse enkeltmeldinger i en chat, forsvinner reglene så snart vinduet lukkes. Legger du alt inn i en stor prosjektfil, fyller du opp minnet med støy og mister presisjon etter hvert som oppgaven vokser.

I denne modulen lærer du å strukturere arbeidet med korte `AGENTS.md` filer, flyttbare `SKILL.md` mapper med gradvis innlasting, små Node skript som kontrollerer kode mekanisk og en uavhengig kontrollagent som leser rå `git diff` før commit. Det samme oppsettet fungerer på tvers av Antigravity, GitHub Copilot, Claude Code og Cursor.

## Hva du skal bygge

Workshopen består av fem moduler med ti hovedlabber og praktiske mellomsteg. Du trenger bare Node.js, Git og et agentverktøy etter eget valg.

| Modul | Hva du bygger | Estimert tid |
| :--- | :--- | :--- |
| Modul 1. Grunnlaget | Din første `AGENTS.md` med ren pensum CSS og din første flyttbare `SKILL.md` (`clean-ui`) | 45 til 60 min |
| Modul 2. Proof Agent | Et fast sjekkskript (`copy-guard` med `check-copy.mjs`), en uavhengig kontrollagent (`proof-verify` med `prepare-diff.mjs` og `proof.json`) og automatisk oppdagelse i `demo-app/` | 1,5 til 2 timer |
| Modul 3. Data Forge | Prosjektskanneren `project-init`, den faseinndelte byggeferdigheten `feature-slice` med Prettier i Fase 3, manuell testing i Postman og selvgående byggeflyt i `demo-app/` | 1,5 til 2 timer |
| Modul 4. Orkestrering | Mekanisk fasesjekk med tilstandsfil (`.build-state/`), automatisk sjekk i GitHub Actions, faste regler i `AGENTS.md` og livssyklus hooks | 1 til 1,5 timer |
| Modul 5. Eierskap | Snubletråd i `AGENTS.md`, søkbart kodekart i `docs/README.md` og kompakt beslutningslogg i `developerlog.md` | 30 til 45 min |

## Hva du sitter igjen med

Når du er ferdig med alle fem modulene, har du bygget et komplett lite økosystem som du kan ta med deg rett inn i skoleprosjekter, eksamen og jobb.

1. Du kan styre en KI agent med korte, presise `AGENTS.md` og `SKILL.md` filer som lastes inn kun når de trengs.
2. Du kan skrive små Node skript uten tunge avhengigheter som fanger feil mekanisk med exit kode `0` eller `1`.
3. Du kan sette opp en uavhengig kontrollagent som vurderer rå `git diff` mot prosjektets egne regler og leverer `PASS`, `FAIL` eller `PARTIAL` med eksakte linjenumre.
4. Du kan skille prosjektdata ut i et manifest og bygge nye funksjoner trinnvis i korte faser med formatering, automatiske tester og lagret tilstand mellom økter.
5. Du beholder full oversikt og eierskap i egen kodebase gjennom et søkbart kodekart og korte arkitekturbeslutninger.

## Slik kommer du i gang

1. Åpne kursportalen på [agentic.yosmel.no](https://agentic.yosmel.no). Progresjonen din lagres lokalt i nettleseren.
2. Fork kildekoden på [github.com/yosang/agentic](https://github.com/yosang/agentic) til din egen GitHub konto og klon den lokalt.
3. Velg agentverktøyet du allerede bruker (Antigravity, GitHub Copilot, Claude Code eller Cursor) og start på Modul 1.

Regn med rundt **5,5 til 7 timer** effektiv tid totalt. Du kan ta alt på en rolig helg, eller fordele en modul i uka ved siden av studier og jobb.
