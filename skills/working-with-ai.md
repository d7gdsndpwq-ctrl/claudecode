# Working With AI

Practical habits for getting better results from AI assistants (Claude,
ChatGPT, Copilot, etc.), whether in chat, an IDE, or a CLI agent.

## Front-load context in one message

Don't dole out context turn by turn and let the assistant guess in between.
Put everything it needs in the first message:

- **Goal** — what you're actually trying to accomplish, not just the
  immediate ask.
- **Constraints** — tech stack, versions, style conventions, things that
  are off the table.
- **Format** — how you want the answer delivered (see below).
- **Audience** — who reads the output (you, a teammate, a customer, another
  system) and how much they already know.

A single dense prompt with all four beats a back-and-forth where the
assistant produces a generic answer, you correct it, it produces another
generic answer, and you correct it again. Each round trip costs more than
the extra thirty seconds it takes to write the full prompt up front.

## Specify output format upfront

State the shape you want before the assistant starts generating:
prose vs. bullets, a table, a code block only, a specific file format,
length limits, whether to include explanations or just the answer. Fixing
format after the fact means throwing away and redoing content, not just
reformatting it — asking upfront is cheaper than asking twice.

## Delegate drafts, keep decisions

Let the assistant produce the first draft of anything mechanical:
boilerplate, a first pass at a document, exploratory research, a summary
of options. But keep the actual decisions with you — which option to
pick, what tradeoff to accept, what ships. Treat the assistant's output as
a draft to evaluate, not a conclusion to accept. This keeps you in the
loop on the parts that matter and saves the assistant's (and your) effort
for the parts that don't.

## Batch review requests

If you have several things that need feedback — multiple documents,
several code changes, a handful of options — send them together in one
request with a stated basis for comparison, rather than one at a time.
This gets you comparative feedback ("A is better than B because...")
instead of N independent isolated reviews, and it's usually faster than N
separate round trips.

## Turn good answers into reusable templates

When an assistant produces an answer that's exactly the shape you wanted,
don't let that structure evaporate. Save the prompt (or the output's
structure) as a template you can reuse: a standard format for status
updates, a checklist for code reviews, a skeleton for design docs. The
next time you need the same kind of output, start from the template
instead of re-explaining the format from scratch.

## State what you already know to skip the basics

If you already understand the fundamentals of a topic, say so. "I know
how X works, I just need help with Y" prevents the assistant from
spending half the response on background you don't need. This is
especially useful for technical topics where an assistant's default is to
explain from first principles — telling it your starting point lets it
go straight to the part that's actually useful to you.
