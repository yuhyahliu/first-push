# Cross-team work (product manager)
Getting several teams to finish one thing together.

## Learn from these three
- to-tickets: Cuts a plan into thin slices that each work end to end, and writes on each one what blocks it
  Its whole text stands below. By mattpocock, MIT, https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/to-tickets/SKILL.md
- traction-eos: One name per job, done or not done, and a weekly meeting that gives most minutes to the biggest problem
  Its whole text stands below. By wondelai, MIT, https://github.com/wondelai/skills/blob/HEAD/traction-eos/SKILL.md
- status-report-pipeline: Nobody is chased: a team that sends nothing shows up in the report as 'no update submitted'
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/status-report-pipeline/SKILL.md

## How a very good one is made
1. Cut the plan into slices a person can see working, never one slice per department
2. Write under each slice which others must finish first; those with none start today
3. Set each date by the earliest thing that relies on it, then check the owner's free hours
4. Collect four lines per team by Thursday in one place: state, change, ask, next
5. Use the weekly meeting for blocked items: find the cause, decide, name who does what by when

## Rules
- Every task has exactly one person's name, a date, and a 'done when' you can answer yes or no
- Every task lists what blocks it, or says 'none, can start now'
- Teams on track share one line; only teams in trouble get their own lines, each with an ask
- For each handover, the hours of the person taking the work were checked too

## Never
- Giving a task to two people or to 'the team', so that nobody really owns it
- Chasing late updates by hand, which teaches teams that the deadline is not real

## What comes out
One paragraph on what this week means, a table of risks and asks, the task list in order with owner, date and blocked by, one line for teams on track, links to the raw updates


=== WHOLE TEXT: to-tickets ===
From mattpocock/skills. mattpocock/skills, MIT. Copyright (c) 2026 Matt Pocock. Unchanged copy, read on 2026-12-30 at https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/to-tickets/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: to-tickets
description: Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tracker (edges as text in one file per ticket locally, or native blocking links on a real tracker).
disable-model-invocation: true
---

# To Tickets

Break a plan, spec, or conversation into a set of **tickets**: tracer-bullet vertical slices, each declaring the tickets that **block** it.

The issue tracker and triage label vocabulary should have been provided to you. If not, tell the user to run `/setup-matt-pocock-skills`.

## Process

### 1. Gather context

Work from whatever is already in the conversation context. If the user passes a reference (a spec path, an issue number or URL) as an argument, fetch it and read its full body and comments.

### 2. Explore the codebase (optional)

If you have not already explored the codebase, do so to understand the current state of the code. Ticket titles and descriptions should use the project's domain glossary vocabulary, and respect ADRs in the area you're touching.

Look for opportunities to prefactor the code to make the implementation easier. "Make the change easy, then make the easy change."

### 3. Draft vertical slices

Break the work into **tracer bullet** tickets.

<vertical-slice-rules>

- Each slice cuts a narrow but COMPLETE path through every layer (schema, API, UI, tests): vertical, NOT a horizontal slice of one layer
- A completed slice is demoable or verifiable on its own
- Each slice is sized to fit in a single fresh context window
- Any prefactoring should be done first

</vertical-slice-rules>

Give each ticket its **blocking edges**: the other tickets that must complete before it can start. A ticket with no blockers can start immediately.

**Wide refactors are the exception to vertical slicing.** A **wide refactor** is one mechanical change (rename a column, retype a shared symbol) whose **blast radius** fans across the whole codebase, so a single edit breaks thousands of call sites at once and no vertical slice can land green. Don't force it into a tracer bullet; sequence it as **expand–contract**. First expand: add the new form beside the old so nothing breaks. Then migrate the call sites over in batches sized by blast radius (per package, per directory), each batch its own ticket blocked by the expand, keeping CI green batch to batch because the old form still exists. Finally contract: delete the old form once no caller remains, in a ticket blocked by every migrate batch. When even the batches can't stay green alone, keep the sequence but let them share an integration branch that all block a final integrate-and-verify ticket; green is promised only there.

### 4. Quiz the user

Present the proposed breakdown as a numbered list. For each ticket, show:

- **Title**: short descriptive name
- **Blocked by**: which other tickets (if any) must complete first
- **What it delivers**: the end-to-end behaviour this ticket makes work

