# Data Product Design Judgment

## What it is
The set of calls that determine whether a data product actually survives
contact with consumers: choosing the right grain, making ownership
attestable rather than nominal, and forcing reference data to codes rather
than free text or embedded descriptions. Full pre-flight check lives in
`checklists/data-product-review.md` — this skill is the judgment behind it.

## When to use it
- Any time a new data product is being designed or an existing one is being
  reviewed for certification.
- When a product "sort of works" but keeps generating downstream
  reconciliation tickets — the grain or reference data choice is usually
  the root cause (see `hypothesis-first-work.md` worked example).

## Worked example
Product: "Facility" data product (BIAN Product Deployment / Corporate
Lending domain) proposed to serve both regulatory reporting and relationship
management consumers.

Three judgment calls made, in order:

1. **Grain**: regulatory reporting needs facility-level rows;
   relationship management wants a customer-level roll-up. Decision: the
   product publishes at facility grain only — the single grain a data
   product should have — and the roll-up is a downstream consumer's
   concern, documented as an out-of-scope consumption pattern, not solved
   by adding a second grain to the same product.

2. **Ownership**: the initial proposal named "Corporate Lending
   Operations" as owner — a team, not a person, and not someone who could
   attest to data content under audit. Decision: named a specific business
   role (Head of Facility Servicing) as accountable owner in Collibra, with
   a named individual behind the role today — attestable, not just listed.

3. **Reference data**: `facility_status` was originally a free-text field
   populated differently by three source systems ("Active", "ACTV",
   "1-Live"). Decision: forced to a governed code set with the free text
   retired, version-pinned per `collibra-hygiene.md`, so downstream
   filtering doesn't silently fragment across three spellings of the same
   status.

The product shipped with a documented "won't do" list (no customer-level
grain, no free-text status) — as important a deliverable as what it does
do, because it pre-empts scope creep from future consumers.

## 5-minute practice drill
Pick any data product you know. Answer three questions in one line each:
what's its grain, who can attest to its ownership (a name, not a team),
and which of its fields should be codes but currently aren't. If any answer
is "not sure," that's the next thing to fix.
