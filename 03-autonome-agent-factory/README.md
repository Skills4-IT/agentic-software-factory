# Lab 3 — Autonome agent factory met Copilot SDK

Je onderzoekt een eigen orchestrator die vanuit een GitHub-issue een **fictieve declaratie-app** laat plannen, bouwen en beoordelen. De factory kiest uit bestaande specialisten, voert tests uit en kan maximaal twee keer herstellen. Pas als de tests én de AI-review slagen, opent de GitHub-workflow een PR. Een mens beslist over de merge.

**Tijdsduur:** ongeveer 90–120 minuten, exclusief GitHub-inrichting.

**Niveau:** gevorderd. Volg bij voorkeur eerst lab 1 en 2. Je hebt basiskennis nodig van JavaScript, Node.js, Git, GitHub Issues, Actions en pull requests.

> **Status:** de besturingslogica is met gesimuleerde agentantwoorden getest. Een echte SDK-run, GitHub-workflow en PR zijn nog niet end-to-end geverifieerd. De uitkomst hangt af van Copilot-toegang, organisatiebeleid en repository-instellingen.

## Leerdoelen

Na dit lab kun je:

- uitleggen hoe een programma de Copilot SDK gebruikt om afzonderlijke rollen aan te sturen;
- laten zien hoe een planner specialisten uit een vaste catalogus kiest;
- een test- en reviewlus met een begrensd aantal herstelpogingen volgen;
- onderscheid maken tussen testresultaten, AI-review en menselijke goedkeuring;
- benoemen welke risico's blijven bestaan bij automatisch gegenereerde code.

## Theorie: meer autonomie, niet onbeperkt

| | Lab 1 | Lab 2 | Lab 3 |
| --- | --- | --- | --- |
| Organisatie | Mens kiest elke rol en draagt bestanden over. | Mens kiest een label; een workflow kan een vast profiel toewijzen. | Mens kiest een issue; eigen code stuurt SDK-sessies, selecteert specialisten en bewaakt de lus. |
| Feedback | Mens start de verbeterlus. | Mens beoordeelt de PR en kan aanpassingen vragen. | Factory geeft test- en reviewbevindingen automatisch terug aan Builder. |
| Eindbesluit | Mens controleert de app. | Mens beslist over een eventuele merge. | Mens beoordeelt de PR en beslist over een eventuele merge. |

```mermaid
flowchart TD
    I[Mens kiest oefenissue] --> P[Planner: aanpak en specialistkeuze]
    P --> S[Optionele specialisten: validatie en toegankelijkheid]
    S --> B[Builder: drie appbestanden]
    B --> T[Vaste tests in Docker]
    T --> R[Reviewer: code en testuitvoer]
    R -->|Test of review faalt: maximaal 2 herstelrondes| B
    R -->|Tests geslaagd en AI-review akkoord| PR[Workflow opent PR]
    R -->|Na twee herstelrondes nog niet akkoord| X[Stop: geen PR]
    PR --> H[Mens: browsercontrole en mergebesluit]
```

De rollen zijn afzonderlijke SDK-sessies, geen automatisch aangemaakte agentprofielen. De planner kiest alleen uit `validation` en `accessibility`; hij kan ook geen specialist kiezen. De orchestrator controleert de vorm van de antwoorden en schrijft alleen drie vooraf bepaalde appbestanden. Dit beperkt de oefening, maar bewijst niet dat de inhoud correct of veilig is.

De reviewer inspecteert tekst en testuitvoer; hij bedient geen browser. Ook de vaste tests controleren slechts een deel van het gedrag. Een `APPROVED`-oordeel betekent daarom **niet** dat het product veilig of klaar voor productie is.

## Opdracht: mijn declaraties

Het [voorbeeldissue](issue-voorbeeld.md) vraagt om een kleine HTML-, CSS- en JavaScript-app. De gebruiker voert een omschrijving en een positief bedrag in en ziet de ingediende declaraties en het totaal. De lijst blijft na herladen in de browser staan.

**Indienen is uitsluitend een simulatie:** er worden geen declaraties, persoonsgegevens of bonnetjes naar een organisatie verzonden. Gebruik alleen verzonnen voorbeelden zoals `Treinkaartje`, €12,50. Geen backend, accounts of externe diensten.

## Voorbereiding

### Cursist