Ask the user:

- Does the granularity feel right? (too coarse / too fine)
- Are the blocking edges correct: does each ticket only depend on tickets that genuinely gate it?
- Should any tickets be merged or split further?

Iterate until the user approves the breakdown.

### 5. Publish the tickets to the configured tracker

Publish the approved tickets. **How** depends on the tracker `/setup-matt-pocock-skills` configured; the tickets are the same either way, only the shape of the blocking edges changes:

- **Local files** → write one file per ticket under `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01` in dependency order (blockers first). Each file's "Blocked by" lists the numbers/titles it depends on. Use the per-ticket file template below: one ticket per file, never a single combined file.
- **A real issue tracker (GitHub, Linear, …)** → publish one issue per ticket in dependency order (blockers first) so each ticket's blocking edges can reference real identifiers. Use the platform's native blocking relationship where it has one; otherwise set each ticket's "Blocked by" to the blocking issues. If the source was an existing issue, make each ticket its sub-issue (tracker doc's operation). Apply the `ready-for-agent` triage label unless instructed otherwise; the tickets are agent-grabbable by construction.

Work the **frontier**: any ticket whose blockers are all done. For a purely linear chain that means top to bottom.

Do NOT close or modify any parent issue.

<local-ticket-template>

# <NN>: <Ticket title>

**What to build:** the end-to-end behaviour this ticket makes work, from the user's perspective, not a layer-by-layer implementation list.

**Blocked by:** the numbers/titles of the tickets that gate this one, or "None (can start immediately)".

**Status:** ready-for-agent

- [ ] Acceptance criterion 1
- [ ] Acceptance criterion 2

</local-ticket-template>

<issue-template>

## Parent (optional)

The parent issue's title followed by its reference on the tracker.

## What to build

The end-to-end behaviour this ticket makes work, from the user's perspective, not layer-by-layer implementation.

## Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2

## Blocked by

- A reference to each blocking ticket, or "None (can start immediately)". Omit this section when blockers were set as native edges.

</issue-template>

In either form, avoid specific file paths or code snippets: they go stale fast. Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.

Licence notice for to-tickets:
MIT License

Copyright (c) 2026 Matt Pocock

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


=== WHOLE TEXT: traction-eos ===
From wondelai/skills. wondelai/skills, MIT. Copyright (c) 2025 Wondel.ai sp. z o.o.. Unchanged copy, read on 2027-01-01 at https://github.com/wondelai/skills/blob/HEAD/traction-eos/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: traction-eos
description: 'Load before you set quarterly company goals, run a weekly leadership meeting, decide who owns what or build a scorecard, even when the user supplies all the facts. Use for "our business is chaotic" or "the same problems keep coming back". To manage one team: high-output-management.'
license: MIT
metadata:
  author: wondelai
  version: "1.6.1"
---

# Entrepreneurial Operating System (EOS)

A complete system for running a business with six key components. Designed for entrepreneurial companies ($2M-$50M revenue, 10-250 employees) that want to align vision and execution.

## Core Principle

**Most businesses suffer from the same core issues: people, vision, traction.** Great vision without traction is hallucination; traction without vision is aimless. EOS connects the two through a practical weekly operating rhythm that strengthens the Six Key Components of any organization.

## Working a Case

Do this work before you write. The reply carries only what changes a decision, in the user's own words and in the order they asked. Explain what a tool is if you name it.

