# Consultant Handover Playbook

A working reference for data governance/architecture consulting inside a large
bank's CDO office. Written for the world of BIAN service domains, data mesh,
MDM, and the Collibra / Alation / Ataccama tooling stack.

Purpose: capture the judgment calls that don't show up in a RACI chart or a
tool config — so the thinking transfers, not just the deliverables. Built to
be handed to a successor, a junior consultant, or your future self on the
next engagement.

## How to use this

- **Skills** are the reusable moves — the thing you do, regardless of which
  bank or platform. Read the "when to use it" line first; if it doesn't match
  your situation, skip it.
- **Checklists** are pre-flight gates for recurring artifacts. Run them before
  you sign off, not after someone else finds the gap.
- **Templates** are blank forms for the written outputs. Fill in, don't
  freelance the structure — the structure is doing the work of forcing
  clarity.

Each skill file ends with a 5-minute drill. Do the drill once when you read
the file, then again whenever you're rusty — these are muscle-memory skills,
not reference facts.

## Index

### Skills (`/skills`)
- [problem-framing.md](skills/problem-framing.md) — vague ask → decision + measurable outcome
- [stakeholder-mapping.md](skills/stakeholder-mapping.md) — decider vs opinion-holder, message per audience
- [hypothesis-first-work.md](skills/hypothesis-first-work.md) — draft the answer on day one, hunt for what breaks it
- [structured-storytelling.md](skills/structured-storytelling.md) — pyramid principle for governance narratives
- [saying-no-with-a-trade-off.md](skills/saying-no-with-a-trade-off.md) — refuse scope without refusing the relationship
- [leaving-artifacts-not-dependence.md](skills/leaving-artifacts-not-dependence.md) — make yourself replaceable on purpose
- [data-product-design-judgment.md](skills/data-product-design-judgment.md) — grain, ownership, and reference data calls
- [bian-mesh-translation.md](skills/bian-mesh-translation.md) — mapping BIAN service domains onto mesh data products
- [attestation-first-governance.md](skills/attestation-first-governance.md) — ownership that survives an audit
- [metadata-as-product.md](skills/metadata-as-product.md) — treating the catalog entry as a deliverable, not paperwork
- [running-governance-forums.md](skills/running-governance-forums.md) — decisions not updates
- [ataccama-dq-rule-design.md](skills/ataccama-dq-rule-design.md) — from business-critical element to live DQ rule

### Checklists (`/checklists`)
- [data-product-review.md](checklists/data-product-review.md)
- [collibra-hygiene.md](checklists/collibra-hygiene.md)
- [stakeholder-map.md](checklists/stakeholder-map.md)
- [dq-rule-review.md](checklists/dq-rule-review.md)

### Templates (`/templates`)
- [decision-memo.md](templates/decision-memo.md)
- [trade-off-response.md](templates/trade-off-response.md)
- [hypothesis-tracker.md](templates/hypothesis-tracker.md)
- [forum-pack.md](templates/forum-pack.md)

## Extending this

- One skill = one file. If a skill needs a second worked example, add it to
  the same file rather than splitting — keep the index stable.
- New checklist items go at the bottom with a one-line rationale in the PR/commit,
  not inline in the checklist (checklists should stay scannable).
- If a template gets a client-specific variant, fork it as
  `templates/<name>-<client>.md` and keep the generic one clean.
