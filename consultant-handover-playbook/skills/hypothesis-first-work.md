# Hypothesis-First Work

## What it is
Drafting your best-guess answer on day one, before the analysis is done,
and then spending the engagement trying to disconfirm it — rather than
gathering data for weeks and hoping an answer emerges. The draft answer is a
tool for directing effort, not a commitment to being right.

## When to use it
- Any diagnostic engagement (data quality assessment, mesh readiness review,
  target operating model design) longer than two weeks.
- When a client expects a "study" — hypothesis-first work is how you avoid
  spending the whole study period with nothing to show.
- Not for pure execution work (e.g. "configure these 40 Ataccama rules") —
  there's no hypothesis to test, just a checklist to run (see
  `ataccama-dq-rule-design.md`).

## Worked example
Engagement: "Why does the mortgage origination data product keep breaking
downstream reporting?"

Day one, before any log review, three candidate hypotheses written down and
ranked by prior probability, based on 20 minutes with the platform lead:
1. **(60%) Reference data drift** — a code set (e.g. property type) is
   updated in the source without a version bump, and consumers pinned to an
   old assumption break silently.
2. **(25%) Grain mismatch** — the product publishes at application level,
   one downstream consumer joins assuming account level, and duplicates
   fan out.
3. **(15%) Late-arriving data** — an upstream nightly batch shifts and the
   product's freshness contract quietly stops holding.

Week one was spent almost entirely trying to kill hypothesis 1 — pulling
the last six months of code set changes and correlating with break dates —
because it was cheapest to check and most likely to be right. It held. The
disconfirming evidence log showed two other code sets doing the same thing,
which turned the finding from "one bug" into "this is systemic, needs
Collibra version pinning across all code sets" (see `collibra-hygiene.md`).

If hypothesis 1 had been killed in the first two days, the two cheaper
remaining hypotheses would have been tested next — the point is the ranked
list stops you wandering.

## 5-minute practice drill
Pick a live question on your engagement. Write your gut-instinct answer in
one sentence, right now, before checking anything. Then write the single
piece of evidence that would prove that answer wrong. Go spend ten minutes
looking for it. You've just run the loop — do this daily until it's
automatic.
