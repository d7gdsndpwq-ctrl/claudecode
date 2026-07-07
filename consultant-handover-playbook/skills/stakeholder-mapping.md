# Stakeholder Mapping

## What it is
Separating the people who can actually kill or approve your work (deciders)
from the people who have views but not authority (opinion-holders), and
tailoring what you send each one. In a bank CDO, the org chart lies: a
Managing Director sponsor can be a rubber stamp while a principal architect
two levels down is the real veto.

## When to use it
- Before any forum pack or decision memo goes out — know who needs to be
  pre-aligned vs. who just needs to be informed.
- At the start of an engagement, to find out who actually owns the budget,
  the platform, and the data domain you're touching.
- Whenever a decision stalls — it's usually because an opinion-holder was
  treated as a decider, or a real decider wasn't in the room.

## Worked example
Engagement: standing up a data product for "Party" (BIAN service domain)
shared across Retail and Commercial Banking.

Map built in week one:
| Person | Role | Decider or opinion-holder | What they need from you |
|---|---|---|---|
| Head of Enterprise Data Architecture | Owns the mesh standard | Decider (design) | A one-pager showing the product conforms to the platform's domain boundary rules |
| Retail COO | Funds the Retail-side build | Decider (funding) | Cost + delivery date, not architecture detail |
| Commercial Banking data steward | Will operate the product day-to-day | Opinion-holder, but ignoring them breaks adoption | Early draft of the attribute list for sanity-check, not sign-off |
| Group Data Protection Officer | Can block on privacy grounds | Decider (veto) | Confirmation the design was reviewed before it reaches forum, not a surprise at forum |
| Three attendees from prior working groups | No budget, no platform ownership, but vocal | Opinion-holders | A courtesy heads-up email, not a meeting slot |

The failure mode this map prevented: the original plan had all seven people
in one workshop, which meant the DPO's veto came up in month two instead of
week one, after the design was already built.

## 5-minute practice drill
For your current engagement, list every person copied on the last three
emails about it. For each, write one word: **Decider** or **Opinion**. Then
write, for each Decider only, the one thing they need to see before you can
move forward. If you can't name that thing, you don't understand what
they're deciding — go find out before the next meeting.
