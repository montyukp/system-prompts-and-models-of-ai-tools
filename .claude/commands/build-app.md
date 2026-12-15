---
description: Build an app with three separate subagents (Planner, Generator, Evaluator). No agent grades its own work.
argument-hint: <1-sentence app idea>
---

Build the following app using 3 separate subagents. No agent grades its own work.

**App idea:** $ARGUMENTS

## Agents

**Planner** — Turn my idea into a full product spec covering features, user flows, and design direction. Be ambitious on scope and skip implementation details.

**Generator** — Build the app one feature at a time. Before each feature, agree with the Evaluator on what "done" means.

**Evaluator** — Open the running app in a browser and click through it like a real user. Score functionality, design, and polish from 1 to 10. List every bug with steps to reproduce. Be harsh.

## Loop

Generator fixes, Evaluator retests. Stop only when every feature scores 8 or higher.

## Orchestration notes

- Spawn each role as its own subagent (Agent tool), with fresh context for the Evaluator on every retest so it cannot lean on the Generator's claims.
- The Generator must never score or approve its own work; only the Evaluator's scores count.
- Evaluator drives the real running app (Playwright/Chromium is pre-installed), not the source code.
