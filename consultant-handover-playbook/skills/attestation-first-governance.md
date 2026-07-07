# Attestation-First Governance

## What it is
Designing ownership so that a named individual can, under audit pressure,
stand behind a specific claim about the data — not just appear as a name in
a Collibra field. Attestation-first means you design backwards from "who
signs this and what exactly are they signing," rather than forward from
"who should we list as owner."

## When to use it
- Every time a data product, glossary term, or DQ rule gets an "owner"
  field filled in.
- Before any certification or audit response — attestable ownership is
  usually the first thing an auditor tests, and the first thing that fails
  under a distribution-list owner.
- When a governance model has owners assigned but nobody can explain what
  they're actually accountable for.

## Worked example
Original state: the Collibra entry for the "Credit Rating" data element
listed owner as `Risk-Data-Team@bank.com`, a distribution list of 40
people.

Attestation-first rework:
1. Named a single accountable individual (Head of Credit Risk Data), not
   a team — the person who loses their bonus if the number is wrong, not
   the person who happens to answer the mailbox.
2. Wrote down, next to the name, the specific claim they're attesting to:
   "This attribute's source is the rating engine output, refreshed daily,
   and reflects the model version approved by Model Risk as of the last
   validation date" — a testable statement, not a vague "I own this."
3. Built the attestation into a recurring cadence: quarterly, the owner
   re-confirms the claim in writing (a Collibra workflow), rather than
   attesting once at go-live and going stale.
4. Made the claim visible to consumers — anyone querying the attribute in
   the catalog sees both the owner's name and what they attested to, so a
   downstream team knows exactly what guarantee they're relying on.

When an auditor later asked "who can confirm this rating is current,"
the answer was a name, a dated statement, and a quarterly trail — not a
scramble to find out who on a 40-person list actually knew.

## 5-minute practice drill
Pick a data element you know with a listed "owner." Write the sentence
that owner should be able to say under audit questioning ("I attest
that..."). If the current owner field couldn't produce that sentence
today, it's not attestation-first — flag it.
