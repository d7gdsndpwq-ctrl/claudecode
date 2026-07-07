# Metadata as Product

## What it is
Treating the catalog entry (Collibra asset, Alation article, glossary term)
as a consumer-facing deliverable with its own quality bar — not paperwork
filled in to satisfy a governance checkbox after the data pipeline is
already built. If a consumer can't find, trust, and understand an attribute
from the metadata alone, the metadata has failed regardless of whether the
underlying data is fine.

## When to use it
- Whenever you're populating or reviewing a Collibra/Alation entry.
- When adoption of a data product is low despite the data being sound —
  check the metadata first; people can't consume what they can't
  understand or find.
- When metadata population is being treated as an end-of-project
  compliance task rather than a first-class design activity.

## Worked example
A "Days Past Due" attribute on the Loan data product had technically
correct lineage in Collibra (source table, transformation job, target
table) but adoption was poor — three different teams had built their own
parallel calculations instead of consuming the governed one.

Diagnosis: the metadata answered "where does this come from" but not the
two questions a consumer actually has: "does this mean what I think it
means" and "can I trust it enough to stop building my own version."

Fix, treating the entry as a product with its own spec:
- Business definition rewritten from "Days past due" (useless) to "Number
  of calendar days since the most recent contractual payment due date that
  remains wholly or partially unpaid, calculated end-of-day, excluding
  grace period" — disambiguates the exact edge cases teams had been
  guessing at differently.
- Added the DQ rule coverage and current pass rate directly on the entry
  (linked from `dq-rule-review.md`), so trust is visible, not asserted.
- Added "known consumers" and "how to request access," turning the entry
  into a self-service front door instead of a dead record.
- Retired the three shadow calculations once the teams could see, in the
  catalog, that the governed version matched their intent and was
  trustworthy — the metadata did the selling, not a mandate.

## 5-minute practice drill
Open any glossary entry you govern. Read only the business definition — no
lineage, no tags. Could a new analyst use the attribute correctly from that
sentence alone? If not, rewrite it now; that's the whole skill.
