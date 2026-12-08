# Zelfstudielab: three-agent workflow

> **Start hier:** open [MINI_LAB.html](MINI_LAB.html) voor de compacte cursusuitvoering in de Skills4-IT-labstijl. Deze README bewaart de volledige toelichting en referentie.

In dit lab laat je drie gespecialiseerde agents samenwerken aan de vanilla **Mijn Declaratie**-app. Zij voegen een filter op declaratiestatus toe. Jij bent de coördinator: je controleert de specificatie, start elke agent en draagt de resultaten handmatig over. Zo ervaar je hoe een review en een eventuele verbeterlus werken in een bestaande codebase.

**Tijdsduur:** ongeveer 45–75 minuten.

**Eindresultaat:** een werkende statusfilter in de Mijn Declaratie-app, een productspecificatie, een voortgangsrapport en een reviewrapport.

Dit is een zelfstandige oefening in de cursusroute. Je werkt direct in de meegeleverde vanilla Mijn Declaratie-app. De filters en eventuele correcties blijven binnen deze labkopie.

## Leerdoelen

Na dit lab kun je:

- een softwareopdracht opdelen in product-, bouw- en reviewwerk;
- het verschil uitleggen tussen een agentrol en een herbruikbare skill;
- werk tussen agents overdragen via expliciete bestanden;
- acceptatiecriteria gebruiken om een implementatie te beoordelen;
- reviewbevindingen vertalen naar een gerichte verbeterlus;
- uitleggen welke beslissingen bij jou als mens blijven.

## Theorie: een vaste multi-agent workflow

Een **multi-agent workflow** is een manier om werk te verdelen tussen agents met verschillende verantwoordelijkheden. In dit lab staan de rollen en de volgorde vooraf vast:

1. **Product Agent** specificeert het probleem en de acceptatiecriteria.
2. **Builder Agent** implementeert de oplossing aan de hand van die criteria.
3. **Reviewer Agent** controleert onafhankelijk of de oplossing eraan voldoet.

De agents delen hun werk via bestanden in dezelfde workspace. Jij controleert de resultaten en selecteert de volgende agent; de agents draaien dus niet vanzelf als een geautomatiseerde keten.

```mermaid
flowchart LR
    U[Cursist: opdracht] --> P[Product Agent]
    P --> S[LAB_SPEC.md]
    S --> H[Cursist: specificatie goedkeuren]
    H --> B[Builder Agent]
    B --> A[App + LAB_PROGRESS.md]
    A --> R[Reviewer Agent]
    R --> V[LAB_REVIEW.md]
    V -->|Wijzigingen nodig| B
    V -->|Akkoord en controles geslaagd| E[Cursist: eindcontrole]
```

### Agent versus skill

Een **agent** beschrijft de rol en verantwoordelijkheid: *wie doet wat?* Een **skill** is een herbruikbare werkwijze: *hoe pak je een bepaalde taak aan?*

| Agent | Lokale skill | Toepassing |
| --- | --- | --- |
| Product | `defining-acceptance-criteria` | Maakt eisen afgebakend en toetsbaar. |
| Builder | `accessible-mini-app` | Helpt bij toegankelijk bouwen en controleren. |
| Reviewer | `evidence-based-review` | Onderbouwt reviewbevindingen met bewijs. |

De agentprofielen staan in [.github/agents/](.github/agents/) en de skills in [.github/skills/](.github/skills/). Voor dit lab hoef je geen externe skills te installeren.

### Workflow versus agent factory

Dit is een **vaste workflow**, geen volledige agent factory. Jij start de rollen, volgt de voortgang en beslist wanneer de volgende stap begint. Een agent factory kan daarnaast bijvoorbeeld agents automatisch selecteren of aansturen, werk verdelen en de voortgang beheren. Ook daar blijven menselijke controles belangrijk.

## De opdracht

Voeg aan de bestaande vanilla Mijn Declaratie-app een filter op status toe. Een gebruiker moet:

1. kunnen kiezen tussen **Alle**, **Concept** en **Ingediend**;
2. direct alleen declaraties met de gekozen status zien;
3. een duidelijke lege status zien wanneer het filter geen resultaten heeft;
4. na een statuswijziging het actieve filter correct blijven zien.

Laat bestaande functies voor opslaan, indienen, verwijderen, validatie en `localStorage` intact. De filterbediening moet met een toetsenbord te gebruiken zijn en op een smal scherm bruikbaar blijven. Voeg geen framework, backend, accounts of dependencies toe.

## Benodigdheden en voorbereiding

- VS Code met GitHub Copilot Chat, toegang tot agentmodus en beschikbare custom agents.
- Node.js 20 of hoger en een browser. De app heeft geen dependencies: `npm install` is niet nodig.
- Basiskennis van bestanden openen, prompts plakken en een terminal gebruiken.

### Maak een veilige oefenworkspace

1. Maak een **kopie** van de volledige map `01-drie-agenten-workflow`, inclusief de verborgen map `.github`, de map `public/` en de tests. Zo blijven de originele cursusbestanden intact.
2. Open de kopie in VS Code via **File → Open Folder**. De geopende map moet zelf de mappen `.github/agents/` en `.github/skills/` bevatten.
3. Open Copilot Chat en controleer of je **Product Agent**, **Builder Agent** en **Reviewer Agent** kunt selecteren. De mini-app en de overdrachtsbestanden worden in deze kopie gemaakt.
4. Start de basisapp eenmaal met `npm start` en voer `npm test` uit. De app draait op `http://localhost:3000`.
5. Lees vóór iedere goedkeuring welke bestanden of commando's een agent wil gebruiken. Gebruik geen echte declaratiegegevens, secrets of persoonsgegevens. Agentgebruik kan onder je abonnement of gebruikslimieten vallen.

**Controlepunt:** je werkt in de kopie en kunt de drie agentprofielen vinden. Verschijnt een agent niet, kijk dan bij **Problemen oplossen**.

## Stap 1 — Product schrijft de specificatie

Selecteer **Product Agent** in Copilot Chat. Plak:

```text
Lees README.md en LOOP_PROMPT.md en inspecteer de bestaande Mijn
Declaratie-app in deze workspace. Maak LAB_SPEC.md voor het statusfilter
uit de labopdracht. Pas de skill
defining-acceptance-criteria toe. Beschrijf het doel, de scope en
non-goals, genummerde en controleerbare acceptatiecriteria, en de
verwachtingen voor toegankelijkheid en responsive gedrag. Vermeld
bestaande validatiecommando's alleen als je die in package.json vindt.
Implementeer nog niets.
```

Open het gemaakte `LAB_SPEC.md` en beoordeel het zelf:

- Staan Alle, Concept, Ingediend, direct filteren, de lege status en gedrag na indienen/verwijderen erin?
- Kun je elk criterium controleren met een concrete handeling of test?
- Zijn toetsenbordgebruik en een smal scherm meegenomen?
- Is de scope klein en blijven de bestaande declaratiefuncties, backend en accounts buiten de wijziging?

Als iets ontbreekt, vraag Product om de specificatie aan te passen. Bijvoorbeeld:

```text
Werk LAB_SPEC.md bij met een controleerbaar criterium voor [beschrijf
het ontbrekende gedrag]. Verander de overige scope niet en schrijf
nog geen applicatiecode.
```

**Controlepunt:** je hebt `LAB_SPEC.md` gelezen en goedgekeurd voordat Builder begint. Bij onduidelijkheid neem jij een beslissing of vraag je om verduidelijking.

## Stap 2 — Builder implementeert de app

Selecteer **Builder Agent** en plak:

