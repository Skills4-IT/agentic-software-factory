# Skills4-IT Agentic Software Factory
## From Issue to Production — v1.0 starter kit
Language-independent repository overlay for GitHub Copilot. Documentation and agent prompts are in English for portability.

## Quick start
1. Inspect files and merge into a sandbox repository; never overwrite existing configuration blindly.
2. Edit factory/project.json with real paths, build/test commands and release procedure; set configured=true. Review policy and commit this baseline through a human-approved PR or initial setup.
3. Configure MCP, tool allowlists, trusted CI, branch rules and release approvals as described in docs/INTEGRATIONS.md. Add existing build/test jobs as required checks.
4. Select orchestrator in Copilot. Prompt: Process issue <ID> following docs/WORKFLOW.md. Stop for plan approval and after opening a validated PR.
5. If delegation is unavailable, use manual agent handoffs. Record actual evidence using factory/templates/run.md.

## Included
Nine role profiles (including orchestrator), eight skills, shared instructions, project/policy templates, a path validator, example CI workflow, issue/PR/run templates and a tiny example.

## Limits
No SDK orchestrator, active MCP credentials, live hooks, application, or deployment pipeline is included. Agent instructions are not enforcement. The path validator is a coarse allowlist, not a security sandbox; it cannot detect all unsafe changes within allowed paths, ignored files or external actions. Protect the workflow itself with organization-controlled required checks and restrict credentials. Validate runtime-specific agent tool aliases before use. Release is human-controlled. Do not enable autonomous production deployment.

References: https://docs.github.com/en/copilot/reference/customization-cheat-sheet ; https://docs.github.com/en/copilot/reference/custom-agents-configuration ; https://docs.github.com/en/copilot/how-tos/copilot-sdk/features/custom-agents