1. **Set the length.** If there is a limit, plan the whole reply at about 85% of it, tables and drafted messages included. You can't count while you write, and drafts run over. Give each question a share of the words, cap the rows of each table, and drop the weakest points now. Keep the sums the user asked to see. Say each fact once.
2. **List every person, date, absence, promise, contract term and odd remark.** Use or answer each one. Ask what unfinished work from the last period still takes hours, and have it closed or counted.
3. **Test the user's beliefs against their own figures.** Redo their totals. Say plainly what is wrong, including the user's own part in it. If the reply will be passed on as it is, write it for all its readers and refer to the user by name.
4. **Follow the work from hand to hand and count at each step.** Find the step where it drops out and who owns that step. Reconcile any backlog: opening, plus in, minus out. Compare the failure rate with and without the suspected cause, using every case and not only the latest. Two things that changed together are a likely cause, not a proven one. Name the cases it doesn't explain, and the quick check that could prove you wrong.
5. **Put one name on each job.** Every task the user listed needs a place, small ones too. People who depend on each other all day report to the same person. Name who settles daily disputes from day one, and a deputy for any step that stops when one person is away.
6. **Check hours on both sides of a handover.** Show before and after for the person who gives work and the person who takes it. If the taker is already full, say what they drop and when the user will check. Leave slack below any personal limit. If a hire would leave a current leader with a half-empty week, question the hire. Cost any cover for absences before that money is spent elsewhere.
7. **Set each finish date by what relies on it.** For every priority, ask what else starts, changes or falls due that needs it in place. It must finish before the earliest of those. If hours are short, free hours, start sooner or drop another priority. Don't let the date slide past the work that needs it. A workaround is the fallback, never the plan. Finished means in everyday use or delivered, not tested.
8. **Then check the hours up to that date, not only for the quarter.** Take off leave and other work due in the same stretch. Keep the user's own hours in the main table, with the subtraction for time away. Put any help in one line below it, and only from someone who can really do the task. Hours that move leave one person and land on another, so the total stays the same. Give each item one date. Mention the last possible date once, where missing it does harm.
9. **Work targets back from the goal** through lead times and closed weeks, and show the sum behind each rate. Show where the user should be today and where they are. Then test the average: if early weeks can't reach it, say what later weeks must do, and set targets that agree with that. A backlog target must cover the lead time. If a target is met only because a falling number hasn't fallen far enough yet, say so.
10. **Keep money honest.** Separate what lands in this period from the full-year figure, and this year's cost from next year's. Mark every assumed figure as assumed. For any new spending, fallbacks included, show what it must bring in to pay back.
11. **Make one call and write it as a rule people can follow.** Say who decides, the single route, who confirms it is done and to whom, and the last moment for it. The user follows it too. A rule to be read aloud gets about eight short sentences. Put cover, shortages and work already under way beside it or in the actions.
12. **Plan for no.** Say what to do if someone refuses, a date slips or a number doesn't move. Give a figure, a date and the next step. The trigger must fire while the limit or goal can still be kept, not after repeated misses. Add people or capacity only when demand exceeds what the present team can do. Check that the fallback is allowed by contract and doesn't harm someone else.

Before sending, check:
- Each action has one name, a date inside the period asked for, and a "done when" that anyone can answer yes or no.
- Each scorecard number belongs to the person who can move it, has a fixed closing time, and doesn't reward one person for another's bad week.
- Each meeting plan adds up, fits the time the key people are present, and gives most minutes to the biggest problem.
- Words the user will say or send cover the hardest point and what is not going to happen. They claim only what the facts show and promise only what is agreed. An answer is promised only for a date when the facts it needs will be known.
- Scripts, tables, targets and triggers give the same dates, hours and sums. The recommendation respects your own caveats, and each figure and each "who said what" matches the source.

## Scoring

**Goal: 10/10.** Score the business by how many of the six Quick Diagnostic rows pass (each component is either in place or not), mapped to the bands below. Bands: **9-10** = all six diagnostic rows pass and rocks consistently hit 80%+ completion; **7-8** = five rows pass, one component weak; **5-6** = three to four rows pass; **3-4** = one to two rows pass; **<=2** = no operating rhythm in place. When the user asked for a score, a rating or an audit, state the current score, the failing diagnostic rows, and the next action for each, in plain words. For any other request, use the score to check your own work.

## The Six Key Components

```
Vision → People → Data → Issues → Process → Traction
```

### 1. Vision Component

**Question:** Does everyone in the organization know where you're going and how you plan to get there?

**Tool: Vision/Traction Organizer (V/TO)** — answers eight questions on two pages:

| Question | What It Defines | Example |
|----------|----------------|---------|
| **Core Values** | 3-7 non-negotiable beliefs | "Own it", "Do the right thing", "Grow or die" |
| **Core Focus** | Purpose/cause/passion + niche | "Simplify small business" + "Cloud accounting" |
| **10-Year Target** | Big, hairy, audacious goal | "$100M revenue" or "10,000 customers" |
| **Marketing Strategy** | Target market, 3 uniques, proven process, guarantee | Who you serve, why you're different |
| **3-Year Picture** | What the company looks like in 3 years | Revenue, profit, headcount, key metrics |
| **1-Year Plan** | Revenue, profit, measurables, goals | Specific targets for this year |
| **Quarterly Rocks** | 3-7 priorities for this quarter | Most important things in 90 days |
| **Issues List** | All unresolved obstacles | Problems, ideas, opportunities |

