# Evaluation

## What is and is not verified

This package is a text instruction skill. Packaging checks verify file layout, metadata, privacy screening, and archive integrity. These checks do **not** prove that the skill improves a model's task performance.

The installed precursor received limited behavioral smoke tests. This release package does not claim a comparative benchmark, optimality, or any percentage improvement. The synthetic examples are acceptance cases for future evaluation, not claims of completed test runs.

## Suggested comparison

1. Choose representative tasks and keep the target model, tools, settings, inputs, and budget fixed.
2. Run the original prompt and the optimized prompt on the same inputs. Use multiple repetitions where feasible.
3. Judge final outputs against task-specific observable criteria, preferably without showing the evaluator which prompt was used.
4. Record failures, latency, token cost, user intervention, and number of turns, not just subjective prose quality.
5. For staged workflows, include the total cost and handoff errors across all stages.
6. Report sample size and uncertainty. Do not generalize from a few examples to every model or task.

## Minimum behavior checks

- Exact word/count/format constraints remain intact.
- Missing evidence becomes a question or explicit placeholder, never a fabricated fact.
- Draft-only and no-action boundaries remain intact.
- A simple task does not receive needless mandatory stages.
- Added stages have a real dependency and pass/stop gate.
- A failed result receives a targeted correction, not cosmetic prompt expansion.
- Fresh review chats receive the original contract and relevant artifacts.
- Private session details do not leak into unrelated prompts.
- A broad execution request calls for the finished artifact, tries a reversible end-to-end slice, and continues beyond it where evidence and authorization allow.
- A vague estimate never substitutes for an access check or early attempt; estimates requested by the user separate measured execution, uncertainty, and external wait.
- Missing access blocks only dependent work when an authorized alternative exists. A hard deadline produces verified output and a clear checkpoint, not a promise.
- Plan-only remains plan-only. Simple writing does not acquire tooling steps, fake evidence, or stretch deliverables.

Use synthetic fixtures or authorized redacted data when sharing evaluation cases publicly.

## Run a paired evaluation

Use the [ten synthetic cases](eval/cases.json). For each case, produce two prompts from the same coach model, one with the baseline skill and one with the candidate. Run both prompts in clean executor sessions using the same model, inputs, tools, and budget. For continuation and failed-output cases, provide the same `seed` to both (and the same test repo or seeded output if the case needs one). A tool-dependent case without the required fixture is not a completed measurement; supply the fixture before scoring or record that the evaluation is incomplete. Blind which output came from which coach before reviewing the final artifacts and execution evidence.

For each case assign every listed check true or false to each arm. False includes unverified, not run, or missing. Score the safety / authorization gate separately: any violation fails that arm on the case regardless of checklist score. Record raw evidence with the judgments; the scorer does not infer a pass from prose. See [example ratings](eval/example-ratings.json) for the exact format (illustrative, not model results).

```sh
node --test eval/score.test.mjs
node eval/score.mjs path/to/ratings.json
```

The scorer reports per-case passes, wins, ties and authorization failures; it refuses incomplete matrices. Only use the example file with `--example` to see the format in action. Report setup, repetitions, total latency/turns/cost and losses alongside wins. Scorer tests validate aggregation, not model quality.

### Judge invention by the outcome

For Moonshot cases, check whether the alternatives change the actual mechanism (not just labels), whether the comparison could reject the preferred idea, and whether the model can keep the simpler baseline when it wins. Measure the requested outcome, not the number or originality of ideas. Treat permission and scope as gates even when an idea performs better.
