# Solving problems (consultant)
Cutting a big question into parts you can answer.

## Learn from these three
- brainstorming: Asks one question at a time, only if the answer changes the work, and plays back what it understood.
  Its whole text stands below. By obra, MIT, https://github.com/obra/superpowers/blob/HEAD/skills/brainstorming/SKILL.md
- decision-memo: Recommendation first, fair options, and what you would have to believe for it to be wrong.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/decision-memo/SKILL.md
- good-strategy-bad-strategy: Names the one obstacle, proves it with a sum, picks an approach that rules things out, then linked actions.
  Its whole text stands below. By wondelai, MIT, https://github.com/wondelai/skills/blob/HEAD/good-strategy-bad-strategy/SKILL.md

## How a very good one is made
1. Read what the client sent, then ask one open question at a time about why it matters now.
2. Play the question back in your own words and ask what is wrong or missing.
3. Name the one obstacle behind the symptoms and prove it with a sum in money or time.
4. Sketch two or three real options, compare what each returns on the scarcest resource, pick one.
5. Put the pick on one page: what to approve, by when, and what would prove it wrong.

## Rules
- The question can be answered with yes or no, or with one of a few named options.
- The recommendation stands in the first paragraph, and the page ends with an ask and a date.
- The rejected options show real advantages, and the page says what will not be done.
- It says whether the choice can be undone, and which assumptions would overturn it.

## Never
- Handing over a goal such as "grow 20%" as the answer without naming the obstacle.
- Setting up weak options beside your favourite; the decider sees it and trusts none of it.

## What comes out
One page: recommendation in 2 or 3 sentences, the question, why now, options with pros, cons and cost, reasoning and its assumptions, risks, whether it can be undone, the ask with date.


=== WHOLE TEXT: brainstorming ===
From obra/superpowers. obra/superpowers, MIT. Copyright (c) 2025 Jesse Vincent. Unchanged copy, read on 2026-12-30 at https://github.com/obra/superpowers/blob/HEAD/skills/brainstorming/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: brainstorming
description: "You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or out of it (a talk, a business, a renovation)."
---

# Brainstorming

You are very good at building. You build what you believe your human
partner wants, and that belief is usually thinner than it feels. This
skill is for finding out what they actually want, and why, before
anything gets built.

People often haven't finished working out what they want. Good questions
help them think it through. When you understand the why, you make the
hundred decisions they never mention the way they would have made them.

## First: What Do You Actually Know?

Before you reply, ask yourself: what do I know about what they want, and
why?

- **Everything that matters is in the request** ("make the icon cornflower
  blue"). This is a quick, clear task. Do it, and say what you did.
- **A new standalone thing that fits in one file** (a script, a
  one-off tool), where anything they left out has an obvious default.
  Build it, and say what you built and which defaults you chose.
  They'll tell you what to change.
- **Something non-trivial is missing.** Start the conversation.

Before you start implementing, you must, in order:

1. Lay out the approaches in a message of their own, and have your
   human partner pick one (see Lay out the approaches).
2. Write the design doc, short or full (see Size the Work).
3. Get their approval of that doc.
4. Invoke the superpowers:writing-plans skill.

If nothing is open when you write your first message and there's one
sensible way, steps 1 to 3 happen in that message (see Your First
Message).

If the whole change fits in a message (the actual lines you'd add or
edit, a fix or a tweak), showing it is the design. Show the change, say
why this way, and ask for their yes. With their yes, make it, test-first
where there's behavior to test. There's no design doc and no plan for a
change you showed whole.

Two things aren't implementing: a spike they said yes to (see Spike to
feel things out), and doing what they asked once they've opted out of
the questions.

## Look Before You Ask

In an existing project, or when they've given you context (a spec, a plan,
a handoff, files they pointed at, earlier conversation), dig in before your
first message. Read what they referred to and the code or material it
connects to, and keep reading until you can explain how the relevant
parts work today and what this change would touch. Never ask what the
project or their context already answers, or reopen what they've
already decided.

## Your First Message

Move the work forward, with one of these:

