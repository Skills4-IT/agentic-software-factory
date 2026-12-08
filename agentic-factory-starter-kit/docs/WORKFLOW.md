# Workflow
1. Intake: retrieve issue from approved provider or paste its text. Record ID and immutable criteria.
2. Researcher and story-writer: research and traceability. Stop on ambiguity.
3. Project-manager and architect: plan, paths, risks, test strategy. Human approves plan.
4. Create feature branch using approved Git operation. Delegate frontend/backend only as needed; avoid concurrent edits to shared files.
5. Tester runs actual tests; reviewer independently checks diff. Return failures to responsible agent, at most two repair cycles.
6. Run `python3 scripts/validate_changes.py origin/main` (replace base as appropriate), project build and tests. Stop on failure.
7. Create PR using approved tool, include issue link (AB#ID for configured Azure Boards integration), criteria evidence, risks and rollback. Wait for required CI and human approval.
8. Human merges under repository rules. Existing release pipeline deploys only after environment approval; monitor and roll back using existing procedure.

## State
Use factory/templates/run.md outside tracked protected paths or an approved external store. Record approvals, evidence, retries, timestamps and actual links. Resume only after checking branch and commit identity. No automatic scheduler or SDK runtime is included.
