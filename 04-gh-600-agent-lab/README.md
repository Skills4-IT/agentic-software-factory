# GH-600 Agent Lab: uitwerkingen

Antwoordmodel bij het online [GH-600 Agent Lab](https://www.skills4-it.nl/online-leeromgeving/gh-600-lab/) van de training **GH-600 Developing in Agentic AI Systems**. Per lab en per opdracht staat hier wat je oplevert, hoe het eruit kan zien en hoe je controleert of het klopt.

**Voor wie:** docenten die het lab begeleiden, en cursisten die hun eigen werk achteraf willen controleren. Probeer een opdracht eerst zelf. Een uitwerking lezen leert je minder dan zelf een agent bijsturen.

## Wat staat waar

| Map of bestand | Inhoud |
|---|---|
| [`uitwerkingen/`](uitwerkingen/) | Eén bestand per lab, met per opdracht: gevraagd, uitwerking, controle, veelgemaakte fouten, en de antwoorden op de examencheck |
| [`referentie/gh-600-agent-lab/`](referentie/gh-600-agent-lab/) | De startrepo ná lab 0–7: branch `oplossing` van de lesmaker plus de echte, geteste uitwerking van BUG-101, US-102, INC-2291 en US-103 |
| [`referentie/testuitvoer/`](referentie/testuitvoer/) | Echte testuitvoer per wijziging: rood vóór de code, groen erna. Plus de lijst met commits |
| [`referentie/software-factory/`](referentie/software-factory/) | Bonuslab F: de feature zoals de zeven agents van de kit hem opleveren, met artefacten per stap |
| [`referentie/gh600-starter/`](referentie/gh600-starter/) | Labgids G: de starterkit v1.4 na alle stappen, met ingevulde agents, plan, state, code en tests |

## De labs

| Lab | Onderwerp | Examendomein | Uitwerking |
|---|---|---|---|
| 0 | Je eigen repo klaarzetten | – | [lab-0.md](uitwerkingen/lab-0.md) |
| 1 | Van melding naar agenttaak | 1 · Agentarchitectuur en SDLC (15–20%) | [lab-1.md](uitwerkingen/lab-1.md) |
| 2 | Instructies, agents en tools | 2 · Tool use en omgeving (20–25%) | [lab-2.md](uitwerkingen/lab-2.md) |
| 3 | Plan, state en sessies | 3 · Geheugen, state en uitvoering (10–15%) | [lab-3.md](uitwerkingen/lab-3.md) |
| 4 | Evalueren en bijsturen | 4 · Evaluatie, foutanalyse en tuning (15–20%) | [lab-4.md](uitwerkingen/lab-4.md) |
| 5 | Meerdere agents laten samenwerken | 5 · Multi-agentcoördinatie (15–20%) | [lab-5.md](uitwerkingen/lab-5.md) |
| 6 | Guardrails en bewijs | 6 · Guardrails en verantwoording (10–15%) | [lab-6.md](uitwerkingen/lab-6.md) |
| 7 | Eindopdracht: van issue tot merge | Alle domeinen | [lab-7.md](uitwerkingen/lab-7.md) |
| W | GitHub Agentic Workflows (bonus) | 2 en 6 | [bonus-aw.md](uitwerkingen/bonus-aw.md) |
| F | Software factory (bonus) | 4, 5 en 6 | [bonus-sf.md](uitwerkingen/bonus-sf.md) |
| M | MCP in de praktijk (bonus) | 2 en 6 | [bonus-mcp.md](uitwerkingen/bonus-mcp.md) |
| G | Labgids: Your First Agentic Software Factory | Alle domeinen | [labgids-g.md](uitwerkingen/labgids-g.md) |
| – | Examenvoorbereiding | Alle domeinen | [examen.md](uitwerkingen/examen.md) |

## Zo lees je een uitwerking

- **Uitgevoerd** betekent: echt gedraaid, en de uitvoer staat erbij. Dat geldt voor alles wat lokaal kan, zoals tests, Node-commando's en Git.
- **Verwacht resultaat** betekent: dit hangt af van Copilot, GitHub of een account. Denk aan sessies, pull requests, Actions-runs en MCP. Er staat beschreven wat je moet zien. Agents geven niet elke keer hetzelfde antwoord, dus jouw uitvoer verschilt in de details.
- **Issuenummers.** De referentie gaat uit van de volgorde waarin de workflow *Oefenissues aanmaken* de issues maakt: BUG-101 = #1, US-102 = #2, US-103 = #3, INC-2291 = #4. In je eigen repo kunnen de nummers anders zijn. Plannen heten naar dat nummer, zoals `docs/plannen/2-plan.md`.

## De referentie zelf draaien

Je hebt Node.js 22 nodig, verder niets.

```bash
cd referentie/gh-600-agent-lab
npm run check
```

Verwacht: lint zonder meldingen en 55 tests die slagen. Op Windows crasht de PowerShell-variant van de hooktest heel soms met `Internal CLR error`. Dat ligt aan PowerShell, niet aan de code: draai de check opnieuw.

De referentie is opgebouwd als losse commits bovenop `oplossing`, telkens eerst de falende test en dan de code. Zie [`referentie/testuitvoer/commits.txt`](referentie/testuitvoer/commits.txt). Wil je de stappen in Git terugzien? Maak een repo van de map en vergelijk met de branch `oplossing` van [RemseyMailjard/gh-600-agent-lab](https://github.com/RemseyMailjard/gh-600-agent-lab).

## Uitwerkingen buiten bereik van cursisten houden

Moeten cursisten de antwoorden niet vooraf zien? Zet deze map dan niet in hun repository of in de template. De trainersgids van de starterkit zegt hetzelfde: houd trainersmateriaal buiten de repositories van cursisten.
