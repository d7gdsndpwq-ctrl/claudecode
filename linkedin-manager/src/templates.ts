import type { Template } from "./types";

export const TEMPLATES: Template[] = [
  {
    id: "lesson-learned",
    name: "Lesson learned",
    description: "A concrete mistake or surprise, and what you'd do differently.",
    body:
      "Last week I [situation].\n\n" +
      "Here's what I didn't expect: [surprise or mistake].\n\n" +
      "What I'd do differently next time:\n" +
      "1. [change]\n" +
      "2. [change]\n\n" +
      "Curious if others have hit the same wall — what worked for you?",
  },
  {
    id: "how-to",
    name: "How-to / mini playbook",
    description: "A short, numbered walkthrough of a process you actually use.",
    body:
      "Here's how I [do the thing], step by step:\n\n" +
      "1. [step]\n" +
      "2. [step]\n" +
      "3. [step]\n\n" +
      "The part people usually skip: [detail].\n\n" +
      "What would you add?",
  },
  {
    id: "milestone",
    name: "Milestone / announcement",
    description: "A launch, role change, or result worth sharing plainly.",
    body:
      "Excited to share: [milestone].\n\n" +
      "A bit of context on how we got here: [1-2 sentences].\n\n" +
      "Thanks to [people/team] for [specific contribution].\n\n" +
      "Next up: [what's coming].",
  },
  {
    id: "opinion",
    name: "Contrarian take",
    description: "A specific, defensible opinion that invites disagreement.",
    body:
      "Unpopular opinion: [claim].\n\n" +
      "Most people assume [common belief]. In my experience, [why it's wrong], because [evidence/example].\n\n" +
      "Where I could be wrong: [caveat].\n\n" +
      "What am I missing?",
  },
  {
    id: "repost-share",
    name: "Reshare with commentary",
    description: "Use when resharing someone else's post or article — always add your own take.",
    body:
      "Sharing this because [specific reason it's worth your network's time].\n\n" +
      "The part that stuck with me: \"[quote or stat]\".\n\n" +
      "My take: [1-2 sentences of your own perspective — don't just repeat the source].",
  },
];
