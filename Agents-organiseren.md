# Agents organiseren: achtergrond en ideeën

Een agentic software factory organiseert herhaalbare ontwikkeltaken met AI-agents, workflows en controlepunten. Welke stappen worden geautomatiseerd verschilt per inrichting; mensen blijven verantwoordelijk voor kaders, controle en beslissingen.

## Mogelijke uitbreiding: een bredere keten

Een uitgebreidere factory kan een idee of issue door een keten van gespecialiseerde rollen laten gaan. De volgende rollen zijn voorbeelden, **niet** een beschrijving van wat de huidige labs allemaal automatisch uitvoeren:

- **Specificatie-agent:** zet een wens om in requirements, user stories en acceptatiecriteria.
- **Architect- of planner-agent:** deelt het werk op in taken en kiest de aanpak.
- **Coding-agents:** schrijven de code, vaak met meerdere agents tegelijk op aparte branches of in aparte worktrees.
- **Test-agent:** schrijft en draait tests en stuurt het werk terug bij fouten.
- **Review- of security-agent:** controleert de kwaliteit, kwetsbaarheden en de standaarden.
- **Deploy- of ops-agent:** maakt een pull request, laat de CI/CD-pipeline draaien en monitort.

De [starterkit](agentic-factory-starter-kit/README.md) werkt zo'n keten uit als basis voor je eigen repository. Een orchestrator coördineert vaste rollen:

- researcher en story-writer voor de specificatie;
- project-manager en architect voor het plan;
- frontend en backend voor de code;
- tester en reviewer voor de controle.

Een deploy-agent zit er bewust niet in. Een mens merget, en uitrol loopt alleen via de bestaande release-pipeline na goedkeuring.

## Wat een factory kan kenmerken

- **Herhaalbaar proces:** vaste stappen, templates, skills en instructiebestanden zoals AGENTS.md, zodat elke run hetzelfde verloopt.
- **Orkestratie:** een coördinerende agent of workflow kan werk verdelen en de voortgang helpen beheren.
- **Tooling via MCP en API's:** agents kunnen, met passende toestemming, in een omgeving werken met bijvoorbeeld GitHub of issue trackers. MCP is niet verplicht.
- **Kwaliteitspoorten:** automatische checks plus menselijke goedkeuring op cruciale punten, zoals een merge of release.
- **Schaal:** een uitgebreidere inrichting kan parallelle taken ondersteunen; dit is geen eigenschap die de labs beloven.

## De rol van de mens

De mens kan zowel schrijven als regisseren. Je stelt de specificaties op, bepaalt de guardrails, reviewt de uitkomsten en beslist over de merge en de release.

## Voorbeelden van bouwstenen

GitHub Copilot coding agent (een issue toewijzen levert een pull request op), Claude Code met subagents, Azure AI Foundry Agent Service en Devin. Vaak worden ze aan elkaar geknoopt met GitHub Actions of een orkestratieframework.

## Valkuilen

- Agents bouwen vol vertrouwen het verkeerde als de specificatie vaag is.
- Zonder goede tests en reviews schaal je fouten in plaats van productiviteit.
- Kosten, beveiliging (welke rechten heeft een agent?) en traceerbaarheid vragen expliciete governance.

Kort gezegd: CI/CD automatiseert onder meer controles en eventueel uitrol; een agentic software factory kan daarnaast ontwikkelwerk en de organisatie daarvan gedeeltelijk automatiseren. In lab 2 stopt de route bij een PR: review en een eventuele merge blijven menselijke beslissingen; deployment valt buiten het lab.