**Process:** Leadership completes the V/TO together (2-day off-site), shares it with the entire organization, reviews quarterly, updates annually.

See [references/vto.md](references/vto.md) when filling in the V/TO — the eight-question template and the off-site exercise sequence.

### 2. People Component

**Question:** Do you have the right people in the right seats?

**Tool: Accountability Chart** — not an org chart; it defines the structure and who owns what.

```
Visionary ←→ Integrator
              ├── Sales/Marketing
              ├── Operations
              └── Finance
```

- **Visionary:** Big ideas, culture, key relationships, creative problem solving
- **Integrator:** Runs the business day-to-day, manages the team, executes the vision. This is a seat to fill, not automatically a new hire
- **Rule:** One person per seat — shared accountability is no accountability

**Tool: People Analyzer** — evaluate every person on two dimensions:

1. **Right Person (core values fit):** Rate +, +/-, or - on each core value. The leadership team sets The Bar first; the usual one for five values is at least three "+", at most two "+/-", and no "-". Below it: coach with a deadline, then decide.
2. **Right Seat (GWC):** **G**ets it (understands the role), **W**ants it (genuinely), **C**apacity (mental, physical, emotional). Must be "yes" on all three.

**People decisions:**
- Right person, right seat → keep and invest in
- Right person, wrong seat → move to the right seat
- Wrong person, right seat → coach or exit (hardest call)
- Wrong person, wrong seat → exit immediately

See [references/people.md](references/people.md) when building the accountability chart or running People Analyzer — templates plus GWC scoring guidance.

### 3. Data Component

**Question:** Are you managing based on objective data, or subjective opinions?

**Tool: Scorecard** — a weekly report card of 5-15 numbers that tell you how the business is doing. Weekly data spots problems 2-4 weeks earlier than monthly and replaces gut-feel management with accountability.

**Scorecard rules:**
- Mostly activity-based metrics (leading, about 70%), plus a few results (lagging) such as revenue and cash
- Weekly numbers — monthly is too slow to react
- Every number has an owner and a goal
- Red/green: on track or off track

**Example:**

| Metric | Owner | Goal | W1 | W2 | W3 | W4 |
|--------|-------|------|----|----|----|----|
| Revenue | Sales Lead | $50K/wk | ✓ | ✓ | ✗ | ✓ |
| New Leads | Marketing | 100/wk | ✓ | ✗ | ✓ | ✓ |
| Cash Balance | Finance | >$200K | ✓ | ✓ | ✓ | ✓ |

**Metric selection:** If you had to go on vacation for 4 weeks, what 5-15 numbers would tell you how the business is doing?

See [references/data.md](references/data.md) when building the scorecard — templates plus how to pick leading-indicator metrics.

### 4. Issues Component

**Question:** Are you identifying, discussing, and solving issues quickly?

**Tool: Issues Solving Track (IDS)** — **I**dentify → **D**iscuss → **S**olve:

1. **Identify:** Ask "Why?" until you reach the root cause (not the symptom); state the issue in one sentence
2. **Discuss:** Everyone gets input (not equal time); stop tangents; one issue at a time, time-boxed 5-15 minutes
3. **Solve:** Make the decision, assign action items (who + what + when), move on

**Three types of issues:**

| Type | Examples | Action |
|------|----------|--------|
| **Problems** | Customer churn, team conflict, outage | IDS → solve |
| **Ideas** | New feature, process change, opportunity | IDS → decide (yes/no/later) |
| **Obstacles** | Blocked rock, resource constraint | IDS → remove or escalate |

**Issues list rules:** Anyone can add issues; prioritize most important first; unsolved issues carry forward — not everything gets solved each meeting.

**Common IDS failures:** discussing symptoms instead of root cause, rehashing the same issue weekly, ending without clear action items.

See [references/issues.md](references/issues.md) when facilitating IDS — a Five Whys worked example and tangent-control tactics.

