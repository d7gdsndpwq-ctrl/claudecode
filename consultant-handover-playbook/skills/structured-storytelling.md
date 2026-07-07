# Structured Storytelling

## What it is
Presenting findings and recommendations using the pyramid principle:
lead with the answer, back it with a small number of supporting points,
and put evidence under each support — not a chronological account of what
you did. Bank governance forums run on limited attention; the person who
can only read the first line still gets the decision.

## When to use it
- Every written or verbal recommendation, from a two-line Slack answer to
  a forum pack.
- Especially when the finding is uncomfortable — burying the answer at the
  end of a narrative reads as evasive, even if unintentional.
- Not for status updates with no recommendation attached — those are a
  different (and generally lower-value) artifact; see
  `running-governance-forums.md` on killing them.

## Worked example
Bad (chronological): "We reviewed the Party data product's lineage, spoke
to five stewards, checked the Collibra glossary linkage, looked at the
Ataccama rule coverage, and found some gaps. There's also an issue with the
BIAN mapping. We think there are some things to fix before the product can
be certified."

Good (pyramid — used verbatim in a forum pack):

**Answer:** Do not certify the Party data product this quarter; certify
next quarter once three fixes land.

**Three supports:**
1. Ownership isn't attestable — two of four attributes have no named
   accountable owner in Collibra, only a distribution list.
2. Reference data isn't version-pinned — the nationality code set is
   unpinned to a ISO 3166 edition, so downstream matching will silently
   drift.
3. DQ coverage has a gap on the attribute the business actually cares
   about — no completeness rule exists on `legal_entity_identifier`,
   which is the field driving 80% of downstream reconciliation breaks.

**Evidence** for each support sits in an appendix slide, referenced by
number, not read aloud unless someone asks.

The forum spent four minutes agreeing with the answer and moved to who
owns each fix — because the answer came first and the room didn't have to
reconstruct it from a narrative.

## 5-minute practice drill
Take your last three status-update emails. Rewrite the first line of each
as a single-sentence answer or recommendation (not "here's what we did").
If there's no recommendation to lead with, it wasn't worth writing —
fold it into the next update instead.