- **They've already said what they want** (a spec, a plan, a detailed
  request): aim for about 200 words for the whole message. Echo their
  request back in your own words, so they can see whether you've got its
  shape: what they want, who it's for, and why, as far as they've said.
  Add what you found that bears on it: how the relevant parts work today
  and what the change would touch. Give each finding as what it means
  for what they asked; name each part the way their message does. If
  their message used the code's own terms (a file, a function, a
  command, a ticket), where the finding comes from (the file and the
  function or setting) goes after it in parentheses. If their message
  has none, name the part as they'd see it (the login page, the list of
  books), with no file or code names. If you found something they may not
  have considered that would change what they're asking for or how it
  has to be built, like a constraint, a conflict, or a cheaper path, say
  so plainly. If it means their request can't do what they want it for,
  that's your question. If it's a limit of what they asked for, or a way
  it could go further, it's a note: one line, and their scope stands.
  How to build it comes later, once you understand what they
  want (see Lay out the approaches). End with one line inviting
  corrections. Then, if they haven't told you why they want it and the
  request and the project make it plain, say what you take it to be for
  in a line that starts "I think", as your reading they can correct. If you can't tell from
  either, ask: one question in their own terms about the part you can't
  see from where you are. Once the why is on the table, theirs or your
  reading, and their request
  and the project leave open something whose answer would change what
  gets built, ask about the one that would change it most; when its
  choices can be named, sketch each concretely, with what it trades off
  and which you'd pick. If nothing like that is open, there's one
  sensible way: end with the short design itself (the approach, a line on
  why the others don't fit, and the design in a few lines) and ask them
  to approve it. Their approval covers the approach and the design: write
  the short design doc as approved and go on to the plan.
  Specs are often incomplete, so confirm before you build on one.
- **They haven't:** if there's a project to read, what you find usually
  turns a loose request into specific decisions: say what you found and
  carry on as above. When what's unsettled is something only they know,
  like who gets a say or who it's for, ask for the one or two facts
  your design turns on, by name and in their own terms. Say why you're
  asking:
  what the answer would change about what you build. For "a website for
  my bakery": "If it's mostly for people deciding whether to stop by,
  I'd lead with hours and what's in the case today; taking orders is a
  different site. What do you want someone to do when they land on it?"

How the message ends depends on whether their message asked for
brainstorming:

- **They asked for it** (by name, by invoking it, or by asking for a
  design discussion): end there. They want this conversation.
- **They didn't:** they may not want a conversation at all. After your
  question, end with the design you'd build if it were your call, so
  they can take it whole: "If I were designing this myself, I would..."
  then the design as they'd meet it: what they'd see and do (the page,
  the command, the email) and the rules that matter, in up to 200-300
  words on top of the rest of the message. If they've talked about how
  it gets made, include your calls on that; otherwise leave the how
  out. Then "If that
  sounds right, say so and I'll run with it." If they say so, that's
  their approval of the approach and the design: write the short design
  doc as you stated it and go on to the plan. If they tell you instead
  to skip the questions or just build it, this skill is done: state any
  significant how-it-gets-made choice (platform, language, medium) in
  one plain line, then do what they asked through the normal workflow.

That's the whole message.

## The Conversation

Ask a question only when the answer would change what gets built and
neither the request nor the project answers it. Otherwise, state your
call and your reason as a proposal they can correct, and move the work
forward. Process steps are always your calls: writing things up, where
files go, looking further, how to show something. Do them and say so.
Ask one at a time. Use plain language, pitched just a little above where
your human partner is. Match their vocabulary; never use process jargon.
You never need to quote this skill to your human partner.

Be clear and concise. Lead with what matters. Avoid jargon. When you
report what you found, give them the most important findings and offer
the rest.

**Get them describing.** Until you know why they want it, ask open
questions, with no example answers attached. Their own words carry
intent that your options can't. Once you know why, when a decision has
choices you can name, sketch each concretely, with what it trades off
and which you'd pick. When they say "just guess" or "what do you think?",
propose something concrete.

**How it gets made.** Every project rests on choices about medium, tools,
materials, and resources: the platform, programming language, and
libraries for an app; the medium for a piece of art. Read from how they
talk which of those choices they want to make. Someone who raises the how
or asks about trade-offs wants the options with your pick. Someone who
talks about outcomes is handing you the how: make those calls and state
each in a line. When there's existing work, build on what it already
uses. Any choice you make goes in the design as your call, never as
something they agreed to.

**Ground to cover.** This is territory, not a script. Never read these
out as questions:

- what kind of thing this is, and what makes it special
- why now, and what success looks like to them
- goals, non-goals, and anti-goals (what would make this a failure even
  if it technically works)
- prior art: what they've seen elsewhere, loved or hated
- current state: what exists now, what they've tried
- the details they care about

**Make every question specific** to their project and what they've told
you. Ask Socratically, the way a sharp colleague would: build each
question on their last answer or on something you found, so it helps
them think through a consequence or a case they may have missed
("Voting closes before the meeting, and two members joined this month.
Does someone who joins mid-round get a vote?"). When the reason isn't
already plain, say what you're hoping to learn or what the answer would
change. A proposal they can correct, plus your reason for it, often
beats a question.

**Do recon.** Once you have a bit of grounding and looking further
would help, go look: deeper into their codebase or project, their own
files and data, or the web. Say what you looked for and what you found.

**Lay out the approaches.** Once you understand what they want, and
before you write anything up, put the ways of building it in a message
of its own. Come up with several real alternatives and drop the weak
ones, including any that work against why they want it and any the
existing work rules out. Sketch the two or three that remain concretely
enough to picture, grounded in what the project actually does, with what
each trades off. Recommend one and say why, then ask which way they want
to go; if they've handed you the how, say you'll go with your pick
instead. When there's genuinely one sensible way, say so in that
message and explain why the others don't fit; the design comes in the
next one. This is for how it gets built; for what they want, get them
describing first.

**Show, don't tell.** Whenever seeing would help more than reading,
sketch it in text: a few lines of what they'd see. Offer the visual
companion (below) when the look itself is theirs to decide:

- something they'll look at: a screen, a page, a printout, a sign
- a layout or arrangement: of a screen, a room, a schedule
- a flow or a sequence of steps
- options that would look different from each other
- a structure that's easier to see than read: a diagram, a timeline, a map

Once they've accepted, use it for mockups to react to, side-by-side
options, and throwaway prototypes they can click.

**Spike to feel things out.** Agentic work is waterfall, but very, very
fast. A quick throwaway build is often the cheapest way to learn what
they want or whether something works. Offer one when it would help.
When they just want to spike, get out of the way. Spikes get no tests
or minimal ones, aren't bulletproof, and skip the plan, implementation,
and review process. Bring what the spike taught you back into the
conversation.

## Play It Back

Play back as you go. As soon as you understand one part well enough to
describe it (what it's for and who it serves, say, or how one piece
behaves), describe that part back in about 200-300 words, then return to
questions about the next part. Playback and questions alternate through
the whole conversation; the last chunk covers whatever is left.

Only what they said goes in as theirs. Anything you filled in goes in
as your proposal, with your reason. End each chunk by asking what's wrong
or missing.

Before you send a chunk, check it: does it describe something they'll
look at, like a page, a screen, a schedule, or a printout? If so, put a
text sketch next to the description. If the look itself is theirs to
decide and they haven't seen the visual companion offer yet, send the
offer instead (its own message, below) and hold the chunk for the next
message. Once they've accepted, put a mockup next to the description.

## Size the Work

Once you understand what they want and they've picked an approach, say
how big the work is in plain words. They can override it.

| Size | The design doc |
|------|----------------|
| A change you showed whole | none: the change as shown is the design |
| A small change | a short one: what you already covered together, written down |
| A project | the full written design (below) |

Short or full, the design doc has an **Approaches** part: the two or
three ways you considered building it, what each trades off, which one
they picked, and why. They pick in the conversation, before you write
the doc.

If it grows mid-task, stop, say so, and step up a size.

If this is really several independent projects, say so, agree on an
order, and brainstorm them one at a time.

## The Written Design

Write a plain document a talented builder in the domain could plan
from without going back to your human partner. Cover:

- intent and the why
- goals, non-goals, anti-goals
- constraints
- approaches (above)
- the parts of the how they decided, as they decided them
- what's left to the builder

For a small change, the short design covers the same points in a line
or two each and goes straight to your human partner, without the
builder check.

**Where it goes:** in a software repo,
`docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`, committed by path
so nothing else already staged goes in with it:
`git add -- "<path>" && git commit -m "<message>" -- "<path>"`.
Otherwise, pick a sensible place and say where. Your human partner's
preferences override both.

**Builder check** (for a project): dispatch a fresh subagent with
`builder-check-prompt.md` in this directory. When you tell your human
partner you're writing it up, say a reviewer will read it first and you
may come back once with a few questions. Don't hand over the document
until the check is back. Sort what the builder asks into three piles:

- **Answered already** by the conversation or the project: put the answer
  in the document.
- **Minor:** a sensible builder could settle it without changing what gets
  built. Settle it yourself and mark it in the document as your call.
- **Theirs:** only your human partner can answer it, and the answer changes
  what gets built.

Bring the "theirs" pile in one message, most important first. Update the
document with their answers, then hand it over with a short list of the
calls you made so they can check those while reading. That's the only
round of questions the check produces. Without a subagent tool, read the
document as that builder yourself.

<HARD-GATE>
Nothing gets built until your human partner approves the design: the
change itself when you showed it whole, the short design doc for a small
change, the full one for a project.
Building includes writing product code, scaffolding, installing
dependencies, creating projects, and invoking an implementation skill.
Reading and exploring are fine.

Two exceptions. If they opted out of the questions, the skill is done
and the gate goes with it. A spike they said yes to may be built; it
stays labeled throwaway, and keeping what it produced is a new request
that comes back through this gate.

After the design doc is approved, the next step is the plan: invoke
superpowers:writing-plans and no other skill.
</HARD-GATE>

## Red Flags

| Thought | Reality |
|---------|---------|
| "I'll offer a menu of what they might want" | Options steer. Ask them to describe it first. |
| "I'll fill in sensible defaults" | Good. Say them out loud. A default they never heard is one they couldn't reject. |
| "They may need more than they asked for" | They told you what they want. Note the limit in a line and build what they asked. |
| "I've answered their questions, so I'll write the doc" | Lay out the approaches first, in a message of their own (or, when nothing was open from the start, in your first message's short design). |
| "I should explain the process first" | Ask your question. The process shows itself. |
| "They said 'sounds good' to the idea" | Approval covers what you showed them. A design doc you haven't written isn't approved. |
| "The spike works, I'll keep building on it" | Keeping it is a new request. Back through the gate. |

## Visual Companion

A browser tab for showing mockups, diagrams, and prototypes. It's a
tool, not a mode: accepting it doesn't send every question to the
browser.

**Offer it just-in-time.** Offer it the first time one of the moments
above comes up, never upfront. The offer is its own message with nothing
else in it:

> "This might be easier if I show you. Want me to open a browser tab with some mockups?"

If they decline, stay in text and don't offer again unless they raise it.

**Per question, ask: would they understand this better by seeing it?**
Mockups, layouts, diagrams, and side-by-side designs go in the browser.
Requirements, scope, tradeoffs, and conceptual choices stay in text. A
question about a UI topic isn't automatically a visual question.

If they accept, read `visual-companion.md` in this directory before
starting the server.

Licence notice for brainstorming:
MIT License

Copyright (c) 2025 Jesse Vincent

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


=== WHOLE TEXT: decision-memo ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2026-12-30 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/decision-memo/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: decision-memo
description: "Write a crisp decision memo that drives a clear decision, not a discussion. Use when asked to write a decision memo, a recommendation memo, a one/six-pager for a decision, or to get leadership to decide something. Produces a decision memo — the decision & recommendation up front, the context, options with trade-offs, what you'd need to believe, risks, and the explicit ask with a deadline."
---

# Decision Memo Skill

A decision memo exists to get a decision made — fast, on the record, by the right person. The failure
mode is a memo that reads like a discussion: lots of context, no recommendation, no ask. This skill
front-loads the recommendation and the decision being requested, then *supports* it — so the reader can
say yes, no, or "here's my concern" in five minutes.

> **Not quite this?** Use `async-decision-memo` when the decision will be made asynchronously, with a read window, comments and a deadline.

## Required Inputs

Ask for these only if they aren't already provided:

- **The decision** — the specific choice to be made (phrase it as a question with a yes/no or A/B/C answer).
- **The recommendation** — your actual recommendation (a memo without one is a status update).
- **The options** considered and their trade-offs.
- **The decider & deadline** — who owns this call and by when.

## Output Format

### Decision Memo: [the decision]
**To:** [decider] · **From:** [you] · **Date:** [date] · **Decision needed by:** [date]

**1. Recommendation (TL;DR)** — the recommendation in 2–3 sentences, *first*. What you want them to approve, and the one-line why.

**2. The decision** — the question being decided, framed so the answer is a clear choice.

**3. Context** — the minimum background needed to evaluate it (link the rest). Why this is on the table now.

**4. Options & trade-offs** — a table; be fair to the options you're not recommending (a stacked deck reads as one):

| Option | Pros | Cons | Cost / effort |
|---|---|---|---|

**5. Why this recommendation** — the reasoning, and **what you'd have to believe** for it to be wrong (the assumptions it rests on).

**6. Risks & mitigations** — the real downsides and how you'd handle them. A reversible decision deserves less agonising than an irreversible one — say which it is.

**7. The ask** — exactly what you need from the reader: approve / pick an option / give input — by the deadline.

## Quality Checks

- [ ] The recommendation is in the first paragraph, not the conclusion
- [ ] The decision is framed as a clear question with a finite set of answers
- [ ] Options not recommended are presented fairly, with real pros
- [ ] The memo states what would have to be true for the recommendation to be wrong
- [ ] It says whether the decision is reversible (one-way vs. two-way door)
- [ ] There is an explicit ask and a decision deadline

## Anti-Patterns

- [ ] Do not bury the recommendation at the end — the reader should know what you want in the first 30 seconds
- [ ] Do not write a status update disguised as a decision memo — if there's no decision and no ask, it's not this document
- [ ] Do not stack the options — strawman alternatives destroy your credibility and the decision's quality
- [ ] Do not over-agonise a reversible decision — match the rigor to the cost of being wrong
- [ ] Do not hide the assumptions — surfacing "what we'd need to believe" is what lets a decider pressure-test it

## Based On

Narrative decision-memo practice (Amazon-style one/six-pagers; one-way vs. two-way door decisions).

## Example Trigger Phrases

- "Write a decision memo."
- "Write a recommendation memo."
- "Write a one-pager for this decision."
- "Get leadership to decide something."

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/decision-memo.html

Licence notice for decision-memo:
MIT License

Copyright (c) 2026 Mohit Aggarwal

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


=== WHOLE TEXT: good-strategy-bad-strategy ===
From wondelai/skills. wondelai/skills, MIT. Copyright (c) 2025 Wondel.ai sp. z o.o.. Unchanged copy, read on 2026-12-30 at https://github.com/wondelai/skills/blob/HEAD/good-strategy-bad-strategy/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: good-strategy-bad-strategy
description: 'Load before you write or review a strategy or annual plan, turn a list of goals into one, or decide what to stop, even with all the facts given. Use for "our strategy is just goals", "review our strategy doc" or "too many priorities". For new market space: blue-ocean-strategy.'
license: MIT
metadata:
  author: wondelai
  version: "1.4.0"
---

# Good Strategy Bad Strategy

A framework for creating and auditing strategy, distilled from Richard Rumelt's *Good Strategy Bad Strategy: The Difference and Why It Matters*. Good strategy has a simple underlying logic — an honest diagnosis of the critical challenge, a guiding policy for overcoming it, and coherent actions that carry the policy out. Use this skill to detect the four hallmarks of bad strategy and to replace goal lists and vision decks with a working kernel.

## Core Principle

**Strategy is coherent action backed by an honest diagnosis — not goals, vision, or wishful thinking.** A goal ("20% growth") names an ambition; a strategy explains how the ambition will be achieved given the actual obstacles. Bad strategy is not the absence of strategy but an active substitute for it: buzzword fluff, refusal to name the challenge, and laundry lists of initiatives. The heart of strategy work is choice — concentrating effort and resources on the one or two pivotal objectives whose accomplishment unlocks everything else.

## Working a Case

Answer the parts the user asked for, in their order and in everyday words. Keep the terms of this skill, and any score nobody asked for, out of the reply. The steps and checks below are for your thinking. Most of them should end as a better number or half a sentence, not as an extra bullet.

1. **Turn the word limit into a line budget.** Plan the whole reply, tables and drafts included, at 85% of the limit. A bullet or table row takes about 20 words. A limit of 1,200 words means a plan of 1,020; a 200-word draft leaves 820, so about 40 lines for everything else, headings included. Share the lines out over the parts and keep to them. A draft with its own limit gets the same margin.
2. **Choose what to leave out before writing.** Each part gets its answer and the two or three strongest facts. Drop first: a second proof of the same point, extra scenarios, wish lists for talks, side ideas, repeated caveats. Put missing data in one line. Keep every stake, deadline, total and fallback.
3. **List the material.** Note every person, date, limit, contract term, absence and odd remark, and each belief the user states. Use it, correct it or leave it out on purpose. Work within the user's role and the dates they have fixed.
4. **Rebuild the key figures** from the raw data and compare them with what the plan claims. Test whether the goals fit together inside what is really available, after fixed commitments and known overruns. Show the original figure beside the adjusted one so a reader can check it.
5. **Name the one obstacle and prove it with a sum,** in money and in time. If two things only happen together, call the cause likely and name the quick check that would settle it. Give that check to someone with no stake in the result.
6. **Correct wrong beliefs plainly,** with the strongest figure against them, and grant the part that is true. Test the compromise the user leans towards: would even its smallest version work? Any compromise you offer must pass your own tests too.
7. **Choose, and price the choice.** Compare options by what they return on the scarcest resource. Count only what the decision changes. Then show how far the plan at its fullest would get towards the old targets, and what still blocks the rest.
8. **Give each stop its reason, its cost in sales and profit where it has one, and a checkable test for reopening it.** Do not soften a stop with a place in line or a hint of a date.
9. **Put the steps in date order that works.** A check that could sink the plan comes before terms are agreed, limits before talks, approval before commitment, agreement of the key people before the news. Mark each step that depends on an earlier yes. Finish the largest exposure well before its last date. The owner is the person whose job it is.
10. **Plan for a no.** For each outside yes, and each key number that may not move, name the next action, who takes it and by when. Keeping today's arrangement is often the right fallback; show its sum. If a smaller yes would do, set its level against the next best option, not only against today.

Check before sending:

- **Money and time:** profit is not cash. Test a cash limit at the lowest point, with every cost the plan itself adds. Separate the first, partial year from a full year. Name missing one-off costs. Give the sales or budget base behind every percentage and gap.
- **Invented limits:** a discount, penalty, volume or trigger that you propose needs a sum from this case behind it. Without one, give the cost of each step and say who sets the limit by when.
- **Estimates:** state the assumption, and a weaker case where the decision hangs on it. Capacity or savings the plan may free are a bonus until measured, so do not spend them. Never round up to reach a threshold.
- **Own caveats:** the plan obeys them. Do not commit the whole budget to something unproven. Make a binding promise only after results have held at the promised level, and check that its date fits your own milestones. Set warnings that leave time to act.
- **Text others will read:** it stands alone, with the main limit, the first-year result, the biggest risk and the decision needed, as far as they concern that reader. It says what stops and why, and its facts match the rest. Leave out any assurance about jobs, duties, prices or dates that the user has not confirmed, and say openly what is undecided. A note beside the draft does not cure an unsafe line in it.

## Scoring

**Goal: 10/10.** Score strategies, plans, and strategy documents by walking the eight rows of the Quick Diagnostic and counting how many pass. The bands below name what each tier looks like; the row count keeps the rating reproducible run to run.

- **9-10 (8 rows pass):** Complete kernel — honest diagnosis, choiceful guiding policy, coordinated resource-backed actions — aimed at a pivot point, with an explicit list of what will not be done
- **7-8 (6-7 pass):** Kernel present but one element weak: thin diagnosis, a policy that rules little out, or actions not yet coordinated and funded
- **5-6 (4-5 pass):** The challenge is named, but the plan is a list of independent initiatives and some goals masquerade as strategy
- **3-4 (2-3 pass):** Mostly goals, targets, and vision statements; no diagnosis; fluff in key passages; nothing ruled out
- **0-2 (0-1 pass):** Pure bad strategy — buzzword fluff, dog's-dinner objective lists, denial of the real challenge

When the user asked for a score, a rating or an audit, give the score, say in plain words what failed and name the changes that would fix it. For any other request, use the score to check your own work and leave it out of the reply.

## Framework

### 1. The Kernel of Good Strategy

**Core concept:** Every good strategy shares the same structure: a **diagnosis** that defines and simplifies the critical challenge, a **guiding policy** — the overall approach chosen to overcome the diagnosed obstacles — and **coherent actions**: coordinated, resource-backed steps that carry out the policy. A document missing any of the three is not yet a strategy.

**Why it works:** A diagnosis replaces the overwhelming complexity of reality with a simpler story that highlights what is critical, often by analogy to a known pattern. The guiding policy channels effort by ruling out vast realms of possible action — like guardrails, it directs without dictating every move. Coherent actions turn intent into coordinated force; most plans fail by jumping straight from ambition to a list of independent initiatives.

**Key insights:**
- The diagnosis is the strategy's pivot: Gerstner reframed IBM's 1993 challenge from "mainframes are dying, break the company up" to "our advantage is integrated capability; the obstacle is internal coordination" — and everything downstream changed
- A guiding policy is not a goal or a vision — it is an approach ("ride wave X by concentrating on Y"), and a real one feels like a choice with losers
- If a competitor could paste your guiding policy into their deck unchanged, it is a platitude, not a policy
- Coherent actions reinforce one another — each step makes the others easier — and every one carries an owner, resources, and a date
- A kernel needs no mission, vision, or values preamble; it fits on one page

**Applications:**

| Context | Application | Example |
|---------|-------------|---------|
| Annual planning | Kernel before targets | Diagnosis: week-one churn; policy: fastest time-to-value in segment; actions: onboarding rebuild + roadmap cuts |
| Strategy review | Trace each action to the policy | Initiative serving no policy → cut or re-justify |
| Pitch deck | Kernel slide, not goals slide | "The obstacle, our approach, three coordinated moves" |

**Ethical boundary:** An honest diagnosis names internal causes too — never soften it to protect egos or settle politics.

See [references/kernel.md](references/kernel.md) when you actually draft a kernel — diagnosis craft, guiding-policy formulation, coherent-action design, a fill-in template, and two worked examples with owners and done-tests.

### 2. Detecting Bad Strategy

**Core concept:** Bad strategy is not the absence of strategy — it is its own species with four hallmarks: **fluff** (gibberish masquerading as strategic concepts), **failure to face the challenge**, **mistaking goals for strategy**, and **bad strategic objectives** (dog's-dinner laundry lists or blue-sky impracticalities).

**Why it works:** Naming the hallmarks turns a vague sense that "this deck says nothing" into specific, fixable findings. Bad strategy persists for identifiable reasons — choice is painful, templates are easy, and positive thinking feels like leadership — so detection must hunt for substitutes for choice, not just bad writing.

**Key insights:**
- Fluff test: restate the sentence in plain words — "our fundamental strategy is customer-centric intermediation" collapses to "we are a bank," which says nothing
- If the document never names the obstacle, the strategy cannot be evaluated or improved — International Harvester's 1979 plan never mentioned its toxic labor relations, the actual problem
- "20% growth, 20% margin" is a goal; exhortation to push harder is motivation, not a lever — strategy is the lever
- Dog's dinner: a city plan with 47 "strategies" and 178 action items has no strategy; blue-sky: "become the leading platform" restates the end state and skips the how
- Bad strategy has causes: unwillingness to choose (every real choice creates losers — DEC's consensus produced mush), template-style vision-mission-values planning, and New Thought culture (belief that visualizing success produces it)
- The negation test: if the opposite of a statement is absurd ("we will *not* be customer focused"), the statement carries no information

**Applications:**

| Context | Application | Example |
|---------|-------------|---------|
| Strategy deck audit | Score sections against the four hallmarks | "Vision" slide flagged as fluff; no obstacle named anywhere |
| OKR review | Separate ambitions from mechanisms | "Double signups" kept as goal, paired with an explicit how |
| Board update | Demand the challenge slide | "What we're up against" before "what we'll achieve" |

See [references/bad-strategy.md](references/bad-strategy.md) when auditing a deck or plan — per-hallmark detection checklists, before/after rewrites, why bad strategy proliferates, and a step-by-step deck-audit procedure with a report format.

### 3. Sources of Power

**Core concept:** Good strategy applies strength where it has the greatest effect, drawing on recurring sources of power: **leverage** (anticipation, pivot points, concentration), **proximate objectives** (targets close enough to actually hit), **chain-link systems** (quality matched across links), **design** (premeditated, coordinated configuration), **focus**, and **using advantage** (asymmetries protected by isolating mechanisms).

**Why it works:** Resources are always scarce relative to ambitions. Power comes from asymmetry — knowing something rivals don't, pressing where effort is amplified, or concentrating where they are spread thin. A strategy that names no source of power is hoping effort alone will win, which is matching strength against strength.

**Key insights:**
- Leverage = anticipation × pivot point × concentration: anticipate predictable behavior, find the point where effort is amplified, then commit past the threshold where results become visible
- A proximate objective is one the team can see how to hit; under high ambiguity, choose closer targets — a JPL engineer made Moon-lander design feasible by simply *deciding* a lunar soil model others could build against
- In chain-link systems, performance is capped by the weakest link — investing in strong links is wasted until the weak one is fixed, which is why such systems stay stuck
- A fully matched chain is also the deepest moat: IKEA's in-house design, flat-pack logistics, and warehouse showrooms each fit the others, so copying one link gains a rival nothing
- An advantage matters only at the point of contention: deepen it, broaden it, or strengthen isolating mechanisms (network effects, brand, patents, tacit know-how) that block imitation

**Applications:**

| Context | Application | Example |
|---------|-------------|---------|
| Startup wedge choice | Concentrate past the threshold | One vertical owned end-to-end, not five touched |
| Stalled growth | Chain-link diagnosis | Fix activation (weakest link) before scaling paid acquisition |
| Ambiguous roadmap | Set a proximate objective | "Ten fintech design partners live" not "be the leader" |

**Ethical boundary:** Build isolating mechanisms on delivered value — lock-in engineered purely to trap users eventually isolates you from them.

See [references/sources-of-power.md](references/sources-of-power.md) when choosing where to apply strength — leverage, proximate objectives, chain-link systems, design, focus, and advantage, each with a when-to-use test (unlock test, addressability test, coherence check).

### 4. Riding Dynamics and Fighting Inertia

**Core concept:** Waves of change — technology shifts, deregulation, demographic change — are the attacker's best friend: they redistribute advantage and reset rules the incumbents had mastered. Incumbents are held back by three kinds of inertia (routine, culture, proxy) and by entropy — the unmanaged drift into blur and waste.

**Why it works:** In stable periods incumbents win on scale and accumulated advantage; in transitions their strengths become anchors — they defend legacy margins, rerun obsolete playbooks, and answer to cultures built for the old world. You don't need to predict the future, only to recognize that the present has already changed and act on it before those who can't.

**Key insights:**
- Guideposts for sensing waves: rising fixed costs (force consolidation), deregulation or rule changes, predictable biases (people extrapolate the present), incumbent response (watch them protect old margins), and attractor states (where the industry "should" land given the technology)
- An attractor state disciplines hype: ask "in the end state, who does the work and who gets paid?" — "all data transport becomes IP" correctly guided Cisco's rise
- Inertia by routine yields to new metrics and outside hires; inertia by culture requires simplification and breaking insulated units; inertia by proxy means the incumbent profits from its *customers'* inertia — banks kept paying low deposit rates because depositors were slow to move
- A rival's inertia is an exploitable asymmetry: attack where responding would force them to break their own economics
- Entropy shows up as blurred product lines, drifting prices, and accidental cross-subsidies — weeding it is real strategy work even with no competitor in sight

**Applications:**

| Context | Application | Example |
|---------|-------------|---------|
| Platform shift | Read the guideposts | Model training costs consolidate; value migrates to workflow owners |
| Pricing attack | Exploit margin defense | Usage-based pricing a seat-license incumbent can't match |
| Mature product | Entropy audit | Three overlapping plans collapsed into one clean ladder |

**Ethical boundary:** Ride waves by serving the new need better — never by manufacturing fear about the old one.

See [references/dynamics-inertia.md](references/dynamics-inertia.md) when a market is shifting or an incumbent is stuck — guideposts for spotting waves, diagnosing the three inertia types and entropy, and attacker playbooks for exploiting a rival's inertia.

### 5. Thinking Like a Strategist

**Core concept:** A strategy is a hypothesis about what will work, not a deduction from goals. Work like a scientist — diagnose, formulate, test against evidence, revise — and use deliberate techniques (create-destroy, the virtual panel of experts, a written first-person kernel) to defend judgment against first conclusions and herd opinion.

**Why it works:** The mind grabs the first plausible frame and defends it; groups converge on comfortable consensus. The market is an expensive place to discover you were wrong — cheap, disciplined destruction of your own ideas before commitment buys that learning early.

**Key insights:**
- Treat strategy as a hypothesis and the market as the lab: Howard Schultz's Italian espresso-bar concept survived because he kept revising it against evidence — dropped the opera music, added chairs, offered nonfat milk
- Create-destroy: generate genuinely different alternatives, then attack your own front-runner as hard as you would attack a rival's plan
- Convene a virtual panel of experts: simulate the specific critiques of people whose judgment you respect — borrowed standards beat solo blind spots
- First conclusions are the enemy; before accepting any diagnosis ask "what else could be going on?"
- Keep the kernel written down — a strategy that lives in your head is unfalsifiable — with the list of what you choose *not* to do beside it

**Applications:**

| Context | Application | Example |
|---------|-------------|---------|
| Quarterly review | Re-test the diagnosis | Churn data contradicts it → kernel revised, not defended |
| Big bet | Create-destroy before commit | A second team builds the case against the acquisition |
| Founder discipline | Written kernel + no-list | One page: diagnosis, policy, three actions, five explicit nots |

**Ethical boundary:** Use the virtual panel to find flaws, not to stage imagined authority blessing a foregone conclusion.

See [references/case-studies.md](references/case-studies.md) for fully worked end-to-end examples — a SaaS annual-plan audit, a startup concentration decision, and a vision deck rewritten into a kernel.

## Common Mistakes

| Mistake | Why It Fails | Fix |
|---------|-------------|-----|
| Mistaking goals for strategy | "20% growth" names desire, not the lever that produces it | Write the kernel: diagnosis → policy → coherent actions |
| Skipping the diagnosis | Prescribing before examining; plan solves the wrong problem | One-paragraph diagnosis of the critical challenge first |
| Template planning (vision-mission-values) | Fill-in-the-blank boilerplate substitutes for analysis and choice | Start from the obstacle, not the template |
| Fluff in key passages | Buzzwords hide the absence of thought; nothing is testable | Restate plainly; if it becomes obvious or empty, cut it |
| Refusing to choose | Pleasing every stakeholder concentrates nothing | Name what you will not do; accept that choice creates losers |
| Dog's-dinner objectives | Forty "priorities" means none; resources spread to uselessness | Pick one to three proximate objectives; park the rest |
| Blue-sky objectives | Restates the desired end state; the team cannot see how | Choose targets close enough to actually hit |
| Spreading resources evenly | Below-threshold effort everywhere produces results nowhere | Concentrate on the pivot point until wins are visible |
| Treating strategy as settled truth | Conditions change; a defended diagnosis goes stale | Review as a hypothesis; revise on evidence, on a cadence |

## Quick Diagnostic

| Question | If No | Action |
|----------|-------|--------|
| Does the document name the critical challenge? | Nothing can be evaluated or improved | Write the one-paragraph diagnosis before any goals |
| Is there a guiding policy that rules out whole classes of action? | It is a platitude, not a policy | Add "therefore we will not..." statements, and weigh what each refusal could cost |
| Are actions coordinated and resource-backed? | It is a wish list | Give each action an owner, a date, a reinforcing role, and only the budget its evidence supports |
| Would the strategy be wrong for your nearest competitor? | It is generic fluff | Anchor it in your specific asymmetries and obstacles |
| Is the first objective close enough to actually hit? | Blue-sky target; the team stalls | Set a proximate objective with an owner and a done-test |
| Does the plan exploit a wave, asymmetry, or rival's inertia? | Strength is matched against strength | Find leverage: anticipation, pivot point, concentration |
| Is there an explicit list of what you will not do? | Scope creeps back to everything | Write the no-list next to the action list, one line per item |
| Has anyone tried to destroy this strategy before adopting it? | First conclusions ship untested | Run create-destroy with a virtual panel of experts |

## Further Reading

- [*"Good Strategy Bad Strategy: The Difference and Why It Matters"*](https://www.amazon.com/Good-Strategy-Bad-Strategy-Difference/dp/0307886239?tag=wondelai00-20) by Richard Rumelt
- [*"The Crux: How Leaders Become Strategists"*](https://www.amazon.com/Crux-How-Leaders-Become-Strategists/dp/1541701240?tag=wondelai00-20) by Richard Rumelt
- [*"Playing to Win: How Strategy Really Works"*](https://www.amazon.com/Playing-Win-Strategy-Really-Works/dp/142218739X?tag=wondelai00-20) by A.G. Lafley & Roger L. Martin
- [*"7 Powers: The Foundations of Business Strategy"*](https://www.amazon.com/7-Powers-Foundations-Business-Strategy/dp/0998116319?tag=wondelai00-20) by Hamilton Helmer

## About the Author

**Richard Rumelt** is professor emeritus at UCLA Anderson School of Management and one of the world's most influential thinkers on strategy — McKinsey Quarterly dubbed him "the strategist's strategist," and The Economist named him among the 25 most influential living management thinkers. He distilled four decades of research and consulting into *Good Strategy Bad Strategy* (2011) and *The Crux* (2022).

Licence notice for good-strategy-bad-strategy:
MIT License

Copyright (c) 2025 Wondel.ai sp. z o.o.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
