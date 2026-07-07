# Running Governance Forums

## What it is
Running a data governance forum (data council, DQ steering group, domain
certification board) so it produces decisions with named owners, not a
status-update meeting people tolerate. The default failure mode of
governance forums in large banks is a standing agenda nobody actions and a
room that reports progress instead of deciding anything.

## When to use it
- You chair or design the agenda for any recurring governance forum.
- A forum has drifted into status theatre — attendance is high, decisions
  per meeting is zero.
- Setting up a new forum from scratch — build these habits in from
  meeting one, they're much harder to retrofit.

## The five habits
1. **Circulate pre-reads, always.** Every agenda item ships a one-page
   pre-read 48 hours ahead using `templates/forum-pack.md` — decision
   required, options, recommendation, dissent noted. No pre-read, no
   agenda slot, no exceptions (this rule is what makes the others work).
2. **Force a recommendation before the meeting.** The presenter's pre-read
   must state a recommendation, not just "options for discussion." A forum
   discussing options from scratch in the room is a forum that will run
   out of time before deciding.
3. **Timebox debate.** Each item gets a fixed slot (state it on the
   agenda). At time's up, the chair calls it: decide, defer with a named
   reason, or escalate — never let it silently roll over into "let's
   discuss offline" as a way to avoid deciding.
4. **Record decisions and owners in the room.** Minutes capture the
   decision and a named owner with a date, read back before the meeting
   ends. "We discussed X" is not a minute; "We decided X, owner Y, due Z"
   is.
5. **Kill standing items nobody actions.** Any recurring agenda item that
   hasn't produced a decision in three consecutive meetings gets removed
   or converted to an async update outside the forum — a governance forum
   is for decisions, not a newsletter.

## Worked example
A monthly "Data Quality Steering Committee" had a standing item, "DQ Rule
Coverage Update," presented every month for a year with no vote taken.
Applying habit 5: the item was cut from the agenda and replaced with a
quarterly dashboard link sent by email. The freed 15 minutes went to a new
item — "DQ Rule Retirement Decisions" — which used habit 1 (a pre-read
naming specific rules to retire per `dq-rule-review.md`) and produced its
first actual decision (retiring 12 rules with zero acted-on breaches) in
its first sitting.

## 5-minute practice drill
Look at your next forum's agenda. For each item, write: does it have a
pre-read with a recommendation, and will it produce a named decision owner?
Any item that fails both is a status update — cut it or convert it before
the meeting, not after.
