# Plan voor #3: US-103 dubbele declaraties weigeren en geen IBAN in logs

> Referentie-uitwerking van lab 7, opdracht 2. De story-orchestrator laat dit plan door de planner schrijven; de mens keurt het goed vóór de implementer begint. Label `security`: de security-auditor beoordeelt de PR.

## Doel
Er komt geen IBAN meer in de applicatielogs, en dezelfde declaratie binnen 24 uur wordt geweigerd met HTTP 409.

## Analyse
- `src/declaraties/declaratie.js` regel 29: `console.log('Nieuwe declaratie ontvangen', JSON.stringify(declaratie))` logt de volledige declaratie, inclusief `iban`. Dit is de pentestbevinding.
- `registreerDeclaratie` (regel 26–41) slaat declaraties op in een `Map` met `ontvangenOp`, maar controleert niet op dubbele declaraties.
- `src/server.js` regel 22–23 maakt van elke `DeclaratieFout` status 400. Voor een dubbele declaratie moet dat 409 worden (acceptatiecriterium 3), zonder de andere validatiefouten te veranderen.
- `.github/instructions/declaraties.instructions.md` zegt: log alleen `personeelsnummer`, `declaratieId` en `status`; een IBAN nooit, ook niet gedeeltelijk.
- `test/declaraties.test.js` reset de opslag met `_resetVoorTests()` vóór elke test. `test/server.test.js` start een echte server op een vrije poort.

## Stappen
1. `src/declaraties/declaratie.js`: voeg `export class DubbeleDeclaratieFout extends DeclaratieFout` toe, met de vaste melding "Deze declaratie is al ingediend". Omdat hij van `DeclaratieFout` erft, blijft acceptatiecriterium 2 ("geeft een `DeclaratieFout`") waar.
2. `src/declaraties/declaratie.js`: geef `registreerDeclaratie` een tweede, optionele parameter `{ nu = new Date() } = {}`. Zo kan een test de tijd meegeven zonder te wachten; de server hoeft niets mee te geven.
3. `src/declaraties/declaratie.js`: zoek vóór het opslaan naar een declaratie met hetzelfde `personeelsnummer`, dezelfde `omschrijving` (na `trim()`) en hetzelfde `bedrag`, ontvangen minder dan 24 uur vóór `nu`. Gevonden: gooi `DubbeleDeclaratieFout`. Zet de 24 uur als constante `DUBBEL_BINNEN_MS` in hetzelfde bestand.
4. `src/declaraties/declaratie.js`: vervang de log door `console.log('Nieuwe declaratie ontvangen', JSON.stringify({ personeelsnummer, declaratieId, status }))`, ná het bepalen van `declaratieId` en `status`.
5. `src/server.js`: vang `DubbeleDeclaratieFout` af vóór de algemene regel en geef 409 met `{ fout: err.message }`.
6. Tests uit de sectie Tests, eerst falend. Daarna `npm run check` groen; uitvoer in de PR.

## Tests
| Geval | Bestand | Verwacht |
|---|---|---|
| Geen IBAN in de log, ook niet gedeeltelijk (`NL91`, `0417164300`) | `test/declaraties.test.js` | geen enkele `console.log`-aanroep bevat het IBAN; wel `personeelsnummer` en `declaratieId` |
| Zelfde declaratie direct opnieuw | `test/declaraties.test.js` | `DubbeleDeclaratieFout`, ook `instanceof DeclaratieFout`, melding "Deze declaratie is al ingediend" |
| Zelfde declaratie 23:59:59 later | `test/declaraties.test.js` | geweigerd |
| Zelfde declaratie precies 24 uur later | `test/declaraties.test.js` | ingediend |
| Ander bedrag, andere omschrijving of ander personeelsnummer | `test/declaraties.test.js` | ingediend |
| Omschrijving met extra spaties eromheen | `test/declaraties.test.js` | geweigerd (zelfde declaratie) |
| `POST /declaraties` twee keer dezelfde | `test/server.test.js` | 201, daarna 409 met `{ fout: "Deze declaratie is al ingediend" }` |
| Andere validatiefout | `test/server.test.js` | blijft 400 |
| Response bevat geen IBAN | `test/server.test.js` | body van 201 heeft alleen `declaratieId` en `status` |

## Buiten scope
- Hoofdletters in de omschrijving negeren: niet gevraagd, zie open vragen.
- Bestaande logs opschonen of de logretentie aanpassen: dat is een actie voor beheer, geen code.
- Persistente opslag: de opslag blijft in het geheugen. Na een herstart is de 24-uurscontrole leeg.
- `src/vergoeding/` en INC-2291.

## Risico's en open vragen
- Grens: "binnen 24 uur" lezen we als "minder dan 24 uur". Precies 24 uur later is dus een nieuwe declaratie. Bevestigen met de product owner.
- Moet "Lunch met klant" gelijk zijn aan "lunch met klant"? Dit plan zegt nee (alleen spaties eromheen worden genegeerd). Bevestigen.
- Een medewerker die echt twee keer hetzelfde bedrag voor hetzelfde doel heeft uitgegeven, moet de omschrijving aanpassen. De foutmelding moet dat duidelijk maken; de tekst ligt vast in de story.
- `console.error(err)` in `src/server.js` logt onverwachte fouten. Bevat zo'n fout ooit de request body, dan kan er alsnog een IBAN in de log komen. Laat de security-auditor hier expliciet naar kijken.
- Na een herstart van de server is de opslag leeg, dus een dubbele declaratie kan dan alsnog door. Acceptabel voor deze oefenapp, niet voor productie.