### 5. Process Component

**Question:** Have you documented and consistently followed your core processes?

**Tool: Core Process Documentation** — the 20/80 rule: document every core process, but only the 20% of steps that produce 80% of the result.

**Core processes to identify:** HR (hiring, onboarding, reviews), sales (lead → close), operations (delivery, fulfillment), customer service (support → resolution), finance (invoicing, collections).

**Documentation format:** Name the process, list 5-20 major steps with just enough detail (not a 50-page manual), make it visual where possible.

**Example: Sales Process "The Closer"**
1. Qualify lead (BANT: Budget, Authority, Need, Timeline)
2. Discovery call (30 min, question guide)
3. Demo (customized to their pain points)
4. Proposal (within 24 hours)
5. Follow up (3 touches in 7 days)
6. Close or disqualify

**Followed By All (FBA):** Document it, train on it, measure compliance, update quarterly.

See [references/process.md](references/process.md) when documenting a core process — full templates and a worked HR/sales/ops example.

### 6. Traction Component

**Question:** Are you executing on your vision every day?

#### Rocks (Quarterly Priorities)

The 3-7 most important things to accomplish in the next 90 days. Ninety days is long enough to achieve something meaningful, short enough to maintain urgency.

**Rock-setting process:**
1. Review the V/TO (vision, 3-year, 1-year)
2. Brainstorm what must get done this quarter to stay on track
3. Narrow to 3-7 company rocks, one owner each, and fewer if the owners' hours don't cover them
4. Each leader adds individual rocks only from the hours left, with company rocks counted in their own 3-7
5. Share with the organization and track weekly

**SMART rocks:** Specific ("Launch new pricing page", not "improve pricing"), Measurable (clear completion criteria), Achievable in 90 days, Realistic given resources, Time-bound (due by the end of the quarter, and before anything that relies on it).

**Rock scoring:** Done = in use or delivered (no partial credit); not done = carried forward or dropped. Target 80%+ completion. Beware rocks that are just "business as usual" — they don't move the needle.

See [references/rocks.md](references/rocks.md) when setting quarterly rocks — the binary done-test, the nine-row mistakes table, and a mid-quarter check-in.

#### Level 10 Meeting (Weekly Leadership Meeting)

**The most important meeting in EOS.** Every week, same day, same time, same agenda — 90 minutes, never longer.

| Time | Section | Purpose |
|------|---------|---------|
| 5 min | **Segue** | Good news, personal and professional |
| 5 min | **Scorecard** | Review weekly numbers |
| 5 min | **Rock Review** | On track / off track per rock |
| 5 min | **Headlines** | Customer/employee quick updates |
| 5 min | **To-Do List** | Last week's to-dos: done or not done |
| 60 min | **IDS** | Identify, Discuss, Solve issues |
| 5 min | **Conclude** | Recap to-dos, rate meeting 1-10 |

**Rules:**
- Starts and ends on time — protecting the rhythm is what makes it work
- No phones/laptops (except the agenda) — IDS needs full attention
- IDS gets 60 of 90 minutes — solving issues is the point, updates are not
- Rate the meeting 1-10 at the end (hence "Level 10"); below 8 means discuss what to improve
- To-dos are 7-day action items with an owner; done = 100% complete; target 90%+ completion

See [references/level-10.md](references/level-10.md) when running or fixing a Level 10 — facilitation script and how to interpret the meeting rating.

## EOS Implementation Timeline

Typical rollout: 2 years to full implementation.

| Phase | Timeline | Focus |
|-------|----------|-------|
| **Focus Day** | Day 1 (8 hours) | Accountability chart, rocks, scorecard, Level 10 |
| **Vision Building Day 1** | Month 1 | V/TO: core values, core focus, 10-year target |
| **Vision Building Day 2** | Month 2 | V/TO: marketing strategy, 3-year, 1-year, rocks |
| **Quarterly Sessions** | Every 90 days | Review rocks, set new rocks, IDS major issues |
| **Annual Planning** | Yearly | Full V/TO review, 1-year plan, Q1 rocks |

**Self-implementation** (read the book, follow the tools — free, slower) vs. **EOS Implementer** (certified facilitator — faster, expensive).

