# Problem Framing

## What it is
Converting a vague ask ("can you look at our reference data situation") into
a decision to be made and a measurable outcome that tells you when you're
done. Most banking CDO asks arrive underspecified because the sponsor knows
something is wrong but hasn't diagnosed it — that diagnosis is your first
deliverable, not a preamble to the real work.

## When to use it
- Day one of any engagement, before you touch a tool or a deck.
- Whenever a stakeholder says "can you help with X" and X is a domain, not a
  decision (e.g. "data quality", "our Collibra instance", "MDM").
- When scope is creeping and you need to re-anchor a workstream.

## Worked example
Sponsor (Head of Data Office): "Can you help us get our customer reference
data sorted out before the ISO 20022 migration?"

Bad framing: scope a workstream called "Customer Reference Data
Remediation" and start cataloguing every customer attribute in Collibra.

Good framing, worked live in the first meeting:
1. **What decision is blocked?** Payments engineering can't confirm which
   customer attributes are authoritative-source-mastered vs. locally
   maintained, so they can't scope the ISO 20022 mapping.
2. **What does "sorted out" mean, measurably?** Every attribute in the
   ISO 20022 customer message has a named golden source and an MDM match
   rule, signed off by the data domain owner, before mapping starts.
3. **Decision to present back:** "We will produce a golden-source map for
   the 40 attributes in the pain.001/camt.053 customer block, with domain
   owner sign-off, in 3 weeks — not a full customer data quality
   remediation programme."
4. Sponsor either agrees (you now have a bounded, measurable deliverable) or
   corrects you (you've surfaced the real ask in round one instead of round
   four).

The output was a one-paragraph reframe sent back same day, not a scoping
document. Speed here signals competence more than thoroughness does.

## 5-minute practice drill
Take the last vague ask you received (or invent one: "can you look at our
data lineage"). Write three lines:
1. The decision someone is actually trying to make.
2. The measurable state that tells you it's answered.
3. One sentence you'd say back to the sponsor, today, to confirm the frame.

If you can't write line 1, you don't have enough information to start —
that itself is the finding, and the next step is a 15-minute conversation,
not a plan.
