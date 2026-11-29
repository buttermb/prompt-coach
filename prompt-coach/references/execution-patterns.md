# Execution patterns

Use only the pattern that answers a real failure mode. The core skill works without this file.

## Turn an ambition into a decision rule

| Symptom | Put this into the executor prompt | Evidence to ask for |
| --- | --- | --- |
| “This will take a week,” no attempt | Inspect current state; run one reversible probe before sizing; use observed runtime and blockers to pick the next tranche. | First probe result and concrete limit, not an arbitrary timeline. |
| Ends after one superficial fix | Define a complete outcome. After first validation, rank eligible work by user impact and continue until the stated finish or a real limit. | Completed paths, remaining gaps, why each gap remains. |
| All progress stops when one dependency fails | Name what is actually blocked, try one relevant safe alternative, and finish the independent work. | Failed dependency, bounded fallback, what still passed. |
| Tests pass but user path fails | Name the entry point, expected state, and realistic failure/recovery case. Avoid counting mock-only or earlier-head evidence as current end-to-end proof. | Exact artifact/version, commands or timings when relevant, pass/fail and unrun work. |
| A polished report hides weak evidence | Specify which sources establish each consequential claim and what to say when coverage is incomplete. | Source links or exact references, checked totals, assumptions separated from facts. |

**Example: admin UX.** Replace “audit our admin and make it intuitive” with a concrete owner flow: in a test store, find an unlabeled bank line, label it, and confirm the saved result. Check phone and desktop. Include slow refresh or failed readback, and verify the owner always sees a truthful state and a safe next action. Continue to the other priority workflows in scope after the first passes. Preserve existing draft, production, and data boundaries. A screenshot shows layout, not that the save was recorded.

**Example: continuation.** Pass the original finish line and constraints, current artifact and exact version, completed work and evidence, outstanding work ranked by impact, true blockers, and the next executable action. Check refreshed state before using any of it; avoid duplicate writers.

**Example: blocked comparison.** If a vendor will not publish prices, compare what can be verified, flag the gate and do not call a gated offer cheapest. Do not sign up or contact anyone unless requested. Specify the exact price, minimum or term needed to finish the comparison.

**Example: writing.** Replace “write the strongest pitch” with an audience, buying decision, required proof, and a direct next step. Name which claims must be sourced or omitted. Do not add tool checks, an artificial sprint, or a second review prompt by default.
