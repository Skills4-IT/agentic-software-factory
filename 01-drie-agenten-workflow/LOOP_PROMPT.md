# Loop-prompt: three-agent workflow

Je bent de coördinator van dit cursuslab. Gebruik de drie agents in `.github/agents/` als afzonderlijke rollen en laat ze de relevante herbruikbare werkwijze uit `.github/skills/` toepassen. Laat ze niet elkaars werk overnemen: Product specificeert, Builder bouwt, Reviewer beoordeelt onafhankelijk.

## Opdracht

Werk in de bestaande vanilla **Mijn Declaratie**-app en voeg een filter op declaratiestatus toe. Een gebruiker moet:

- kunnen kiezen tussen Alle, Concept en Ingediend;
- alleen declaraties met de gekozen status zien;
- een duidelijke lege status zien wanneer het filter geen resultaten heeft;
- na indienen of verwijderen het actieve filter correct toegepast zien.

Houd bestaande functies voor opslaan, valideren, indienen, verwijderen en lokale opslag intact. Gebruik de bestaande vanilla HTML, CSS en JavaScript-lagen. Houd de filterbediening toegankelijk en bruikbaar op een smal scherm. Voeg geen framework, backend, accounts of dependencies toe.

## Werkwijze

1. **Product Agent** — laat de agent de workspace inspecteren en `LAB_SPEC.md` maken. Controleer dat de criteria concreet en testbaar zijn. Vraag zo nodig om aanscherping voordat je verdergaat.
2. **Builder Agent** — laat de agent de goedgekeurde specificatie implementeren, relevante controles uitvoeren en `LAB_PROGRESS.md` bijwerken.
3. **Reviewer Agent** — laat de agent de wijzigingen onafhankelijk toetsen aan de specificatie en `LAB_REVIEW.md` invullen.
4. **Herhaal gericht**, maximaal twee verbeterlussen:
   - Bij `CHANGES REQUESTED`: geef de Builder Agent de concrete reviewbevindingen en vraag alleen die problemen op te lossen. Laat daarna de Reviewer Agent opnieuw beoordelen.
   - Als de review een onduidelijk of tegenstrijdig productcriterium blootlegt: laat Product de specificatie aanpassen, laat Builder daarop aansluiten en laat Reviewer opnieuw controleren.
   - Behoud bestaande wijzigingen; overschrijf of verwijder geen werk dat niet bij dit lab hoort.
5. **Stop** zodra `LAB_REVIEW.md` `Status: APPROVED` meldt, alle criteria zijn gecontroleerd en de relevante validatie slaagt. Zijn na twee verbeterlussen nog problemen aanwezig, of maakt een andere blokkade dit onmogelijk, stop dan met de blokkade en de niet-uitgevoerde controles duidelijk vermeld.

## Eindantwoord

Vat kort samen wat de app doet, welke validatie is uitgevoerd en wat de uiteindelijke reviewstatus is. Noem resterende beperkingen expliciet. Claim geen tests of controles die niet daadwerkelijk zijn uitgevoerd.