See [references/implementation.md](references/implementation.md) when planning the rollout — phase-by-phase sequencing and the self-vs-Implementer decision. For illustrative rollouts by company type (SaaS, consulting, manufacturing, agency, healthcare), see [references/case-studies.md](references/case-studies.md) — models to follow, not evidence to cite.

## Organizational Checkup

Rate the company 1-5 on each statement:

| Component | Statement | Score (1-5) |
|-----------|-----------|-------------|
| **Vision** | Leadership team agrees on where we're going and how to get there | |
| **People** | We have the right people in the right seats | |
| **Data** | We manage from a weekly scorecard of 5-15 numbers | |
| **Issues** | We solve issues quickly and permanently | |
| **Process** | Core processes are documented and followed by all | |
| **Traction** | We set and achieve 90-day priorities (rocks) | |

**Scoring:** 25-30 strong (fine-tune) | 20-24 good (close gaps) | 15-19 average (significant work) | below 15 weak (consider an EOS Implementer).

## Common Mistakes

| Mistake | Why It Fails | Fix |
|---------|-------------|------|
| **Skipping Level 10s** | Weekly rhythm lost, issues pile up | Protect the meeting, never cancel |
| **No scorecard** | Managing by gut, constant surprises | Choose 5-15 weekly numbers |
| **Wrong people kept** | Drags the entire team down | People Analyzer, make the tough calls |
| **V/TO not shared** | Team doesn't know the vision | Share with the entire company |

For rock-specific mistakes (too many, too vague, business-as-usual, mid-quarter changes), see [references/rocks.md](references/rocks.md) — full nine-row table with fixes.

## Quick Diagnostic

| Question | If No | Action |
|----------|-------|--------|
| Does leadership agree on vision? | Misalignment | Complete the V/TO together |
| Right people in right seats? | Performance issues | People Analyzer on all seats |
| Managing from data weekly? | Reactive management | Build a weekly scorecard |
| Issues solved permanently? | Same problems repeat | IDS in Level 10s |
| Core processes documented? | Inconsistency | Document the top 5 processes |
| 90-day priorities set and tracked? | No traction | Set quarterly rocks |

## Further Reading

*Disclosure by the publisher, Wondel.ai: the Amazon links below are paid links. As an Amazon Associate I earn from qualifying purchases. When you give one to the user, say that it is a paid link.*

For the complete system:

