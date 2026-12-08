# Skills4-IT Agentic Software Factory

Leer hoe je AI-agents organiseert bij softwareontwikkeling: van handmatige overdrachten tot een begrensde autonome factory met een eigen orchestrator.

## Voor wie?

Deze zelfstudie is bedoeld voor ontwikkelaars en andere cursisten die bekend zijn met bestanden, een terminal, GitHub en de basis van softwareontwikkeling. Ervaring met agentworkflows is niet nodig. Je hebt toegang tot GitHub Copilot nodig; lab 2 en 3 hebben aanvullende GitHub-rechten en beheerinstellingen. Zie de voorbereiding in elk lab.

## Leerroute

| Volgorde | Lab | Opdracht | Tijd |
| --- | --- | --- | --- |
| 1 | [Drie agents: handmatige workflow](01-drie-agenten-workflow/README.md) | Bouw een takenlijst met een Product-, Builder- en Reviewer-agent. Jij organiseert de overdrachten. | 45–75 minuten |
| 2 | [Agent factory: van issue naar PR](02-agent-factory-issue-naar-pr/README.md) | Laat een vooraf ingerichte workflow een wijziging aan een bestaande takenlijst routeren naar Copilot. Beoordeel de PR zelf. | 45–75 minuten, exclusief inrichting |
| 3 | [Autonome agent factory met Copilot SDK](03-autonome-agent-factory/README.md) | Laat een eigen orchestrator specialisten kiezen en een fictieve declaratie-app bouwen, testen en reviewen. | 90–120 minuten, exclusief inrichting |

Begin met lab 1 en ga daarna naar lab 2. In lab 1 maak je een **eigen app** in een oefenkopie. Lab 2 gebruikt een **afzonderlijke, meegeleverde voorbeeldapp**: je hoeft de app van lab 1 niet over te zetten. De overeenkomstige takenlijst maakt het verschil in organisatie zichtbaar.

Lab 3 is een gevorderde, zelfstandige vervolgstap: je onderzoekt een SDK-orchestrator die vanuit een issue een nieuwe declaratie-oefenapp laat maken. Ook hiervoor hoef je geen app uit een eerder lab over te zetten.

Na de labs kun je rollen en skills onderscheiden, overdrachten en bewijs beoordelen, uitleggen wat routing automatiseert en bepalen waar menselijke controle nodig blijft.

### Aanvullend: GH-600 Agent Lab

[04-gh-600-agent-lab](04-gh-600-agent-lab/README.md) bevat de uitwerkingen bij het online [GH-600 Agent Lab](https://www.skills4-it.nl/online-leeromgeving/gh-600-lab/) van de training GH-600 Developing in Agentic AI Systems. Er staat per opdracht een antwoordmodel in, met een referentierepo waarin de user stories echt zijn uitgevoerd en getest. Het is bedoeld voor docenten en voor zelfcontrole achteraf. Het is geen vierde stap in deze leerroute.

## Van handmatige workflow naar factory

| | Lab 1: vaste workflow | Lab 2: begrensde factory | Lab 3: SDK-orchestrator |
| --- | --- | --- | --- |
| Start | Mens geeft de opdracht. | Mens maakt een issue en kiest een routelabel. | Mens maakt een issue en start de workflow. |
| Rolkeuze en overdracht | Mens selecteert Product, Builder en Reviewer en draagt bestanden over. | Het label start een intakeworkflow; die kan Copilot met een vooraf bepaald profiel toewijzen. | Een planner kiest uit bestaande specialisten; de orchestrator draagt resultaten over. |
| Review | Reviewer controleert de app; mens beoordeelt het bewijs. | Tests draaien op de PR; de mens reviewt. Een extra AI-reviewer is optioneel. | Factory voert tests en AI-review uit en probeert maximaal twee verbeterlussen; de mens reviewt de PR. |
| Menselijke beslissing | Mens keurt de specificatie en het eindresultaat zelf goed. | Mens beoordeelt de PR en beslist over een eventuele merge. | Mens beoordeelt de PR en beslist over een eventuele merge. |
| Eindresultaat | App, specificatie en reviewrapport, of een gedocumenteerde blokkade. | Een te beoordelen PR, of een gedocumenteerde blokkade. | Een te beoordelen PR, of een gedocumenteerde blokkade. |

De factory in lab 2 maakt niet zelfstandig nieuwe agentprofielen aan en start geen automatische reviewer. Lab 3 bevat wel een automatische AI-review en verbeterlus, maar kiest uitsluitend uit vooraf gedefinieerde rollen. Geen van beide labs voert automatisch een merge of deployment uit. Controleer altijd de daadwerkelijke uitkomst: een groene workflow-run is op zichzelf geen bewijs dat een PR bestaat.

## Begrippen

- **Agent:** een rol met instructies en verantwoordelijkheden, bijvoorbeeld Builder.
- **Skill:** een herbruikbare werkwijze die een agent bij een taak kan toepassen.
- **Workflow:** de volgorde en overdracht van stappen; die kunnen handmatig of automatisch zijn.
- **Orchestratie:** het organiseren van taken, rollen, overdrachten en voortgang.
- **Safe output:** een expliciet toegestane schrijfactie van een GitHub Agentic Workflow.
- **CI:** automatische controles, zoals tests bij een wijziging.
- **Pull request (PR):** een voorstel om wijzigingen te beoordelen en samen te voegen.
- **MCP:** een manier om een agent toegang te geven tot externe context en tools; in lab 2 optioneel.

Meer achtergrond en ideeën voor uitbreiding staan in [Agents organiseren](Agents-organiseren.md). De docent vindt demonstratiescripts in de afzonderlijke labs.

## Welke repository gebruik je?

Deze cursusrepository bevat de drie labs. GitHub voert workflows niet uit vanuit een submap: voor lab 2 en 3 moet de inhoud van de betreffende labmap op repositoryniveau staan in een **apart ingerichte oefenrepository**. Gebruik hiervoor de door je docent aangewezen omgeving.

Er bestaat ook een afzonderlijke [factory-repository op GitHub](https://github.com/Skills4-IT/agent-factory-lab). Deze en de cursusrepository synchroniseren niet automatisch; een kopie neemt secrets, rechten en branch protection niet vanzelf over. De lokale factorymap kan zelf een Git-repository zijn; voorkom dat je die onbedoeld als submodule toevoegt aan de cursusrepository.

De factoryroutes vereisen passende Copilot-toegang en organisatiebeleid; lab 2 heeft ook specifieke secrets nodig. Een geslaagde end-to-end agenttoewijzing in lab 2 en SDK-run in lab 3 zijn nog niet bevestigd; volg de controlepunten en meld blokkades expliciet.
