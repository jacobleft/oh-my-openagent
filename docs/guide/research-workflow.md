# Research Workflow Guide

This guide explains how to use Oh-My-OpenAgent for **agentic research**, not just implementation. The intended audience is a scholar, researcher, or technical investigator who wants help exploring ideas, grounding them, pruning weak branches, and deciding what deserves proof or experiment.

---

## What This Workflow Is For

Use the research workflow when you are trying to answer questions like:

- Is this idea worth pursuing?
- What are the strongest candidate explanations or designs?
- Which parts are provable, and which parts are empirical?
- What should be killed early instead of explored further?

This is different from a normal coding task. The goal is not immediate implementation. The goal is to produce a **disciplined research state** that can later guide implementation.

---

## Main Roles

The research workflow uses a small set of distinct roles:

| Role | Agent | What it should do |
| --- | --- | --- |
| Planner | `sisyphus` / `prometheus` | Frame the question, decompose the problem, define exit criteria |
| Dreamer | `explore` | Generate candidate branches, unusual directions, and speculative hypotheses |
| Grounder | `librarian` | Attach evidence, sources, contradictions, and quality signals |
| Strict Prover | `prover` | Validate formal or semi-formal claims, expose missing assumptions, find counterexamples |
| Branch Pruner | `oracle` | Decide which branches are worth continuing, pausing, or killing |
| Technician | `hephaestus` / workers | Run experiments, prototypes, simulations, or code-based checks |

Keep these roles separate. The workflow is useful because these perspectives conflict with each other in productive ways.

---

## The Branch Contract

Every serious branch should be tracked with the same fields:

```text
branch_id
question
claim
assumptions
evidence
reasoning
proof_status
experiment_status
gaps
risks
confidence
next_actions
prune_or_keep
```

Suggested status values:

- `proof_status`: `unneeded | pending | proved | plausible-but-incomplete | refuted | underspecified | empirical`
- `experiment_status`: `unneeded | pending | designed | running | supported | falsified`
- `prune_or_keep`: `keep | prune | hold`

This branch contract is the backbone of the workflow. Without it, agents drift into freeform prose and you lose track of what is actually known.

---

## Recommended Loop

1. Define the research goal and success criteria.
2. Generate 3-7 candidate branches.
3. Ground each branch with evidence.
4. Prune weak or unsupported branches early.
5. Send only formal or semi-formal claims to `prover`.
6. Send empirical claims to `hephaestus` or another execution worker.
7. Synthesize the surviving branches and choose the next wave.

This is the intended use of `/research-loop`.

---

## When To Use `prover`

Use `prover` when a branch contains a claim that should be checked through explicit reasoning rather than broad critique.

Good examples:

- “This invariant follows from the update rule.”
- “This derivation implies stability under these assumptions.”
- “This argument fails if a counterexample exists in edge case X.”

Bad examples:

- “Find papers about this topic.”
- “Decide which project direction is most promising.”
- “Implement a prototype.”

`prover` is **not** a general advisor. It should validate a claim, not choose the whole strategy.

### Minimal Prover Handoff

When calling `prover`, pass the smallest packet needed to validate the claim:

```text
question
claim
assumptions
evidence
reasoning
gaps
confidence
```

The expected response should update the branch with:

```text
proof_status
reasoning
gaps
next_actions
```

---

## When To Use `oracle`

`oracle` and `prover` are different.

- Use `oracle` to decide whether a branch is coherent, worthwhile, redundant, unsupported, or too vague.
- Use `prover` to decide whether the claim itself is actually supported by reasoning.

If you confuse those roles, the workflow becomes muddy: `oracle` turns too formal, or `prover` turns into a general strategist.

---

## Scholar-in-the-Loop Workflow

If you personally want to sit between the roles of PM, dreamer, technician, and strict prover, the cleanest workflow is:

1. You define the question, exit criteria, and what counts as proof.
2. `explore` generates branches.
3. `librarian` grounds the branches.
4. You prune obvious junk.
5. `oracle` attacks branch quality.
6. `prover` attacks the logic of surviving claims.
7. `hephaestus` tests what cannot be settled by proof.
8. You decide the next round.

In this mode, the human acts as the **epistemic governor**, not a passive requester.

---

## Example

```text
/research-loop "Can we replace our current planning heuristic with a branch-and-bound strategy without exploding runtime?"
```

What should happen:

1. Candidate branches are generated.
2. Existing implementations and papers are gathered.
3. Weak branches are pruned.
4. Formal claims about correctness or complexity go to `prover`.
5. Runtime claims go to `hephaestus` for experiment.
6. The result is a ranked branch table plus next actions.

---

## Practical Advice

- Do not let branches go straight from ideation to implementation.
- Do not ask `prover` to validate purely empirical claims.
- Do not treat `oracle` as a proof engine.
- Keep branch outputs structured so future sessions can resume without re-deriving everything.

If the workflow becomes awkward, fix the **handoff contract** before adding more agents.
