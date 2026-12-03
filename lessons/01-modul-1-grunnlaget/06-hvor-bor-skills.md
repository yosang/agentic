---
title: "Hvor skal skills ligge"
description: "Slik får du agenten til å oppdage SKILL.md helt av seg selv, forskjellen på prosjekt og globalt, og hvordan du samler dine egne ferdigheter i ett GitHub prosjekt."
order: 6
duration: "6 min"
kind: "fagstoff"
---

## Hvorfor du måtte peke til lab/skills/ manuelt

I Lab 2 måtte du skrive `Bruk lab/skills/clean-ui` i chatten. Årsaken er enkel. Mappen `lab/skills/` er bare vår egen øvingsmappe i denne workshopen, ikke en standard sti som kodeeditoren skanner ved oppstart.

For at en agent skal oppdage en ferdighet helt av seg selv (uten at du nevner den i chatten og uten at du må lime den inn i `AGENTS.md`), må den ligge på en av to faste plasser.

## Alternativ 1 Per prosjekt i .agents/skills/

Opprett mappen `.agents/skills/` helt i roten av prosjektet du jobber i, rett ved siden av `package.json` og `README.md` (samme sted som `.git/`).

```text
mitt-prosjekt/
├── .agents/
│   └── skills/
│       └── clean-ui/
│           └── SKILL.md
├── index.html
└── README.md
```

Når du åpner `mitt-prosjekt/` som aktivt workspace, skanner Antigravity, Cursor og Claude Code automatisk `.agents/skills/`, leser kun `name` og `description`, og aktiverer `clean-ui` helt upromptet når du ber om en nettside.

## Alternativ 2 Globalt for alle prosjekter

Vil du at en ferdighet skal være tilgjengelig i **alle** prosjekter du åpner på maskinen, legger du den i editorens globale skills mappe under hjemmemappen din. I Antigravity er den stien `C:\Users\<brukernavn>\.gemini\config\skills\` på Windows og `~/.gemini/config/skills/` på Mac og Linux.

## Hva er tradeoffen og hva anbefaler vi

Globale ferdigheter er praktiske, men de har en viktig bakside. Hver eneste globale ferdighet laster sin `description` inn i alle samtaler på tvers av alle prosjekter, og en bred designferdighet kan slå inn ubedt i et prosjekt der du egentlig ikke ville ha den.

| Plassering | Fordel | Ulempe | Anbefalt bruk |
| :--- | :--- | :--- | :--- |
| **Per prosjekt (`.agents/skills/`)** | Null støy i andre prosjekter, og følger med i Git så medelever får samme oppsett | Må kopieres inn i prosjekter som trenger den | **Standardvalg.** Bruk for designregler, frontend, API arbeidsflyter og prosjektspesifikke sjekker |
| **Globalt (`~/.gemini/config/skills/`)** | Virker overalt uten oppsett per prosjekt | Spiser litt kontekst i alle prosjekter og kan aktiveres der den ikke hører hjemme | Hold deg til maks 2 til 4 helt generelle personlige ferdigheter du alltid vil ha |

## Samle ferdighetene dine i ett eget skills prosjekt

For å gjøre hverdagen enkel lager mange utviklere ett eget lite GitHub prosjekt (for eksempel `ditt-brukernavn/skills`) der alle ferdighetene deres bor og vedlikeholdes på ett sted. Når du starter et nytt skoleprosjekt eller kundeprosjekt, kopierer du bare inn de 1 til 2 mappene du faktisk trenger ned i `.agents/skills/` i det nye prosjektet.

I resten av denne workshopen lar vi øvelsene ligge i `lab/skills/` så alt er ryddig og lett å skille fra selve kursappen. Vil du teste automatisk oppdagelse allerede nå, kan du kopiere `lab/skills/clean-ui` til `.agents/skills/clean-ui` i roten av din egen fork, starte en ny chat og se at agenten bruker den helt upromptet.