```text
Lees de goedgekeurde LAB_SPEC.md en implementeer het statusfilter in de
bestaande Mijn Declaratie-app. Pas de skill accessible-mini-app toe.
Werk binnen de huidige vanilla HTML, CSS en JavaScript-opzet, houd de
lagen in app.js, ui.js en tests duidelijk en voeg geen dependencies toe.
Voeg waar passend gerichte tests toe en voer npm test uit. Werk
LAB_PROGRESS.md bij met gewijzigde bestanden, afgeronde criteria, de
daadwerkelijk uitgevoerde controles en eventuele blokkades. Bewerk
LAB_REVIEW.md niet.
```

Lees `LAB_PROGRESS.md` en volg de door Builder gegeven startinstructies. Controleer handmatig:

| Scenario | Verwacht resultaat |
| --- | --- |
| Kies Concept met een mix van concepten en ingediende declaraties. | Alleen concepten zijn zichtbaar. |
| Kies Ingediend. | Alleen ingediende declaraties zijn zichtbaar. |
| Kies een filter zonder resultaten. | Er verschijnt een duidelijke lege status. |
| Dien een concept in terwijl Concept actief is. | De lijst en samenvatting verversen zonder het filter te verliezen. |
| Gebruik Alleen het toetsenbord en bekijk een smal scherm. | Het filter is bereikbaar en bruikbaar. |

Noteer ook wat je **niet** hebt kunnen uitvoeren. Als de app niet start, geef Builder de concrete foutmelding en vraag om een gerichte oplossing.

**Controlepunt:** de app draait, je hebt de scenario's geprobeerd en `LAB_PROGRESS.md` vermeldt eerlijk welke checks zijn uitgevoerd en welke niet.

## Stap 3 — Reviewer beoordeelt onafhankelijk

Selecteer **Reviewer Agent**. Plak:

```text
Review de implementatie tegen alle criteria in LAB_SPEC.md. Pas de skill
evidence-based-review toe. Inspecteer de relevante code en tests en
voer bestaande controles uit als dat praktisch is. Werk LAB_REVIEW.md
bij met status, concrete bevindingen, bewijs, uitgevoerde checks en
criteria die je niet kon verifiëren. Wijzig de app en LAB_SPEC.md niet.
```

Deel je eigen handmatige testresultaten alleen als je ze echt hebt uitgevoerd. Vermeld ook de beperkingen, bijvoorbeeld dat je geen toetsenbordtest kon doen.

Open `LAB_REVIEW.md` en controleer:

- `Status: CHANGES REQUESTED` betekent dat er een probleem of onvoldoende bewijs is.
- `Status: APPROVED` is alleen passend als de criteria voldoende zijn gecontroleerd en er geen blokkerende bevindingen zijn.
- Bevindingen beschrijven waar het probleem zit, wat de impact is en wat er moet worden aangepast.

**Controlepunt:** je begrijpt het oordeel en kunt onderscheid maken tussen daadwerkelijk uitgevoerde checks en conclusies op basis van code-inspectie. Een agentoordeel is geen vervanging voor je eigen controle.

## Stap 4 — Verbeter en review opnieuw

Als de Reviewer `CHANGES REQUESTED` meldt, selecteer je opnieuw **Builder Agent**:

```text
Lees LAB_REVIEW.md en los de concrete bevindingen binnen de bestaande
scope op. Werk LAB_PROGRESS.md bij, voeg waar passend gerichte tests
toe en voer relevante controles opnieuw uit. Meld exact wat je hebt
uitgevoerd en welke blokkades overblijven. Bewerk LAB_REVIEW.md niet.
```

Selecteer daarna **Reviewer Agent**:

```text
Review opnieuw tegen LAB_SPEC.md en controleer de eerdere bevindingen
in LAB_REVIEW.md. Werk LAB_REVIEW.md bij met de actuele status, het
bewijs, de uitgevoerde checks en wat nog niet geverifieerd is. Wijzig
de app en de specificatie niet.
```

Als de review een onduidelijk of tegenstrijdig productcriterium blootlegt, laat je eerst Product de specificatie verduidelijken. Keur die wijziging zelf goed voordat Builder en Reviewer verdergaan.