- [*"Traction: Get a Grip on Your Business"*](https://www.amazon.com/Traction-Get-Grip-Your-Business/dp/1936661837?tag=wondelai00-20) by Gino Wickman
- [*"Get a Grip"*](https://www.amazon.com/Get-Grip-Entrepreneurial-Fable-Business/dp/1939529824?tag=wondelai00-20) by Gino Wickman & Mike Paton (EOS as a business fable)
- [*"Rocket Fuel"*](https://www.amazon.com/Rocket-Fuel-Essential-Combination-Business/dp/1941631150?tag=wondelai00-20) by Gino Wickman & Mark C. Winters (Visionary + Integrator relationship)

## About the Author

**Gino Wickman** is the creator of EOS and founder of EOS Worldwide, a community of certified Implementers. *Traction* has sold over 2 million copies, and EOS is used by more than 250,000 companies worldwide. His work focuses on the practical tools entrepreneurial leadership teams need to get real traction.

Licence notice for traction-eos:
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


=== WHOLE TEXT: status-report-pipeline ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2027-01-01 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/status-report-pipeline/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: status-report-pipeline
description: "Build the pipeline that turns team updates into the rollup report without the Friday scramble — the collection format that aggregates cleanly, the altitude translation (team detail → leadership signal), and the automation-lite assembly that takes minutes. Use when asked I compile status from five teams every week, streamline our reporting chain, my Friday is spent chasing updates, or make the rollup write itself. Produces the collection design, the translation rules, the assembly routine, and the chase-elimination mechanics."
---

# Status Report Pipeline Skill

Somewhere in every org, a person spends Friday chasing five sub-team updates, translating them into one rollup, and reformatting everything because each team reports differently. The pipeline fixes the three leaks: *collection* (one shared format — [async-update-format](../async-update-format/SKILL.md) shape — due Thursday, in a place the assembler can harvest), *translation* (explicit altitude rules for what leadership needs: risks, asks, deltas — not activity), and *assembly* (a standing skeleton where harvested content drops into place in minutes). The chase disappears because the deadline-and-default replaces the reminder treadmill.

## What This Skill Produces

- **The collection design** — the input format, the due-time, the single harvest location, and the missing-update default
- **The translation rules** — what ascends (risks, asks, notable deltas), what compresses (the green wall), what never ascends (activity logs)
- **The assembly routine** — the rollup skeleton + the minutes-long Friday routine that fills it
- **The chase elimination** — the deadline norm, the visible-default mechanic, and the escalation that isn't the assembler's job

## Required Inputs

Ask for these if not provided:
- **The chain's shape** — how many inputs, from whom, to whom, at what cadence; and the current pain minutes (the before-number the pipeline gets judged against)
- **What the audience actually reads** — ask them, or read the replies: which sections get questions? The rollup optimizes for the read parts and compresses the skipped ones
- **The inputs' current state** — five formats? Prose emails? The collection format converges them, and the contributors need the *why* (less rework for everyone, including them)
- **The authority backdrop** — can the assembler set a deadline with teeth, or does the default-mechanic have to do the enforcement alone?

## Framework: The Pipeline Rules

1. **One input format, harvestable location:** contributors post the four-line update (state/delta/asks/next) in the standing doc or channel thread by Thursday EOD — same structure, same place, every week. The format convergence is 60% of the assembly savings; the harvest location is the other 40% (no inbox spelunking).
2. **The missing-update default has teeth without drama:** absent updates appear in the rollup as "Team X: no update submitted" — visible, neutral, and self-correcting within two cycles, because the accountability transfers from the assembler's chasing to the contributor's silence. The assembler chases nobody; the default does the walking.
3. **Translation is altitude, not summary:** leadership reads for *risks, asks, and deltas-that-matter* — the translation rules: every 🔴/🟡 ascends with its ask · notable deltas ascend as one-liners · the green routine compresses to "on track: teams A, C, D" (the green wall is one line, not five sections). Activity never ascends; the [plain-language-rewrite](../plain-language-rewrite/SKILL.md) fidelity rule applies to state and numbers.
4. **The skeleton is standing:** the rollup's structure never changes week to week (top: the one-paragraph read · risks & asks table · deltas · the green line · appendix links to the raw updates) — so assembly is harvest-and-place, not compose. Target: under 20 minutes, measured.
5. **The pipeline is honest about what it can't automate:** the assembler's real value-add is the *synthesis sentence* — the one-paragraph "what this week means" that no format produces automatically. The pipeline exists to buy that sentence time by deleting the mechanical 90%.

## Output Format

# Status Pipeline: [inputs] → [audience], [cadence]

## Collection
[The four-line input format · due: [time] · harvest location · the no-update default line]

## Translation Rules
[Ascends: 🔴🟡 + asks + notable deltas · compresses: the green line · never: activity · fidelity note on numbers]

## The Skeleton + Routine
[The standing rollup structure · the harvest-and-place steps · the synthesis sentence last · target minutes]

## Chase Elimination
[The default mechanic · the two-cycle self-correction expectation · escalation belongs to (role), not the assembler]

## Quality Checks

- [ ] Inputs share one format in one harvestable place with a due-time
- [ ] Missing updates surface visibly instead of triggering chases
- [ ] Translation rules are altitude-based, with the green wall compressed
- [ ] The skeleton is standing and assembly is timed under target
- [ ] The synthesis sentence survived as the human's job

## Anti-Patterns

- [ ] Do not chase — the visible default is the enforcement; chasing trains everyone that deadlines are suggestions
- [ ] Do not forward five formats upward — convergence at collection or chaos at assembly
- [ ] Do not ascend the green wall — leadership reads exceptions; routine is one line
- [ ] Do not summarize activity into the rollup — deltas and risks; the diary stays below
- [ ] Do not automate away the synthesis — the paragraph is the report; the pipeline just clears its runway

## Example Trigger Phrases

- "I compile status from five teams every week."
- "Streamline our reporting chain."
- "My Friday is spent chasing updates."
- "Make the rollup write itself."

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/status-report-pipeline.html

Licence notice for status-report-pipeline:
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
