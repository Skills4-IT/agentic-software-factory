import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { parseJson, runFactory, validateApp, validatePlan, validateReview } from "../factory.mjs";

test("ongeldige agentresultaten en onbekende specialisten stoppen de factory", () => {
  assert.throws(() => parseJson("geen json", "Planner"), /geldige JSON/);
  assert.throws(() => validatePlan({ summary: "plan", specialists: ["deploy"] }), /ongeldig plan/);
  assert.throws(() => validateApp({ "../gevaarlijk": "x" }), /precies/);
  assert.throws(() => validateReview({ status: "APPROVED", evidence: "geen", findings: ["fout"] }), /ongeldige/);
  assert.throws(() => validateReview({ status: "CHANGES_REQUESTED", evidence: "geen", findings: [] }), /ongeldige/);
});

test("factory kiest specialisten en herstelt na falende tests vóór goedkeuring", async () => {
  const dir = await mkdtemp(join(tmpdir(), "factory-lab-"));
  const original = process.cwd();
  process.chdir(dir);
  try {
    const roles = [];
    let builds = 0;
    const askAgent = async (_client, role, _instruction, input) => {
      roles.push(role);
      if (role === "Planner") return { summary: "Bouw de app", specialists: ["validation"] };
      if (role === "validation") return { advice: "Controleer bedragen" };
      if (role === "Builder") {
        builds++;
        if (builds === 2) assert.equal(input.feedback.tests.passed, false);
        return { "index.html": "<html></html>", "styles.css": "body {}", "app.js": `// versie ${builds}` };
      }
      return { status: "APPROVED", evidence: "Code bekeken; browser niet getest", findings: [] };
    };
    let runs = 0;
    const result = await runFactory({
      client: {}, issue: "voorbeeld", askAgent,
      testApp: () => ({ passed: ++runs === 2, output: "testresultaat" })
    });
    assert.equal(result.status, "READY_FOR_HUMAN_REVIEW");
    assert.deepEqual(roles, ["Planner", "validation", "Builder", "Reviewer", "Builder", "Reviewer"]);
    assert.equal(await readFile("app/app.js", "utf8"), "// versie 2");
    assert.equal(JSON.parse(await readFile("factory-result.json", "utf8")).tests.passed, true);
  } finally {
    process.chdir(original);
    await rm(dir, { recursive: true, force: true });
  }
});

test("na twee verbeterlussen stopt de factory zonder resultaat", async () => {
  const dir = await mkdtemp(join(tmpdir(), "factory-lab-"));
  const original = process.cwd();
  process.chdir(dir);
  try {
    await writeFile("factory-result.json", '{"status":"READY_FOR_HUMAN_REVIEW"}');
    let builds = 0;
    const askAgent = async (_client, role) => {
      if (role === "Planner") return { summary: "Plan", specialists: [] };
      if (role === "Builder") {
        builds++;
        return { "index.html": "x", "styles.css": "x", "app.js": "x" };
      }
      return { status: "CHANGES_REQUESTED", evidence: "Inspectie", findings: ["Gebrek"] };
    };
    await assert.rejects(runFactory({
      client: {}, issue: "voorbeeld", askAgent,
      testApp: () => ({ passed: false, output: "fout" })
    }), /twee verbeterlussen/);
    assert.equal(builds, 3);
    await assert.rejects(readFile("factory-result.json"), { code: "ENOENT" });
  } finally {
    process.chdir(original);
    await rm(dir, { recursive: true, force: true });
  }
});
