/**
 * Single source of truth for renamed or merged lesson IDs (`<section>/<lesson>`).
 * Drives both HTTP 308 redirects in `next.config.ts` and `localStorage`
 * progress migration in `lib/progress.ts`.
 */
export const LEGACY_LESSON_MAP: Record<string, string> = {
  "01-modul-1-grunnlaget/05-fire-modenhetsnivaer":
    "01-modul-1-grunnlaget/06-hvor-bor-skills",
  "01-modul-1-grunnlaget/07-veikartet-videre":
    "01-modul-1-grunnlaget/06-hvor-bor-skills",
  "02-modul-2-proof-agent/04-lab-uke-1-og-2-forste-skript":
    "02-modul-2-proof-agent/01-lab-3-forste-skript",
  "02-modul-2-proof-agent/03-proof-agent-under-panseret":
    "02-modul-2-proof-agent/02-proof-agent-under-panseret",
  "02-modul-2-proof-agent/05-lab-uke-3-og-4-proof-verify":
    "02-modul-2-proof-agent/03-lab-4-proof-verify",
  "02-modul-2-proof-agent/06-fra-lab-til-automatikk":
    "02-modul-2-proof-agent/04-sett-opp-i-demo-app",
  "03-modul-3-data-forge/02-lab-3-project-init-og-manifest":
    "03-modul-3-data-forge/02-lab-5-project-init-og-manifest",
  "03-modul-3-data-forge/03-lab-4-faseinndelt-feature-slice":
    "03-modul-3-data-forge/03-lab-6-faseinndelt-feature-slice",
  "03-modul-3-data-forge/05-veien-videre":
    "03-modul-3-data-forge/05-kodekvalitet-med-prettier",
  "03-modul-3-data-forge/06-fra-lab-til-automatikk":
    "03-modul-3-data-forge/06-selvgaende-byggeflyt",
  "04-modul-4-samspill/01-lab-5-tilstandsfil-og-samspill":
    "04-modul-4-orkestrering/01-lab-7-slank-agents-md",
  "04-modul-4-orkestrering/01-lab-7-tilstandsfil":
    "04-modul-4-orkestrering/01-lab-7-slank-agents-md",
  "04-modul-4-samspill/02-lab-6-ci-og-flytte-til-egne-prosjekter":
    "04-modul-4-orkestrering/03-lab-9-github-actions",
  "04-modul-4-orkestrering/02-lab-8-github-actions":
    "04-modul-4-orkestrering/03-lab-9-github-actions",
  "04-modul-4-samspill/03-lab-7-regler-og-hooks":
    "04-modul-4-orkestrering/02-lab-8-regler-og-hooks",
  "04-modul-4-orkestrering/03-lab-9-regler-og-hooks":
    "04-modul-4-orkestrering/02-lab-8-regler-og-hooks",
  "05-modul-5-eierskap/02-lab-8-kodekart-og-overtakelse":
    "05-modul-5-eierskap/02-lab-10-architecture-docs",
  "05-modul-5-eierskap/02-lab-10-kodekart-og-overtakelse":
    "05-modul-5-eierskap/02-lab-10-architecture-docs",
  "05-modul-5-eierskap/03-avslutning-og-veien-videre":
    "06-modul-6-produksjon/03-avslutning-og-veien-videre",
};
