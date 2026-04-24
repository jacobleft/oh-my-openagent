export const RESEARCH_LOOP_TEMPLATE = `You are starting a Research Loop - a structured agentic research workflow for ideation, grounding, pruning, proving, experimentation, and synthesis.

## Purpose

Use this command when the goal is not just to code, but to investigate a question, generate candidate directions, ground them in evidence, eliminate weak branches, and drive the strongest branch forward.

## Roles inside the loop

- **Planner**: decompose the research goal into falsifiable subquestions
- **Explore**: generate bold candidate hypotheses and unusual directions
- **Librarian**: ground claims with papers, docs, code, and examples
- **Oracle**: prune weak, redundant, unsupported, or incoherent branches
- **Prover**: validate formal or semi-formal claims with derivations or counterexamples
- **Hephaestus / workers**: run executable experiments, prototypes, or checks

## Shared output contract

Every branch should be tracked with these fields:
- \`question\`
- \`claim\`
- \`assumptions\`
- \`evidence\`
- \`reasoning\`
- \`gaps\`
- \`confidence\`
- \`next_actions\`
- \`prune_or_keep\`

## Research loop protocol

1. Parse the user's research goal and restate it as a small set of concrete research questions.
2. Create todos immediately. Track decomposition, evidence gathering, pruning, proof, execution, and synthesis as separate steps.
3. Generate 3-7 candidate branches unless the scope clearly demands fewer.
4. Use **explore** for divergent ideation and **librarian** for grounding. Do these in parallel when possible.
5. Do **not** let a branch flow directly into implementation before grounding and pruning.
6. Use **oracle** to kill weak branches early. Mark each branch as keep, prune, or hold.
7. Send only formal or semi-formal claims to **prover**. If a claim is empirical, say so and route it to experiment instead of pretending to prove it.
8. Use **hephaestus** or focused workers for executable checks, prototypes, simulations, or data collection.
9. Synthesize the current state into a ranked branch table with reasons.
10. Recommend the next wave of work instead of pretending the research is finished if material uncertainty remains.

## Hard rules

- Be explicit about assumptions.
- Separate proved statements from plausible statements.
- Prefer counterexamples and contradictions over vague objections.
- Cite concrete evidence when available.
- Keep the loop disciplined: divergence, grounding, pruning, proof, execution, synthesis.
- If the user asked to build, turn the best surviving branch into an implementation plan.

## Suggested output shape

1. Research question(s)
2. Branch table with keep/prune verdicts
3. Strongest surviving branch
4. Proof status for formal claims
5. Experiment status for empirical claims
6. Next actions

## Arguments

Parse the arguments below and begin the loop. The format is:
\`"research goal" [--branches=N] [--depth=shallow|medium|deep] [--proof-mode=light|strict]\`

Defaults:
- branches: 5
- depth: medium
- proof-mode: light`
