# Ataccama DQ Rule Design

## What it is
The discipline of building Ataccama DQ rules that start from a
business-critical data element and end in an actioned remediation — not
rules that exist because a tool made it easy to add one. Full pre-flight
check is `checklists/dq-rule-review.md`; this skill is the design sequence
behind it.

## When to use it
- Standing up DQ rules for a new or existing data product in Ataccama.
- Reviewing an existing rule set that's grown organically and needs
  pruning.
- Whenever someone proposes a rule because "we can measure it," rather than
  because a failure would matter to someone.

## The design sequence
1. **Start from the business-critical element, not the schema.** List the
   3–5 attributes whose failure actually causes a downstream incident
   (e.g. `lei_code`, `facility_status`) before opening Ataccama. Rules on
   attributes nobody depends on are rule sprawl waiting to happen.
2. **Map each rule to a DQ dimension and a named consequence of
   failure.** Not "check completeness" in the abstract — "if
   `lei_code` is missing, regulatory reporting submission fails
   validation" (completeness), or "if `facility_status` isn't in the
   governed code set, downstream filtering silently drops records"
   (validity). If you can't name the consequence, don't build the rule.
3. **Set thresholds from baseline profiling, not gut feel.** Run the rule
   in monitor-only mode against 90 days of history first. A completeness
   threshold of "99%" chosen without a baseline is a guess; "98%, set 0.6pp
   above a measured 97.4% baseline to catch degradation" is a decision you
   can defend.
4. **Design the remediation workflow before the rule goes live.** Every
   rule needs a named owner (attestation-first — see
   `attestation-first-governance.md`) and a defined action on breach
   (auto-quarantine, ticket to steward, block downstream publish). A rule
   with no remediation path just generates ignored alerts.
5. **Avoid rule sprawl — retire on schedule.** Any rule with zero
   acted-on breaches over a defined review window (e.g. two quarters) is a
   retirement candidate, reviewed at the governance forum
   (`running-governance-forums.md`), not left running indefinitely.

## Worked example
Proposed rule: uniqueness check on `customer_id` in the Party data product.
Business-critical element: yes (duplicate customer records break KYC
aggregation). Dimension: uniqueness. Consequence: duplicate `customer_id`
causes double-counting in exposure aggregation, a real regulatory number.
Baseline: profiled at 99.98% unique over 90 days — two known dupes from a
historical merger. Threshold set at 99.95% (below perfect, above baseline
noise) to catch new duplication without flagging the known legacy cases
daily. Remediation: breach routes to the MDM steward's queue, not a general
DQ inbox, because they're the only one who can action a merge.

## 5-minute practice drill
Pick one live Ataccama rule. Write its dimension, its named consequence of
failure, and its remediation owner in three lines. If any line is blank,
that rule either needs fixing or is a retirement candidate.
