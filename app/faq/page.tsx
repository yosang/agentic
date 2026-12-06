import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ofte stilte spørsmål | Agent Skills",
  description:
    "Svar på typiske spørsmål om hvordan workshopen er bygget, kvalitetssikret og strukturert.",
};

interface FaqItem {
  id: string;
  question: string;
  paragraphs: React.ReactNode[];
  defaultOpen?: boolean;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "bygget-med-ki",
    question: "Har du bygget denne workshopen med KI?",
    defaultOpen: true,
    paragraphs: [
      <>
        Ja, arkitekturen og selve implementasjonen av kursportalen er bygget med støtte fra KI.
        Samtidig er kildene og referansene i workshopen helt reelle, blant annet GitHub guiden{" "}
        <a
          href="https://blog.github.com/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/"
          target="_blank"
          rel="noreferrer"
        >
          Build once, run on any agent
        </a>{" "}
        som la grunnlaget for hele opplegget, sammen med mine egne ferdigheter som ble brukt aktivt
        under utviklingen.
      </>,
      <>
        Ingenting i pensumet er funnet på eller gjettet seg frem til. Jeg har selv gått gjennom hele
        workshopen leksjon for leksjon, testet all kode i mitt eget private VS Code oppsett og
        dobbeltsjekket at alt fungerer som beskrevet før publisering.
      </>,
    ],
  },
  {
    id: "ingen-skills-i-repoet",
    question: "Hvorfor ligger det ingen egne SKILL.md filer eller agentoppsett i dette repoet?",
    defaultOpen: true,
    paragraphs: [
      <>
        Bortsett fra den autogenererte <code>AGENTS.md</code> filen som Next.js oppretter
        automatisk, er dette helt bevisst.
      </>,
      <>
        Mine egne ferdigheter ligger i et eget privat repo (<code>yosang/skills</code>) som jeg har
        bygget og brukt lenge før dette prosjektet ble til. Når jeg jobber med denne workshopen,
        bruker jeg de ferdighetene utenfra.
      </>,
      <>
        Hensikten er å holde øvingsrepoet ryddig, oversiktlig og uten fasit eller unødvendig støy,
        slik at det er enkelt for deg å navigere i koden og bygge dine egne ferdigheter i{" "}
        <code>lab/</code>.
      </>,
    ],
  },
  {
    id: "hvorfor-skills-og-skript",
    question:
      "Hvorfor skrive SKILL.md filer og faste sjekkskript når KI modellene stadig blir smartere?",
    paragraphs: [
      <>
        Selv sterke modeller tar snarveier eller gjetter når kravene er uklare og resultatet ikke
        verifiseres. Flyttbare <code>SKILL.md</code> filer og faste sjekkskript gir deg kontroll,
        repeterbarhet og eierskap, uavhengig av hvilken modell som er best neste måned.
      </>,
    ],
  },
  {
    id: "verktoyuavhengig",
    question: "Er workshopen låst til ett bestemt KI verktøy?",
    paragraphs: [
      <>
        Nei. Mønstrene du lærer (strukturerte <code>SKILL.md</code> ferdigheter, lokale sjekkskript,
        Proof Agent og Data Forge) er laget for å være flyttbare. Du kan bruke dem med Google
        Antigravity, GitHub Copilot, Cursor eller Claude Code, og ta dem med videre hvis du bytter
        verktøy senere.
      </>,
    ],
  },
  {
    id: "vibe-coding",
    question: "Er dette vibe coding, eller lærer jeg faktisk programvareutvikling?",
    paragraphs: [
      <>
        Workshopen trener deg i å bygge en tydelig arkitektur rundt programvareutvikling med KI
        assistanse. Du spesifiserer konkrete rammer, krever bevis gjennom tester og faste
        sjekkskript, og undersøker og tester koden selv underveis.
      </>,
      <>
        Målet er at du beholder fullt eierskap til hele kodebasen, også når en utvikler skal overta
        prosjektet senere. Løsningen struktureres slik at en utvikler på hvilket som helst nivå kan
        gå inn, forstå koden og gjøre endringer manuelt uten å være avhengig av KI.
      </>,
    ],
  },
  {
    id: "skole-og-eksamen",
    question: "Kan jeg bruke dette oppsettet på skoleoppgaver og eksamen?",
    paragraphs: [
      <>
        Følg alltid retningslinjene til skolen din og oppgi bruk av KI der det kreves. Oppsettet i
        denne workshopen er ment som en ansvarlig arbeidsmåte der du selv legger arkitekturen, tar
        de faglige valgene og forstår hver linje du leverer fra deg.
      </>,
      <>
        Unngå å la en agent skrive logikk eller struktur du ikke klarer å bygge og forklare på egen
        hånd med lukket skjerm. Arbeidsgivere merker raskt i tekniske intervjuer om du behersker
        grunnfaget uten KI støtte, og ekte kompetanse krever at du gjør selve tenkingen selv.
      </>,
    ],
  },
  {
    id: "demo-app-uten-rammeverk",
    question: "Hvorfor er demo-app/ bygget helt uten rammeverk og eksterne pakker?",
    paragraphs: [
      <>
        Det er et bevisst valg for å fjerne støy. Når <code>demo-app/</code> kjører rett på vanlig
        Node.js uten byggesteg eller pakkefeil, kan du bruke all energien på å lære
        agentferdigheter, arbeidsflyt og verifisering.
      </>,
    ],
  },
  {
    id: "lokalt-eller-nettleser",
    question: "Må jeg klone repoet og kjøre det lokalt, eller holder det å lese på nettsiden?",
    paragraphs: [
      <>
        Du kan lese hele fagstoffet direkte på nettsiden. For å få fullt utbytte av øvelsene i{" "}
        <code>lab/</code> og teste dem direkte mot <code>demo-app/</code>, anbefales det å forke og
        klone repoet lokalt.
      </>,
    ],
  },
  {
    id: "ulik-agent-output",
    question: "Hva om agenten min skriver litt annen kode enn på skjermbildene i kurset?",
    paragraphs: [
      <>
        Det er helt normalt. Språkmodeller formulerer planer, funksjonsnavn og hjelpevariabler litt
        forskjellig fra kjøring til kjøring og fra modell til modell.
      </>,
      <>
        Det viktige i workshopen er at rammene rundt holder, altså at agenten stopper for
        godkjenning i Fase 1, at sjekkskriptene svarer med exit kode <code>0</code>, at{" "}
        <code>npm test</code> består, og at kontrollagenten fanger ekte regelbrudd.
      </>,
    ],
  },
  {
    id: "progresjon",
    question: "Hvor lagres fremgangen min?",
    paragraphs: [
      <>
        Avkryssede leksjoner lagres kun lokalt i nettleseren din (<code>localStorage</code>), helt
        uten innlogging eller sporing. Bytter du nettleser eller enhet, starter avkrysningen på
        nytt.
      </>,
    ],
  },
  {
    id: "feil-og-forbedringer",
    question: "Hvordan melder jeg fra om feil eller forslag til forbedringer?",
    paragraphs: [
      <>
        Finner du feil i fagstoffet, ødelagte lenker eller noe som kan forbedres, opprett gjerne en
        Issue eller send inn en Pull Request i GitHub repoet.
      </>,
    ],
  },
];

export default function FaqPage() {
  return (
    <article className="reading-stage">
      <header className="lesson-header">
        <h1 className="lesson-title">Ofte stilte spørsmål</h1>
        <p className="lesson-description">
          Svar på typiske spørsmål om hvordan denne workshopen er laget, testet og bygget opp.
        </p>
      </header>

      <div className="faq-list">
        {FAQ_ITEMS.map((item) => (
          <details key={item.id} className="faq-item" open={item.defaultOpen}>
            <summary className="faq-question">
              <span>{item.question}</span>
              <span className="faq-indicator" aria-hidden="true" />
            </summary>
            <div className="faq-answer prose">
              {item.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </details>
        ))}
      </div>

      <footer className="lesson-footer">
        <Link href="/" className="pager-link">
          <span className="pager-label">Tilbake</span>
          <span className="pager-title">Kursoversikt</span>
        </Link>
      </footer>
    </article>
  );
}
