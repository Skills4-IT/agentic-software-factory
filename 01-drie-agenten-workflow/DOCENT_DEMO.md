# Docentengids: demonstratie van de three-agent workflow

Deze demo laat zien hoe drie gespecialiseerde agents via concrete werkproducten samenwerken aan de vanilla **Mijn Declaratie**-app: Product specificeert een statusfilter, Builder implementeert dit in de bestaande code en Reviewer controleert onafhankelijk. De eerste bouwronde laat bewust één criterium open, zodat de review- en verbeterlus live zichtbaar wordt.

**Duur:** ongeveer 15–20 minuten  
**Demo-app:** de vanilla Mijn Declaratie-app  
**Verwachte uitkomst:** een werkend statusfilter en een zichtbare overdracht van specificatie naar implementatie, review en correctie.

## Voorbereiding

1. Maak in Verkenner een kopie van de map `01-drie-agenten-workflow`, bijvoorbeeld `drie-agenten-demo`. Werk in de kopie zodat de cursusbestanden onaangeroerd blijven.
2. Open de kopie als workspace in VS Code. De workspace-root moet de map zijn met `.github/agents/` en `.github/skills/`.
3. Open Copilot Chat en controleer dat **Product Agent**, **Builder Agent** en **Reviewer Agent** beschikbaar zijn.
4. Vertel de deelnemers dat de eerste versie bewust één eis zal missen. Dat is een gecontroleerde demonstratie van review, geen onverwachte fout.
5. Voer `npm test` uit en start de app eenmaal met `npm start`.

Als een agent niet in Copilot Chat verschijnt, controleer dan eerst of de juiste kopie als workspace-root is geopend en of de agentbestanden nog in `.github/agents/` staan.

## Demo in vijf stappen

### 1. Product maakt de specificatie — 3 minuten

Selecteer **Product Agent** in Copilot Chat en plak:

```text
Lees README.md en LOOP_PROMPT.md en inspecteer de bestaande Mijn Declaratie-app. Maak LAB_SPEC.md voor het statusfilter uit de labopdracht. Pas de skill defining-acceptance-criteria toe. Neem het doel, de scope, non-goals, genummerde en controleerbare acceptatiecriteria, toegankelijkheids- en responsive-eisen en bestaande validatiecommando's op. Implementeer niets. Meld daarna welke criteria Builder moet opleveren.
```

**Pauzeer en bespreek** `LAB_SPEC.md`. Vraag deelnemers of zij elk criterium met een concrete actie of controle kunnen verifiëren. Controleer in elk geval Alle/Concept/Ingediend, directe filtering, de lege status en herfilteren na indienen of verwijderen.

Als een belangrijk criterium ontbreekt, geef Product eerst deze correctie:

```text
Werk LAB_SPEC.md bij: voeg een expliciet, controleerbaar acceptatiecriterium toe voor [beschrijf het ontbrekende gedrag]. Verander de overige scope niet. Implementeer niets.
```

Ga pas door wanneer Product en docent akkoord zijn met de specificatie. Dit is het menselijke controlepunt vóór het bouwen.

### 2. Builder bouwt de eerste versie — 4–6 minuten

Selecteer **Builder Agent** en plak deze prompt. De ontbrekende opslag is opzettelijk, zodat de Reviewer straks iets concreets kan vinden.

```text
Implementeer de goedgekeurde LAB_SPEC.md in de bestaande Mijn Declaratie-app en pas de skill accessible-mini-app toe. Voor deze demonstratie: laat uitsluitend de duidelijke lege status voor een filter zonder resultaten bewust onopgelost. Implementeer de overige criteria. Houd de bestaande vanilla lagen en functies intact. Noteer in LAB_PROGRESS.md duidelijk dat de lege status nog ontbreekt. Voeg waar passend gerichte tests toe, voer npm test uit en vermeld exact wat je hebt uitgevoerd. Bewerk LAB_REVIEW.md niet.
```

