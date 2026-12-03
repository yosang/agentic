---
title: "Den mentale modellen"
description: "Hvorfor oppmerksomhet er et nullsumspill, og hvordan du skiller mellom faste grenser, implementasjonsfrihet, verktøy og Agent Skills."
order: 0
duration: "6 min"
kind: "fagstoff"
---

## Oppmerksomhet er et nullsumspill

En KI agent er som en ny, hukommelsesløs leieboer som flytter inn hver morgen, gjør en konkret jobb, og flytter ut igjen før neste økt. Samtidig er kontekstvinduet til modellen et nullsumspill. Hvert eneste ord du legger inn før oppgaven starter, stjeler oppmerksomhet fra selve koden den skal løse.

Kommer du på hytta for et døgn, trenger du bare det som velter oppholdet hvis det glemmes (vann, varme og nøkler). Får du en plakat på førti detaljregler, bruker du all energi på småting og glemmer hovedkrana. Det samme skjer med en KI agent når tre viktige arkitekturregler drukner blant tretti stilpreferanser. Modellen mister oversikten, skriver overkomplisert kode, og risikerer at lange regler motsier hverandre.

## Fire enkle lag som holder konteksten slank

| Lag | Hverdagssammenligning | I kode |
| :--- | :--- | :--- |
| Grunnkunnskap | Norsk lov ("ikke tenn bål på gulvet") | Syntaks, HTTP og vanlig sikkerhet som modellen allerede kan. Dropp dette helt. |
| `AGENTS.md` | Vann, varme og nøkler (pluss lappen om rør inne på badet) | Korte, faste grenser som alltid gjelder (arkitektur, mappestruktur og testkommando). Hold den under 50 til 80 linjer, og bruk gjerne egne små `AGENTS.md` i undermapper. |
| Implementasjonsfrihet | Hvordan brødskiva smøres | Om agenten velger `for...of` eller `.map()`. Mindre detaljstyring gir enklere og bedre løsninger. |
| Verktøy og Skills | Termostat på veggen og oppskriftskort i skuffen | Kommandoer som gir et kontant ja eller nei (`npm test`, Prettier, skript) og `SKILL.md` mapper som først åpnes når den spesifikke jobben dukker opp. |

## Fire sjekkpunkter før du skriver en ny regel

1. Gjelder dette hver gang noen åpner kjøleskapet? Legg en kort linje i `AGENTS.md` (helst i den mappen det faktisk gjelder).
2. Kan et verktøy sjekke det mekanisk? Gi agenten en kommando som gir et kontant ja eller nei fremfor ti linjer forklaring.
3. Er dette en fast prosedyre for en bestemt jobb? Pakk den som en egen `SKILL.md` som kun lastes ved behov.
4. Handler det egentlig bare om hvordan brødskiva smøres? Ikke skriv noen regel. La agenten bruke hodet innenfor rammene.
