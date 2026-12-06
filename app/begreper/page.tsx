import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Begreper | Agent Skills",
  description:
    "Norske forklaringer og mentale knagger for de engelske fagbegrepene, ferdighetene og skriptene i workshopen.",
};

interface GlossaryEntry {
  id: string;
  term: React.ReactNode;
  norwegianHook: string;
  lessonHref: string;
  lessonLabel: string;
  paragraphs: React.ReactNode[];
}

interface GlossaryGroup {
  id: string;
  title: string;
  summary: string;
  items: GlossaryEntry[];
}

const GLOSSARY_GROUPS: GlossaryGroup[] = [
  {
    id: "arkitektur",
    title: "Arkitektur og hovedbegreper",
    summary:
      "De sentrale mønstrene i workshopen, hva de egentlig betyr på norsk, og hvorfor de har fått sine engelske navn.",
    items: [
      {
        id: "agents-md",
        term: <code>AGENTS.md</code>,
        norwegianHook: "Faste prosjektregler",
        lessonHref: "/lessons/01-modul-1-grunnlaget/02-hva-er-agents-md",
        lessonLabel: "Modul 1",
        paragraphs: [
          <>
            En kort Markdown fil i roten av prosjektet som kodeeditoren laster automatisk inn i hver
            eneste samtale. Her legger du kun de faste rammene som alltid gjelder i akkurat denne
            kodebasen, som arkitekturkrav, testkommandoer og sikkerhetsgrenser.
          </>,
        ],
      },
      {
        id: "skill-md",
        term: (
          <>
            <code>SKILL.md</code> og Agent Skills
          </>
        ),
        norwegianHook: "Flyttbare ferdigheter",
        lessonHref: "/lessons/01-modul-1-grunnlaget/04-fra-agents-til-skills",
        lessonLabel: "Modul 1",
        paragraphs: [
          <>
            En avgrenset mappe under <code>.agents/skills/</code> med en oppskrift (
            <code>SKILL.md</code>) og eventuelle hjelpeskript eller referansefiler. I motsetning til{" "}
            <code>AGENTS.md</code> følger ikke en ferdighet ett bestemt prosjekt, men kan kopieres
            rett over til neste kodebase uten endringer.
          </>,
        ],
      },
      {
        id: "progressive-disclosure",
        term: "Progressive disclosure",
        norwegianHook: "Gradvis innlasting",
        lessonHref: "/lessons/01-modul-1-grunnlaget/06-hvor-bor-skills",
        lessonLabel: "Modul 1",
        paragraphs: [
          <>
            Prinsippet om at agenten kun leser den korte <code>description</code> teksten øverst i
            hver ferdighet ved oppstart, og først åpner resten av <code>SKILL.md</code> og{" "}
            <code>references/</code> når oppgaven faktisk trenger det. Slik unngår du at
            kontekstvinduet fylles av regler som ikke er relevante akkurat nå.
          </>,
        ],
      },
      {
        id: "proof-agent",
        term: "Proof Agent",
        norwegianHook: "Bevisagent (uavhengig kontrollagent)",
        lessonHref: "/lessons/02-modul-2-proof-agent/02-proof-agent-under-panseret",
        lessonLabel: "Modul 2",
        paragraphs: [
          <>
            En separat KI økt uten chathistorikk som kontrollerer arbeidet til agenten som skrev
            koden. Ordet <em>Proof</em> kommer av at kontrolløren aldri stoler på arbeideragentens
            egen forklaring, men krever konkrete bevis fra rå <code>git diff</code> og eksakte
            linjenumre før den gir dommen <code>PASS</code>, <code>FAIL</code> eller{" "}
            <code>PARTIAL</code>.
          </>,
        ],
      },
      {
        id: "data-forge",
        term: "Data Forge",
        norwegianHook: "Styrt byggeflyt (byggesmia)",
        lessonHref: "/lessons/03-modul-3-data-forge/01-data-forge-arkitekturen",
        lessonLabel: "Modul 3",
        paragraphs: [
          <>
            Navnet stammer fra et ingeniørteam hos Procore som kalte verktøykassen sin{" "}
            <em>Data Forge</em> («datasmia») fordi akkurat deres team bygde datapipelines. Det betyr{" "}
            <strong>ikke</strong> datafabrikkering eller generering av falske testdata.
          </>,
          <>
            I denne workshopen betyr mønsteret to konkrete ting. All prosjektfakta skilles ut i en
            egen manifestfil så ferdighetene forblir gjenbrukbare, og nye funksjoner bygges trinnvis
            i korte faser så kontekstvinduet holder seg rent.
          </>,
        ],
      },
      {
        id: "hooks",
        term: "Hooks",
        norwegianHook: "Automatiske hendelseskroker",
        lessonHref: "/lessons/04-modul-4-orkestrering/02-lab-8-regler-og-hooks",
        lessonLabel: "Modul 4",
        paragraphs: [
          <>
            Små kommandoer som selve kodeeditoren fyrer av mekanisk ved bestemte hendelser, som før
            en melding sendes (<code>PreInvocation</code>) eller idet agenten prøver å avslutte
            svaret sitt (<code>Stop</code>). Fordi editoren styrer dem, kan ikke språkmodellen
            glemme eller hoppe over en hook i lange samtaler.
          </>,
        ],
      },
      {
        id: "sikringsskapet",
        term: "Sikringsskapet, snubletråden og ADR",
        norwegianHook: "Passiv prosjekthukommelse",
        lessonHref: "/lessons/05-modul-5-eierskap/01-sikringsskapet-og-passiv-hukommelse",
        lessonLabel: "Modul 5",
        paragraphs: [
          <>
            Grepet som gjør at du raskt kan ta over koden manuelt etter at agenter har bygget over
            tid. En kort <strong>snubletråd</strong> på tre linjer i <code>AGENTS.md</code> ber
            agenten oppdatere <strong>sikringsskapet</strong> kun ved viktige arkitekturendringer,
            slik at kodekartet og korte arkitekturbeslutninger (<em>ADR</em>,{" "}
            <em>Architecture Decision Record</em>) ligger oppdatert på disk uten å bruke tokens til
            vanlig.
          </>,
        ],
      },
    ],
  },
  {
    id: "ferdigheter",
    title: "Ferdighetene du bygger i labbene",
    summary:
      "Alle de seks SKILL.md mappene i kurset har engelske mappenavn slik at de fungerer rett i vanlige kodebaser. Her er hva hvert navn faktisk står for.",
    items: [
      {
        id: "clean-ui",
        term: <code>clean-ui</code>,
        norwegianHook: "Ryddig grensesnitt",
        lessonHref: "/lessons/01-modul-1-grunnlaget/05-lab-2-din-forste-skill",
        lessonLabel: "Lab 2",
        paragraphs: [
          <>
            Din første rene tekstferdighet uten skript. Den strammer inn design og språk i nettsider
            ved å fjerne typiske KI uvaner som unødvendige merkelapper over overskrifter, tunge
            kortskygger, tankestreker og fylltekst.
          </>,
        ],
      },
      {
        id: "copy-guard",
        term: <code>copy-guard</code>,
        norwegianHook: "Språkvakt",
        lessonHref: "/lessons/02-modul-2-proof-agent/01-lab-3-forste-skript",
        lessonLabel: "Lab 3",
        paragraphs: [
          <>
            Ordet <em>copy</em> betyr her brødtekst og overskrifter (som i <em>copywriting</em>),{" "}
            <strong>ikke</strong> kopiering av kode. Ferdigheten er en mekanisk språkvakt som bruker
            et lite Node skript til å fange tankestreker, midtpunkt og kolon i overskrifter med
            eksakt linjenummer.
          </>,
        ],
      },
      {
        id: "proof-verify",
        term: <code>proof-verify</code>,
        norwegianHook: "Bevissjekk",
        lessonHref: "/lessons/02-modul-2-proof-agent/03-lab-4-proof-verify",
        lessonLabel: "Lab 4",
        paragraphs: [
          <>
            Selve ferdigheten som setter Proof Agent ut i praksis. Den bygger først en nøytral
            kontrollpakke fra Git og sender den deretter til en fersk kontrollagent som ser etter
            sikkerhetshull, logiske feil og brutte prosjektregler før commit.
          </>,
        ],
      },
      {
        id: "project-init",
        term: <code>project-init</code>,
        norwegianHook: "Prosjektskanner",
        lessonHref: "/lessons/03-modul-3-data-forge/02-lab-5-project-init-og-manifest",
        lessonLabel: "Lab 5",
        paragraphs: [
          <>
            Til tross for <em>init</em> i navnet oppretter ikke denne ferdigheten et nytt tomt
            prosjekt slik <code>npm init</code> gjør. Den skanner en eksisterende kodebase og
            lagrer språk, rammeverk, mappestruktur og gyldige kommandoer i en manifestfil, slik at
            andre ferdigheter slipper å gjette.
          </>,
        ],
      },
      {
        id: "feature-slice",
        term: <code>feature-slice</code>,
        norwegianHook: "Trinnvis funksjonsbygging (fasebygging)",
        lessonHref: "/lessons/03-modul-3-data-forge/03-lab-6-faseinndelt-feature-slice",
        lessonLabel: "Lab 6",
        paragraphs: [
          <>
            Uttrykket <em>slice</em> kommer fra <em>vertical slice</em>, altså en avgrenset
            funksjonsbit bygget hele veien fra backend til grensesnitt. Ferdigheten deler byggingen
            inn i tre faser (plan, fokusert bygging og verifisering) med egne oppskrifter i{" "}
            <code>references/</code>, og tvinger agenten til å vente på godkjenning etter Fase 1.
          </>,
        ],
      },
      {
        id: "architecture-trail",
        term: <code>architecture-trail</code>,
        norwegianHook: "Arkitekturspor",
        lessonHref: "/lessons/05-modul-5-eierskap/02-lab-10-kodekart-og-overtakelse",
        lessonLabel: "Lab 10",
        paragraphs: [
          <>
            Ferdigheten som holder «sikringsskapet» ajour. Den tier helt stille ved vanlige
            småendringer, og oppdaterer kun kodekartet og beslutningsloggen når sikkerhet,
            autentisering, lagring eller datamodell legges om.
          </>,
        ],
      },
    ],
  },
  {
    id: "skript-og-filer",
    title: "Skript og nøkkelfiler under panseret",
    summary:
      "Små hjelpeskript og JSON filer som tar seg av det som krever 100 prosent mekanisk presisjon uten bruk av tokens.",
    items: [
      {
        id: "check-copy",
        term: <code>check-copy.mjs</code>,
        norwegianHook: "Tekstsjekk skript",
        lessonHref: "/lessons/02-modul-2-proof-agent/01-lab-3-forste-skript",
        lessonLabel: "Lab 3",
        paragraphs: [
          <>
            Node skriptet inne i <code>copy-guard</code>. Det leser gjennom HTML, Markdown og
            tekstfiler på et tidels sekund, hopper over kodeblokker, og avslutter med exit kode{" "}
            <code>1</code> hvis det finner ulovlige tegn eller kolon i overskrifter.
          </>,
        ],
      },
      {
        id: "prepare-diff",
        term: (
          <>
            <code>prepare-diff.mjs</code> og <code>proof.json</code>
          </>
        ),
        norwegianHook: "Kontrollpakke bygger og regelfil",
        lessonHref: "/lessons/02-modul-2-proof-agent/03-lab-4-proof-verify",
        lessonLabel: "Lab 4",
        paragraphs: [
          <>
            <code>proof.json</code> bestemmer hvilke filer som er følsomme (som{" "}
            <code>server.js</code>) og hvilke sikkerhetsregler som gjelder i prosjektet.{" "}
            <code>prepare-diff.mjs</code> henter rå <code>git diff</code> rett fra disken og setter
            sammen en ferdig <strong>kontrollpakke</strong> helt uten støy fra byggechatten.
          </>,
        ],
      },
      {
        id: "discover",
        term: (
          <>
            <code>discover.mjs</code> og <code>project.manifest.json</code>
          </>
        ),
        norwegianHook: "Kartleggingsskript og prosjektprofil",
        lessonHref: "/lessons/03-modul-3-data-forge/02-lab-5-project-init-og-manifest",
        lessonLabel: "Lab 5",
        paragraphs: [
          <>
            Ordet <em>discovery</em> betyr her automatisk kartlegging. Skriptet{" "}
            <code>discover.mjs</code> leser <code>package.json</code>, <code>tsconfig.json</code> og
            mappene i prosjektet og skriver fasiten til <code>project.manifest.json</code>, med{" "}
            <code>null</code> på kommandoer som ikke finnes.
          </>,
        ],
      },
      {
        id: "verify-phase",
        term: (
          <>
            <code>verify-phase.mjs</code> og <code>.build-state/</code>
          </>
        ),
        norwegianHook: "Faseport og tilstandsmappe",
        lessonHref: "/lessons/04-modul-4-orkestrering/01-lab-7-tilstandsfil",
        lessonLabel: "Lab 7",
        paragraphs: [
          <>
            Når en plan i <code>feature-slice</code> godkjennes, lagres fremdriften som en liten
            JSON fil i <code>.build-state/</code>. Skriptet <code>verify-phase.mjs</code> fungerer
            som en mekanisk portvakt som nekter Fase 2 eller Fase 3 å starte før forrige fase står
            registrert som fullført på disk.
          </>,
        ],
      },
      {
        id: "hook-scripts",
        term: (
          <>
            <code>copy-guard-stop.mjs</code> og <code>context-budget.mjs</code>
          </>
        ),
        norwegianHook: "Stoppvakt og kontekstvokter",
        lessonHref: "/lessons/04-modul-4-orkestrering/02-lab-8-regler-og-hooks",
        lessonLabel: "Lab 8",
        paragraphs: [
          <>
            To lokale hook skript i Modul 4. <code>copy-guard-stop.mjs</code> tvinger agenten til å
            rette språkfeil før den får lov til å avslutte svaret sitt, mens{" "}
            <code>context-budget.mjs</code> leser tokenbruken og varsler deg ved 30 og 50 prosent
            fylt kontekstvindu.
          </>,
        ],
      },
      {
        id: "kodekart-filer",
        term: (
          <>
            <code>docs/README.md</code> og <code>developerlog.md</code>
          </>
        ),
        norwegianHook: "Kodekart og beslutningslogg",
        lessonHref: "/lessons/05-modul-5-eierskap/02-lab-10-kodekart-og-overtakelse",
        lessonLabel: "Lab 10",
        paragraphs: [
          <>
            De to passive filene som <code>architecture-trail</code> holder ved like.{" "}
            <code>docs/README.md</code> er en kompakt <em>Hvor i koden endrer jeg X</em> tabell med
            funksjonsnavn du kan søke opp med <code>Ctrl+F</code>, mens{" "}
            <code>developerlog.md</code> forklarer kort hvorfor viktige arkitekturvalg ble tatt og
            hvilke fallgruver du må passe på.
          </>,
        ],
      },
    ],
  },
];

