---
title: "Om workshopen"
description: "Hvem jeg er, hva vi skal bygge gjennom modulene, og hva du kan når du er ferdig."
order: 1
duration: "5 min"
kind: "fagstoff"
---

<div class="author-intro">
  <img src="/images/portrait.jpg" alt="Portrett av Yosmel Chiang" loading="eager" />
  <p>
    Jeg heter <strong>Yosmel Chiang</strong>, er fullstackutvikler utdannet ved Noroff, driver eget programvareselskap på Otta og er medgründer av Ember Booking. Du finner mer om prosjektene mine på <a href="https://yosmel.no" target="_blank" rel="noreferrer">yosmel.no</a>, og vil du lese mer om hvordan jeg bruker KI i hverdagen kan du ta en titt på <a href="https://yosmel.no/ai" target="_blank" rel="noreferrer">yosmel.no/ai</a>.
  </p>
</div>

## Hva denne workshopen handler om

De fleste utviklere bruker KI gjennom løse enkeltprompter som forsvinner så snart chatten lukkes. Denne workshopen tar deg fra null til en praktisk, gjenbrukbar arkitektur for **Agent Skills** basert på prinsippene i GitHub sin guide *Build once, run on any agent*, inkludert **Proof Agent** og **Data Forge**.

Alt er lagt opp som en praktisk fagskolemodul uten unødvendig teori. Du bygger alt steg for steg inne i `lab/` mappen og tester direkte mot det medfølgende øvingsprosjektet `demo-app/`, helt uten å risikere kode i dine egne prosjekter.

## Hva du kan når du er ferdig

Når du har jobbet deg gjennom alle åtte labbene, sitter du igjen med fem konkrete ferdigheter du kan ta med deg rett inn i egne prosjekter og studier.

1. Du kan skrive slanke `SKILL.md` mapper med treffsikre YAML utløsere og gradvis innlasting via `references/` som fungerer likt på tvers av Antigravity, GitHub Copilot, Claude Code og Cursor.
2. Du kan bygge små, deterministiske sjekkskript i innebygd Node (uten eksterne pakker) som fanger feil mekanisk med exit kode `0` eller `1`.
3. Du kan sette opp en uavhengig kontrollagent (**Proof Agent**) som vurderer rå `git diff` mot prosjektregler uten tilgang til arbeideragentens egen forklaring.
4. Du kan skille prosjektdata ut i et eget manifest (**Data Forge**) og styre større funksjoner gjennom korte faser med lagret tilstand og automatisk sjekk i GitHub Actions.
5. Du kan beholde full oversikt i egen kodebase gjennom en snubletråd i `AGENTS.md`, et `Ctrl+F` kodekart i `docs/README.md` og kompakte arkitekturbeslutninger i `developerlog.md`.

## Hvor lang tid det tar

Workshopen tar rundt **5 til 6,5 timer** effektiv tid hvis du skriver, kjører og tester alt selv underveis.

| Del | Estimert tid | Tempo ved siden av studier |
| :--- | :--- | :--- |
| Modul 1 Proof Agent | 2 til 2,5 timer | En kveld eller to økter i uke 1 |
| Modul 2 Data Forge | 1,5 til 2 timer | En kveld i uke 2 |
| Modul 3 Samspill | 1 til 1,5 timer | En økt i uke 3 |
| Modul 4 Eierskap | 30 til 45 min | En kort avslutningsøkt |

Hvis du vil gjennom det kjapt, klarer du hele kurset på en rolig helg. Tar du det ved siden av Noroff og jobb, er du gjennom alt på tre til fire uker uten stress.

## Slik kommer du i gang

Du kan lese og krysse av gjennom hele workshopen på [agentic.yosmel.no](https://agentic.yosmel.no). Progresjonen lagres automatisk i nettleseren din via `localStorage`.

For å løse de praktiske oppgavene i `lab/` og teste mot `demo-app/`, forker du prosjektet til din egen GitHub konto. Neste leksjon tar deg steg for steg gjennom fork, synkronisering og hvordan du sender inn feilmeldinger eller forbedringer.