Bekijk samen `LAB_PROGRESS.md`: de status moet eerlijk aangeven dat de lege status nog ontbreekt. Start de app en maak of selecteer een mix van concepten en ingediende declaraties. Test Alle, Concept en Ingediend. Kies daarna een status zonder resultaten en observeer dat er nog geen bruikbare lege status verschijnt.

### 3. Reviewer controleert onafhankelijk — 3–4 minuten

Selecteer **Reviewer Agent** en plak:

```text
Review de implementatie tegen LAB_SPEC.md. Pas de skill evidence-based-review toe. Inspecteer de code en tests en voer relevante bestaande controles uit als dat praktisch is. Mijn daadwerkelijk uitgevoerde handmatige controles en resultaten: [vul uitsluitend je eigen waarnemingen in; vermeld ook wat niet is getest]. Schrijf je bevindingen, status, uitgevoerde checks en niet-geverifieerde criteria in LAB_REVIEW.md. Bewerk de applicatiecode en LAB_SPEC.md niet.
```

**Verwacht resultaat:** `LAB_REVIEW.md` meldt `Status: CHANGES REQUESTED` en beschrijft de ontbrekende lege status. Wijs erop dat Reviewer de code controleert en rapporteert, maar de fix niet zelf uitvoert.

### 4. Builder verhelpt de bevinding — 3–5 minuten

Selecteer opnieuw **Builder Agent** en plak:

```text
Los uitsluitend de bevindingen in LAB_REVIEW.md op, met nadruk op de lege status voor een filter zonder resultaten. Behoud de goedgekeurde scope. Werk LAB_PROGRESS.md bij, voeg of pas een gerichte test aan als de projectopzet dat toelaat en voer npm test uit. Meld de exacte resultaten. Bewerk LAB_REVIEW.md niet.
```

Laat Builder de fix en de validatieresultaten samenvatten. Start de app opnieuw als dat nodig is en controleer handmatig dat een filter zonder resultaten een duidelijke lege status toont.

### 5. Reviewer verifieert de fix — 2–3 minuten

Selecteer **Reviewer Agent** en plak:

```text
Review opnieuw tegen alle criteria in LAB_SPEC.md, inclusief de eerdere bevinding in LAB_REVIEW.md. Pas evidence-based-review toe. Inspecteer de fix en testresultaten. Mijn daadwerkelijk uitgevoerde handmatige controles en resultaten: [vul uitsluitend je eigen waarnemingen in; vermeld ook wat niet is getest]. Werk LAB_REVIEW.md bij met de actuele status, bewijs en checks. Bewerk de implementatie niet.
```

**Verwacht resultaat:** `Status: APPROVED` als alle criteria voldoende zijn onderbouwd en de relevante checks slagen. Als er nog een tekortkoming is, bespreek die en herhaal alleen de benodigde Builder- en Reviewer-stap.

## Wat deelnemers moeten zien

| Fase | Agent | Werkproduct | Docent benadrukt |
| --- | --- | --- | --- |
| Specificeren | Product | `LAB_SPEC.md` | Criteria maken de opdracht toetsbaar; docent keurt scope goed. |
| Bouwen | Builder | Statusfilter en `LAB_PROGRESS.md` | Builder werkt in bestaande lagen en rapporteert eerlijk wat af is. |
| Reviewen | Reviewer | `LAB_REVIEW.md` | Reviewer toetst onafhankelijk en repareert niet zelf. |
| Verbeteren | Builder, daarna Reviewer | Bijgewerkte app en review | Een bevinding leidt tot een gerichte nieuwe cyclus. |

De agent is de **rol** (wie verantwoordelijk is); de skill is de **herbruikbare werkwijze** (hoe die rol een taak uitvoert). De overdrachten zijn hier handmatig: dit is een vaste multi-agent workflow, geen geautomatiseerde agent factory.

## Nabespreking

- Welk artefact maakte de overdracht tussen twee agents duidelijker?
- Waarom liet de docent de lege status bewust ontbreken in de eerste versie?
- Wat zou er misgaan als Reviewer ook zelf de implementatie wijzigde?
- Welke beslissingen bleven bij de docent of gebruiker?
- Welk onderdeel zou je moeten automatiseren om hier een agent factory van te maken?