1. Zorg voor een **aparte, bij voorkeur private oefenrepository van een GitHub-organisatie** met Actions en toegang tot Copilot. Gebruik geen bestaande productierepository. Organisatiebeleid en gebruikskosten kunnen van toepassing zijn.
2. Kopieer de **inhoud** van deze labmap, inclusief de verborgen `.github`-map en `package-lock.json`, naar de root van die repository. Kopieer geen `node_modules` of andere `.git`-map. GitHub voert workflows in een submap van de cursusrepository niet uit.
3. Zet deze bestanden op de default branch volgens de afspraken van de repositorybeheerder. Controleer op GitHub dat `.github/workflows/factory.yml` daar aanwezig is.
4. Maak in de oefenrepository een issue met de tekst uit [issue-voorbeeld.md](issue-voorbeeld.md). Lees de acceptatiecriteria en noteer het issuenummer. Plaats er geen tokens of echte gegevens in.

**Controlepunt:** je hebt een eigen aangewezen oefenrepository en een duidelijk issue. Je hoeft de app van de vorige labs niet over te zetten.

### Repositorybeheerder

- Sta GitHub Actions en de gebruikte GitHub-actions toe. De workflow gebruikt een GitHub-hosted Ubuntu-runner met Docker.
- Zorg dat organisatiebeleid **Allow use of Copilot CLI billed to the organization** toestaat. De workflow gebruikt het kortlevende `GITHUB_TOKEN` met `copilot-requests: write`; er is voor deze route geen apart Copilot-secret nodig. Raadpleeg de [SDK-documentatie over GitHub Actions](https://github.com/github/copilot-sdk/blob/main/docs/auth/server-to-server-tokens.md).
- Sta toe dat GitHub Actions pull requests maakt via **Settings → Actions → General → Workflow permissions**, als het organisatiebeleid dit toestaat. De workflow vraagt `contents: write`, `issues: read`, `pull-requests: write` en `copilot-requests: write`.
- Bescherm de default branch: vereis een PR en menselijke goedkeuring, beperk directe pushes en automatische merges. Instellingen worden niet uit de cursusrepository overgenomen. Zonder toestemming of rechten: stop en vraag de beheerder; verbreed rechten niet zelfstandig.

### Veiligheidsgrenzen

Dit is een **oefenfactory**, geen productiesysteem. Issue-inhoud en modeloutput zijn onbetrouwbaar. De SDK-sessies krijgen geen tools; de orchestrator valideert outputvorm en bestandsnamen. Toch kunnen instructies in een issue het model beïnvloeden en kan gegenereerde code schadelijk zijn.

De app-tests draaien daarom in een tijdelijke Docker-container zonder netwerk, met read-only mounts en beperkte resources. Dit is risicobeperking, geen volledige veiligheids- of prompt-injectiongarantie. Gebruik een geïsoleerde GitHub-hosted runner, geen gevoelige repository of zelfgehoste runner met toegang tot interne systemen. Open gegenereerde code pas na beoordeling in een veilige omgeving. Merge en deployment zijn nooit automatisch.

## Stap 1 — Onderzoek de orchestrator

Open [factory.mjs](factory.mjs) en zoek:

1. `validatePlan`: uit welke specialisten mag de planner kiezen?
2. `ask`: welke instructies en input ontvangt een SDK-sessie? Welke tools zijn beschikbaar?
3. `runFactory`: wanneer gaat de builder opnieuw aan de slag en wanneer stopt de lus?
4. `runAppTests`: welke beperkingen krijgt de testcontainer?
5. [tests/declaraties.test.mjs](tests/declaraties.test.mjs): welk gedrag wordt wél en niet getest?

**Controlepunt:** je kunt uitleggen dat het programma de stappen en stopregels bepaalt; de AI kiest alleen binnen vooraf ingestelde grenzen.

## Stap 2 — Controleer de besturing lokaal

Open een terminal in de repositoryroot. Gebruik Node.js ^20.19.0 of >=22.12.0:

```powershell
npm ci
npm test
```

Deze tests gebruiken **gesimuleerde agentantwoorden**, maken geen echte Copilot-aanroep en controleren onder meer de specialistkeuze, een herstelronde en de stop na twee herstelrondes.

**Controlepunt:** de drie orchestrator-tests slagen. Zo niet, noteer de fout en los deze op voordat je een echte run start.

## Stap 3 — Start de factory op GitHub

1. Open op GitHub **Actions → Autonome oefenfactory → Run workflow**.
2. Kies de default branch, vul het nummer van je gecontroleerde oefenissue in en start de run. Dit is het menselijke startbesluit.
3. Open de run en volg **Plan, bouw, test en review**. Zoek het plan, de gekozen specialisten en de bouw- en reviewrondes.
4. Controleer of de stap voor de PR werkelijk slaagt. Zoek de PR op het tabblad **Pull requests**.

**Verwachte uitkomst:** als Copilot en de instellingen beschikbaar zijn en de test en review slagen, verschijnt een PR met de drie appbestanden en `factory-result.json`. Een geslaagde intake, een AI-oordeel of een gedeeltelijk groene run is op zichzelf geen bewijs dat een PR bestaat.

Als Docker, authenticatie of de agentrespons faalt, stopt de run. Als na de oorspronkelijke bouwronde en twee verbeterlussen tests of review nog niet slagen, stopt de factory zonder PR. Lees de fout; voer niet eindeloos runs uit vanwege kosten of limieten.

## Stap 4 — Beoordeel de PR als mens

Lees de diff én `factory-result.json`. Controleer:

- Zijn de acceptatiecriteria uit het issue zichtbaar geïmplementeerd? Zijn de testresultaten van deze run echt geslaagd?
- Is gebruikersinvoer veilig verwerkt en wordt niets verzonden naar een externe dienst?
- Werken een geldige en een ongeldige declaratie, het totaal en bewaren na herladen?
- Zijn invoervelden en foutmeldingen met toetsenbord en op een smal scherm bruikbaar?
- Welke scenario's zijn alleen door AI beoordeeld en niet door jou of een test geverifieerd?

Voor browsercontrole: beoordeel de code eerst en gebruik een geïsoleerde oefenomgeving met uitsluitend fictieve gegevens. Check de PR-branch uit zonder lokaal werk te overschrijven en start bijvoorbeeld, als Python beschikbaar is:

```powershell
python -m http.server 8000 --directory app
```

Open `http://localhost:8000` en stop de server daarna met `Ctrl+C`. Noteer alles wat je niet hebt kunnen controleren. De vaste tests dekken geen browserinteracties, toegankelijkheid of beveiliging volledig. Een aparte PR-CI-check is in deze oefening niet ingericht: bekijk de testuitvoer van de factory-run.

**Eindcontrole:** geef gericht feedback als er iets ontbreekt. Alleen een bevoegde menselijke reviewer mag besluiten of een merge verantwoord is; een open PR met gedocumenteerde beperkingen is ook een geldig eindpunt.

## Optioneel — Vergelijk de planner

Maak een tweede fictief oefenissue dat expliciet nadruk legt op toetsenbordgebruik. Start de workflow opnieuw en vergelijk de specialistenkeuze met de eerste run. De keuze is probabilistisch; controleer de werkelijke output en bespreek eventuele verschillen. Gebruik geen echte declaratiegegevens.

## Problemen oplossen

| Probleem | Controle en vervolgstap |
| --- | --- |
| Workflow staat niet in Actions | Controleer of de bestanden op repositoryniveau en op de default branch staan en of Actions is toegestaan. |
| Issue kan niet worden gelezen | Controleer nummer, repository en `issues: read`; gebruik alleen een issue uit de oefenrepository. |
| Copilot-authenticatie of model faalt | Laat de beheerder organisatiebilling, Copilot-beleid en `copilot-requests: write` controleren. De SDK kan kosten en limieten hebben. |
| Docker kan niet starten of image niet ophalen | Controleer Docker en toegang tot `node:22-alpine`; schakel de isolatie niet uit. |
| Ongeldige JSON of onbekende specialist | De factory stopt bewust. Bekijk de fout en probeer na onderzoek opnieuw; AI-output is niet gegarandeerd. |
| Tests of review blijven falen | Bekijk de bevindingen en runlog. Na twee verbeterlussen volgt geen PR; vraag zo nodig hulp. |
| PR maken faalt | Controleer de workflowrechten, de Actions-instelling voor PR's en branchbeleid. Verbreed rechten niet zonder toestemming. |
| PR bestaat maar een browsercontrole ontbreekt | Noteer het scenario als niet geverifieerd; een test of AI-review vervangt die controle niet. |

## Zelftoets

1. Welke keuzes maakt de planner en welke grenzen legt de code op?
2. Waarom kunnen geslaagde tests en een AI-review toch onvoldoende zijn?
3. Wat gebeurt er na twee mislukte verbeterlussen?
4. Welke risico's beperkt de Docker-container en welke blijven bestaan?
5. Waar begint en eindigt de menselijke verantwoordelijkheid?

## Bronnen

- [Microsoft Copilot SDK: Node.js](https://github.com/github/copilot-sdk/tree/main/nodejs)
- [SDK-authenticatie voor GitHub Actions](https://github.com/github/copilot-sdk/blob/main/docs/auth/server-to-server-tokens.md)
- [GitHub: GITHUB_TOKEN in workflows](https://docs.github.com/actions/writing-workflows/choosing-what-your-workflow-does/controlling-permissions-for-github-token)

De GitHub Copilot SDK wordt volgens de documentatie overgezet naar de naam Microsoft Copilot SDK. Dit lab gebruikt het Node.js-pakket `@microsoft/copilot-sdk`.
