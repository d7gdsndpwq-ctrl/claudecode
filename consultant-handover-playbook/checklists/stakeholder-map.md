# Stakeholder Map Checklist

Run at the start of an engagement and refresh whenever a decision stalls.
See `skills/stakeholder-mapping.md` for the reasoning.

## Identify
- [ ] Every person with budget authority over this work is named (not just
      "the sponsor").
- [ ] Every person with a platform/architecture veto is named (e.g. head
      of enterprise architecture, security, privacy/DPO).
- [ ] The actual day-to-day operator/steward of the resulting artifact is
      named — often not in the initial stakeholder list at all.
- [ ] Anyone who was burned by a similar past initiative is identified —
      they are opinion-holders whose objections deserve a direct
      conversation, not a surprise at forum.

## Classify
- [ ] Each person is labeled **Decider** (can approve/block) or
      **Opinion-holder** (has views, no authority) — no one is left
      unlabeled.
- [ ] For each Decider, the specific thing they decide is written in one
      sentence (funding / design conformance / privacy risk / go-live).
- [ ] Deciders whose sign-off is required but who haven't been engaged yet
      are flagged as a risk, not assumed to be fine.

## Tailor the message
- [ ] Each Decider has a defined "what they need to see before they'll
      say yes" — not a generic deck sent to everyone.
- [ ] Opinion-holders get a lighter-touch channel (a heads-up email, a
      courtesy review) rather than a seat at every decision meeting.
- [ ] No single document is being sent to both a Decider needing
      cost/date and a technical reviewer needing design detail — split it
      if the audiences diverge (see `templates/decision-memo.md`).

## Maintain
- [ ] Map is revisited at least once a month or on any org change — bank
      reorgs happen mid-engagement and silently invalidate an old map.
- [ ] Any decision that stalled in the last month is checked against this
      map: was a real Decider missing from the room?