export default function GlossaryPage() {
  return (
    <article className="reading-stage">
      <header className="lesson-header">
        <h1 className="lesson-title">Begreper og ordliste</h1>
        <p className="lesson-description">
          En rask oversikt på rett frem norsk over hva de engelske navnene, ferdighetene og
          skriptene i workshopen egentlig betyr, og hvor i kurset du møter dem.
        </p>
      </header>

      <div className="glossary-sections">
        {GLOSSARY_GROUPS.map((group) => (
          <section key={group.id} className="glossary-group">
            <div className="glossary-group-head">
              <h2 className="glossary-group-title">{group.title}</h2>
              <p className="glossary-group-summary">{group.summary}</p>
            </div>

            <div className="glossary-list">
              {group.items.map((item) => (
                <div key={item.id} id={item.id} className="glossary-item">
                  <div className="glossary-head">
                    <div className="glossary-titles">
                      <h3 className="glossary-term">{item.term}</h3>
                      <span className="glossary-norwegian">{item.norwegianHook}</span>
                    </div>
                    <Link href={item.lessonHref} className="glossary-ref">
                      {item.lessonLabel}
                    </Link>
                  </div>
                  <div className="glossary-body">
                    {item.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <footer className="lesson-footer">
        <div className="pager">
          <Link href="/" className="pager-link">
            <span className="pager-label">Tilbake</span>
            <span className="pager-title">Kursoversikt</span>
          </Link>
          <Link href="/faq" className="pager-link next">
            <span className="pager-label">Neste</span>
            <span className="pager-title">Ofte stilte spørsmål</span>
          </Link>
        </div>
      </footer>
    </article>
  );
}
