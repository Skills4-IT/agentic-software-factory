# Plan voor #2: US-102 goedkeuringsniveau op basis van het bedrag

> Referentie-uitwerking. In jouw repo heet dit bestand naar het nummer dat US-102 daar kreeg.
> Dit is de versie ná de bijsturing in lab 3, opdracht 2 (de `@copilot`-comment met de extra tests en de naam van de constante).

## Doel
Elke berekende vergoeding krijgt een goedkeuringsniveau: `manager` als het uit te keren bedrag hoger is dan € 250, anders `teamleider`.

## Analyse
- `src/vergoeding/bereken.js`, `berekenVergoeding` (regel 19–42) heeft twee routes: kilometers (regel 23–29) en de overige categorieën (regel 31–41). Beide geven `{ uitTeKeren, opbouw }` terug.
- Het maximum per categorie wordt toegepast in regel 35–36 (`Math.min(ingediend, maximum)`). Het goedkeuringsniveau moet daarná bepaald worden, op `uitTeKeren` (acceptatiecriterium 2).
- `src/vergoeding/tarieven.js` bevat alle grenzen als constante. Daar komt de drempel bij (acceptatiecriterium 3, en de padinstructie voor `src/vergoeding/**`).
- `rondAf` rondt af op hele centen. De vergelijking moet op het afgeronde bedrag gebeuren, zodat € 250,004 (afgerond € 250,00) `teamleider` blijft.
- Bestaande tests in `test/vergoeding.test.js` controleren `opbouw` niet volledig (geen `deepEqual`). Een extra veld breekt ze dus niet.

## Stappen
1. `src/vergoeding/tarieven.js`: voeg `export const GOEDKEURING_DREMPEL = 250;` toe, met commentaar: "Boven dit uit te keren bedrag keurt een manager goed in plaats van de teamleider."
2. `src/vergoeding/bereken.js`: importeer `GOEDKEURING_DREMPEL` en voeg een functie toe:
   `export function goedkeuringsniveau(uitTeKeren) { return uitTeKeren > GOEDKEURING_DREMPEL ? 'manager' : 'teamleider'; }`
3. `src/vergoeding/bereken.js`: zet in beide routes `goedkeuring: goedkeuringsniveau(uitTeKeren)` in `opbouw`, ná het aftoppen en afronden.
4. `test/vergoeding.test.js`: tests uit de sectie Tests, eerst falend (`npm test`), daarna de code.
5. `npm run check` groen; uitvoer in de PR-beschrijving.

## Tests
| Geval | Invoer | Verwacht `opbouw.goedkeuring` |
|---|---|---|
| Precies op de drempel | ov, € 250,00 | `teamleider` |
| Eén cent erboven | ov, € 250,01 | `manager` |
| Afgetopte hotelnota | hotel, € 300 (afgetopt tot € 250) | `teamleider` |
| Hoog bedrag binnen het maximum | opleiding, € 1.000 | `manager` |
| Kilometers | 200 km (afgetopt tot 150 km = € 34,50) | `teamleider` |
| Tekstinvoer | ov, `"250,01"` | `manager` |

## Buiten scope
- Wie de goedkeuring daadwerkelijk uitvoert (workflow, rollen, autorisatie): dit issue levert alleen het niveau in de berekening.
- `src/declaraties/` en `src/server.js`: de API geeft `opbouw` al ongewijzigd terug.
- INC-2291 (bedragen met een punt voor duizendtallen). Let op: tot dat incident is opgelost, kan een bedrag als `"1.234,50"` te laag worden ingelezen en dus ten onrechte `teamleider` krijgen.

## Risico's en open vragen
- Open vraag aan de product owner: geldt "hoger dan € 250" voor het bedrag per declaratie, of voor de som van meerdere declaraties van dezelfde reis? Dit plan gaat uit van per declaratie, zoals de story het formuleert.
- Risico: wordt de drempel later per categorie verschillend, dan moet de constante een object worden. Nu niet doen (YAGNI).
