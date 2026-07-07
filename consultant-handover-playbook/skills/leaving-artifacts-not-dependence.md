# Leaving Artifacts, Not Dependence

## What it is
Doing the work in a way that a successor can pick up cold — documented
decisions, reusable templates, named owners — rather than becoming the
person the bank has to keep paying because only you know how it works.
Dependence looks like job security short-term and reads as a red flag on
every renewal conversation.

## When to use it
- Continuously, from week one — retrofitting documentation at the end of
  an engagement never happens properly.
- Whenever you're the only person who can answer a question about the
  current design — that's the signal to write it down that day.
- Before any handover, planned or not (staff rotate off banking
  engagements on short notice more often than people admit).

## Worked example
Engagement: designed the target-state DQ rule set for the Counterparty
data product in Ataccama.

Dependence version: rules exist in Ataccama, thresholds are in your head
("we set completeness at 98% because that felt about right given what I
saw"), remediation routing is a Slack habit you personally maintain.

Artifact version, actually delivered:
- Every rule's threshold traced to a one-line rationale in the rule
  register (linked from `checklists/dq-rule-review.md`), e.g. "completeness
  ≥ 98% on `lei_code`: baseline profiling showed 97.4% over 90 days;
  threshold set 0.6pp above baseline to catch degradation, not perfection."
- A named remediation owner per rule in Collibra, not a team alias.
- A one-page "how to add a rule" note so the data steward can extend the
  rule set without calling you.
- The hypothesis log from the diagnostic phase (see
  `hypothesis-first-work.md`) left in the shared drive, so the next person
  doesn't re-run analysis you already did.

Six months after rolloff, the steward added two new rules unassisted using
the one-pager. That's the actual success metric — not whether the client
asked you back, but whether they didn't need to.

## 5-minute practice drill
Pick one thing you did this week that only you could explain right now.
Write the one-paragraph version of that explanation and put it where your
successor would look for it (the tool, the shared drive, the register) —
not in your own notes.