Voer maximaal **twee verbeterlussen** uit. Blijft daarna een probleem bestaan, of ontbreekt een noodzakelijke tool of beslissing, stop dan en noteer de blokkade en de niet-uitgevoerde controles. Zoek zo nodig hulp. Is de eerste review al goed onderbouwd `APPROVED`, dan hoef je geen fout te verzinnen om een verbeterlus af te dwingen.

**Controlepunt:** de review is bijgewerkt na de laatste wijziging, of je hebt duidelijk vastgelegd waarom het lab geblokkeerd is.

## Stap 5 — Eindcontrole

Loop de vier oorspronkelijke filtercriteria nog eens na. Bekijk ook de resultaten van `npm test` en de handmatige controles. Rond het lab succesvol af als:

- de criteria voldoende zijn gecontroleerd zonder bestaande declaratiefuncties te breken;
- de relevante controles die je kunt uitvoeren slagen;
- `LAB_REVIEW.md` `Status: APPROVED` vermeldt;
- jij zelf de uitkomst en eventuele beperkingen hebt beoordeeld.

Voldoet de app hier nog niet aan? Rapporteer dan eerlijk wat ontbreekt in plaats van het lab als geslaagd te beschrijven.

## Optioneel: de loopprompt

De [LOOP_PROMPT.md](LOOP_PROMPT.md) beschrijft dezelfde samenwerking als één coördinatieprompt. Je kunt die na de oefening bestuderen of in een nieuwe kopie proberen. Of Copilot daadwerkelijk afzonderlijke agents kan aanroepen, hangt af van je omgeving: controleer de overdrachten en selecteer de rollen zelf als dat niet automatisch gebeurt. De prompts hierboven blijven de handmatige basisroute.

## Problemen oplossen

| Probleem | Controle en vervolgstap |
| --- | --- |
| Een agent is niet zichtbaar | Open de labkopie zelf als workspace-root, controleer `.github/agents/` en herlaad VS Code. Controleer ook of custom agents in jouw Copilot-omgeving beschikbaar zijn. |
| Een skill lijkt niet te worden toegepast | Controleer of `.github/skills/` in de kopie staat en vraag de geselecteerde agent expliciet het betreffende `SKILL.md` te lezen. |
| `LAB_SPEC.md`, `LAB_PROGRESS.md` of `LAB_REVIEW.md` ontbreekt | Controleer of de juiste agent en prompt zijn gebruikt en of je bestandswijzigingen hebt goedgekeurd. Vraag de agent het ontbrekende bestand te maken. |
| De app start niet | Lees de foutmelding en de startinstructies van Builder. Vraag Builder de oorzaak te onderzoeken; installeer alleen noodzakelijke tools of dependencies. |
| Het filter toont de verkeerde declaraties | Noteer geselecteerde status en zichtbare rijen. Laat Builder de filterstap of UI-koppeling onderzoeken. |
| Een test faalt of kan niet worden uitgevoerd | Noteer het commando en de fout. Laat Builder het onderzoeken en meld een ontbrekende tool of blokkade expliciet. |
| Reviewer keurt goed zonder voldoende bewijs | Vraag Reviewer de ontbrekende criteria opnieuw te beoordelen en geef alleen handmatige resultaten door die je zelf hebt gecontroleerd. |
| Agents blijven elkaar tegenspreken | Stop na twee verbeterlussen, bepaal welke eis onduidelijk is en vraag zo nodig hulp. |

## Zelftoets

1. Welke verantwoordelijkheid heeft elke agent, en wie besliste wanneer een stap klaar was?
2. Wat is het verschil tussen een agentprofiel en een skill?
3. Welk bestand droeg de eisen van Product over aan Builder?
4. Hoe wist Reviewer of een criterium werkelijk was gecontroleerd?
5. Wat zou je moeten automatiseren om van deze handmatige workflow een agent factory te maken?

Voor een begeleide demonstratie is er ook een aparte [docentengids](DOCENT_DEMO.md).
