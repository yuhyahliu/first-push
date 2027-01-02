# Roadmap and strategy (product manager)
Deciding what gets built, in what order, and why.

## Learn from these three
- roadmap-update: Sorts work into Now, Next and Later, and asks 'what comes off?' each time something is added
  Its whole text stands below. By anthropics, Apache-2.0, https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/product-management/skills/roadmap-update/SKILL.md
- backlog-triage: Merges duplicate requests and counts who asked, then promotes, parks with a date, or declines
  Its whole text stands below. By rampstackco, MIT, https://github.com/rampstackco/claude-skills/blob/HEAD/skills/backlog-triage/SKILL.md
- roadmap-planning: Starts from 3 to 5 outcomes, plans with 60 to 70% of people's time, and writes a 'Not now' list
  Its whole text stands below. By rampstackco, MIT, https://github.com/rampstackco/claude-skills/blob/HEAD/skills/roadmap-planning/SKILL.md

## How a very good one is made
1. Write 3 to 5 outcomes for the period before you look at any feature idea
2. Merge requests that mean the same, keep the oldest, and add up how many people asked
3. Score by reach, impact, confidence and effort, and note where each input came from
4. Map what must come first, then fill only 60 to 70% of the builders' time
5. Write the 'Not now' list: what was cut, why, and what would bring it back

## Rules
- Every item sits under one outcome; items that fit none are flagged or cut
- Every score shows its inputs; an item with a missing input says 'unscored'
- Every parked item has a reason and a review date, every declined one a reason
- Only 'Now' items carry firm dates; 'Later' items show a direction, no date

## Never
- Moving an item up because a big customer or a boss pushed, with no inputs written down
- Adding new work without naming what moves out to make room for it

## What comes out
Outcomes with one metric each, then a Now / Next / Later table (item, outcome, size, owner, needs first), the capacity sum, the 'Not now' list with reasons, and what changed since last time


=== WHOLE TEXT: roadmap-update ===
From anthropics/knowledge-work-plugins. anthropics/knowledge-work-plugins, Apache-2.0. Unchanged copy, read on 2026-12-30 at https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/product-management/skills/roadmap-update/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: roadmap-update
description: Update, create, or reprioritize your product roadmap. Use when adding a new initiative and deciding what moves to make room, shifting priorities after new information comes in, moving timelines due to a dependency slip, or building a Now/Next/Later view from scratch.
argument-hint: "<update description>"
---

# Roadmap Update

> If you see unfamiliar placeholders or need to check which tools are connected, see [CONNECTORS.md](../../CONNECTORS.md).

Update, create, or reprioritize a product roadmap.

## Usage

```
/roadmap-update $ARGUMENTS
```

## Workflow

### 1. Understand Current State

If **~~project tracker** is connected:
- Pull current roadmap items with their statuses, assignees, and dates
- Identify items that are overdue, at risk, or recently completed
- Surface any items without clear owners or dates

If no project management tool is connected:
- Ask the user to describe their current roadmap or paste/upload it
- Accept any format: list, table, spreadsheet, screenshot, or prose description

### 2. Determine the Operation

Ask what the user wants to do:

**Add item**: New feature, initiative, or work item to the roadmap
- Gather: name, description, priority, estimated effort, target timeframe, owner, dependencies
- Suggest where it fits based on current priorities and capacity

**Update status**: Change status of existing items
- Options: not started, in progress, at risk, blocked, completed, cut
- For "at risk" or "blocked": ask for the blocker and mitigation plan

**Reprioritize**: Change the order or priority of items
- Ask what changed (new information, strategy shift, resource change, customer feedback)
- Apply a prioritization framework if helpful — see **Prioritization Frameworks** below for RICE, MoSCoW, ICE, and value-vs-effort
- Show before/after comparison

**Move timeline**: Shift dates for items
- Ask why (scope change, dependency slip, resource constraint)
- Identify downstream impacts on dependent items
- Flag items that move past hard deadlines

**Create new roadmap**: Build a roadmap from scratch
- Ask about timeframe (quarter, half, year)
- Ask about format preference (Now/Next/Later, quarterly columns, OKR-aligned) — see **Roadmap Frameworks** below
- Gather the list of initiatives to include

### 3. Generate Roadmap Summary

Produce a roadmap view with:

#### Status Overview
Quick summary: X items in progress, Y completed this period, Z at risk.

#### Roadmap Items
For each item, show:
- Name and one-line description
- Status indicator (on track / at risk / blocked / completed / not started)
- Target timeframe or date
- Owner
- Key dependencies

Group items by:
- Timeframe (Now / Next / Later) or quarter, depending on format
- Or by theme/goal if the user prefers

#### Risks and Dependencies
- Items that are blocked or at risk, with details
- Cross-team dependencies and their status
- Items approaching hard deadlines

#### Changes This Update
If this is an update to an existing roadmap, summarize what changed:
- Items added, removed, or reprioritized
- Timeline shifts
- Status changes

### 4. Follow Up

After generating the roadmap:
- Offer to format for a specific audience (executive summary, engineering detail, customer-facing)
- Offer to draft communication about roadmap changes
- If project management tool is connected, offer to update ticket statuses

## Roadmap Frameworks

### Now / Next / Later
The simplest and often most effective roadmap format:

- **Now** (current sprint/month): Committed work. High confidence in scope and timeline. These are the things the team is actively building.
- **Next** (next 1-3 months): Planned work. Good confidence in what, less confidence in exactly when. Scoped and prioritized but not yet started.
- **Later** (3-6+ months): Directional. These are strategic bets and opportunities we intend to pursue, but scope and timing are flexible.

When to use: Most teams, most of the time. Especially good for communicating externally or to leadership because it avoids false precision on dates.

### Quarterly Themes
Organize the roadmap around 2-3 themes per quarter:

- Each theme represents a strategic area of investment (e.g., "Enterprise readiness", "Activation improvements", "Platform extensibility")
- Under each theme, list the specific initiatives planned
- Themes should map to company or team OKRs
- This format makes it easy to explain WHY you are building what you are building

When to use: When you need to show strategic alignment. Good for planning meetings and executive communication.

### OKR-Aligned Roadmap
Map roadmap items directly to Objectives and Key Results:

- Start with the team's OKRs for the period
- Under each Key Result, list the initiatives that will move that metric
- Include the expected impact of each initiative on the Key Result
- This creates clear accountability between what you build and what you measure

When to use: Organizations that run on OKRs. Good for ensuring every initiative has a clear "why" tied to measurable outcomes.

### Timeline / Gantt View
Calendar-based view with items on a timeline:

- Shows start dates, end dates, and durations
- Visualizes parallelism and sequencing
- Good for identifying resource conflicts
- Shows dependencies between items

When to use: Execution planning with engineering. Identifying scheduling conflicts. NOT good for communicating externally (creates false precision expectations).

## Prioritization Frameworks

### RICE Score
Score each initiative on four dimensions, then calculate RICE = (Reach x Impact x Confidence) / Effort

- **Reach**: How many users/customers will this affect in a given time period? Use concrete numbers (e.g., "500 users per quarter").
- **Impact**: How much will this move the needle for each person reached? Score on a scale: 3 = massive, 2 = high, 1 = medium, 0.5 = low, 0.25 = minimal.
- **Confidence**: How confident are we in the reach and impact estimates? 100% = high confidence (backed by data), 80% = medium (some evidence), 50% = low (gut feel).
- **Effort**: How many person-months of work? Include engineering, design, and any other functions.

When to use: When you need a quantitative, defensible prioritization. Good for comparing a large backlog of initiatives. Less good for strategic bets where impact is hard to estimate.

### MoSCoW
Categorize items into Must have, Should have, Could have, Won't have:

- **Must have**: The roadmap is a failure without these. Non-negotiable commitments.
- **Should have**: Important and expected, but delivery is viable without them.
- **Could have**: Desirable but clearly lower priority. Include only if capacity allows.
- **Won't have**: Explicitly out of scope for this period. Important to list for clarity.

When to use: Scoping a release or quarter. Negotiating with stakeholders about what fits. Good for forcing prioritization conversations.

### ICE Score
Simpler than RICE. Score each item 1-10 on three dimensions:

- **Impact**: How much will this move the target metric?
- **Confidence**: How confident are we in the impact estimate?
- **Ease**: How easy is this to implement? (Inverse of effort — higher = easier)

ICE Score = Impact x Confidence x Ease

When to use: Quick prioritization of a feature backlog. Good for early-stage products or when you do not have enough data for RICE.

### Value vs Effort Matrix
Plot initiatives on a 2x2 matrix:

- **High value, Low effort** (Quick wins): Do these first.
- **High value, High effort** (Big bets): Plan these carefully. Worth the investment but need proper scoping.
- **Low value, Low effort** (Fill-ins): Do these when you have spare capacity.
- **Low value, High effort** (Money pits): Do not do these. Remove from the backlog.

When to use: Visual prioritization in team planning sessions. Good for building shared understanding of tradeoffs.

## Dependency Mapping

### Identifying Dependencies
Look for dependencies across these categories:

- **Technical dependencies**: Feature B requires infrastructure work from Feature A
- **Team dependencies**: Feature requires work from another team (design, platform, data)
- **External dependencies**: Waiting on a vendor, partner, or third-party integration
- **Knowledge dependencies**: Need research or investigation results before starting
- **Sequential dependencies**: Must ship Feature A before starting Feature B (shared code, user flow)

### Managing Dependencies
- List all dependencies explicitly in the roadmap
- Assign an owner to each dependency (who is responsible for resolving it)
- Set a "need by" date: when does the depending item need this resolved
- Build buffer around dependencies — they are the highest-risk items on any roadmap
- Flag dependencies that cross team boundaries early — these require coordination
- Have a contingency plan: what do you do if the dependency slips?

### Reducing Dependencies
- Can you build a simpler version that avoids the dependency?
- Can you parallelize by using an interface contract or mock?
- Can you sequence differently to move the dependency earlier?
- Can you absorb the work into your team to remove the cross-team coordination?

## Capacity Planning

### Estimating Capacity
- Start with the number of engineers and the time period
- Subtract known overhead: meetings, on-call rotations, interviews, holidays, PTO
- A common rule of thumb: engineers spend 60-70% of time on planned feature work
- Factor in team ramp time for new members

### Allocating Capacity
A healthy allocation for most product teams:

- **70% planned features**: Roadmap items that advance strategic goals
- **20% technical health**: Tech debt, reliability, performance, developer experience
- **10% unplanned**: Buffer for urgent issues, quick wins, and requests from other teams

Adjust ratios based on team context:
- New product: more feature work, less tech debt
- Mature product: more tech debt and reliability investment
- Post-incident: more reliability, less features
- Rapid growth: more scalability and performance

### Capacity vs Ambition
- If roadmap commitments exceed capacity, something must give
- Do not solve capacity problems by pretending people can do more — solve by cutting scope
- When adding to the roadmap, always ask: "What comes off?"
- Better to commit to fewer things and deliver reliably than to overcommit and disappoint

## Communicating Roadmap Changes

### When the Roadmap Changes
Common triggers for roadmap changes:
- New strategic priority from leadership
- Customer feedback or research that changes priorities
- Technical discovery that changes estimates
- Dependency slip from another team
- Resource change (team grows or shrinks, key person leaves)
- Competitive move that requires response

### How to Communicate Changes
1. **Acknowledge the change**: Be direct about what is changing and why
2. **Explain the reason**: What new information drove this decision?
3. **Show the tradeoff**: What was deprioritized to make room? Or what is slipping?
4. **Show the new plan**: Updated roadmap with the changes reflected
5. **Acknowledge impact**: Who is affected and how? Stakeholders who were expecting deprioritized items need to hear it directly.

### Avoiding Roadmap Whiplash
- Do not change the roadmap for every piece of new information. Have a threshold for change.
- Batch roadmap updates at natural cadences (monthly, quarterly) unless something is truly urgent.
- Distinguish between "roadmap change" (strategic reprioritization) and "scope adjustment" (normal execution refinement).
- Track how often the roadmap changes. Frequent changes may signal unclear strategy, not good responsiveness.

## Output Format

Use a clear, scannable format. Tables work well for roadmap items. Use text status labels: **Done**, **On Track**, **At Risk**, **Blocked**, **Not Started**.

## Tips

- A roadmap is a communication tool, not a project plan. Keep it at the right altitude — themes and outcomes, not tasks.
- When reprioritizing, always ask what changed. Priority shifts should be driven by new information, not whim.
- Flag capacity issues early. If the roadmap has more work than the team can handle, say so.
- Dependencies are the biggest risk to roadmaps. Surface them explicitly.
- If the user asks to add something, always ask what comes off or moves. Roadmaps are zero-sum against capacity.

Licence notice for roadmap-update:
Licensed under the Apache License, Version 2.0: refs/APACHE-2.0.txt or https://www.apache.org/licenses/LICENSE-2.0


=== WHOLE TEXT: backlog-triage ===
From rampstackco/claude-skills. rampstackco/claude-skills, MIT. Copyright (c) 2026 RampStack Co.. Unchanged copy, read on 2027-01-01 at https://github.com/rampstackco/claude-skills/blob/HEAD/skills/backlog-triage/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: backlog-triage
description: "Turn an inbox of raw requests (bug reports, feature asks, support escalations, feedback, incident follow-ups) into a ranked, deduplicated backlog where every item at the top meets the definition of ready, with recorded scores, merge links, and a written reason for every park and decline. Use this skill whenever the user wants to triage incoming work, groom or prune a backlog, merge duplicate tickets, score or rank requests, decide what the team works on next, or run a weekly triage session. Triggers on triage, groom the backlog, backlog grooming, prioritize the backlog, dedupe tickets, duplicate tickets, what should we work on next, inbox of bugs, feature requests pile, rank these, is this ready, backlog is too big, stale tickets, severity vs frequency. Also triggers when the user pastes a list of raw requests or bug reports and asks what to do with them, even if they never say the word triage."
category: product
catalog_summary: "Intake, dedupe, classify, score, promote or decline, and age out raw requests into a ranked, ready backlog"
display_order: 2
---

# Backlog Triage

Turn a pile of raw requests into a short, ranked queue where everything at the top can be pulled today. Tracker-agnostic: works in Jira, Linear, GitHub Issues, or your tracker of choice.

---

## When to use

- A pile of bug reports, feature asks, and escalations has no order
- The same complaint shows up as five tickets from five people
- The team asks "what should we work on next?" and nobody can answer from the backlog
- Running the weekly triage session
- The backlog has grown past the point anyone reads it
- Checking whether the top of the queue is actually ready to pull

## When NOT to use

- Writing the ticket itself, fields and all (use `ticket-authoring`)
- Sequencing initiatives across quarters (use `roadmap-planning`)
- Synthesizing a batch of research interviews (use `discovery-research-synthesis`)
- Aggregating feedback channels into themes (use `user-feedback-aggregation`)
- Running sprint planning, standups, or retros (use `sprint-operations`)
- Writing the test plan for one item already in the queue (use `test-case-authoring`)

---

## Required inputs

- The raw items: pasted text, an export, or a tracker query
- The current backlog, if one exists, to dedupe against
- The scoring model the team uses, or agreement to use the defaults here
- The backlog ceiling and aging threshold, or agreement to set them now
- Who can answer questions about each item (reporter or owner)

If an item has no source or no reporter, ask before scoring it. A score built on an anonymous one-liner is a guess with a number on it.

---

## The framework: six parts

Triage is a filter, not a sort. Most raw items should not reach the top of the queue. The ones that do must be ready to pull.

### 1. Intake

Requests arrive from support, sales, customers, monitoring, incident reviews, internal teams, and feedback programs. Every one gets an intake record before it enters the backlog:

- **Source:** channel or system it came from
- **Reporter:** a name or account, so someone can be asked a question
- **Date received**
- **Raw text:** verbatim. Paraphrase loses the detail that makes dedupe possible.
- **Affected area:** product area, page, or component, as best known

Nothing enters the backlog without an intake record. A hallway ask becomes a record or it stays a hallway ask.

### 2. Dedupe and merge

Duplicates hide demand. Five tickets with one reporter each look like five small problems. One ticket with five reporters is a signal.

Find duplicates three ways:

- **Same symptom:** "export hangs" and "CSV never downloads"
- **Same area:** two reports against the same screen in the same week
- **Same ask in different words:** "bulk edit," "change many at once," "multi-select"

To merge: keep the oldest item as the primary. Link the rest to it and close them as duplicates. Add their reporters to the primary. Update the **reporter count** field.

Reporter count is a field, not a vibe. "Lots of people want this" is not an input. "11 reporters, 3 paying accounts" is.

### 3. Classify

Assign one of the five types from `ticket-authoring`: bug, task, story, spike, or epic. A defect is a bug. A user outcome is a story. An open question is a spike. A group of outcomes toward one metric is an epic.

If you cannot classify it, the item is not ready. Send a question back to the reporter. Do not guess the type and write a ticket around the guess.

### 4. Score

Score inputs, not conclusions. Every score is written with the inputs that produced it, so anyone can re-derive it next month.

**Bugs: severity and frequency as separate fields.**

| | Low frequency (rare, few users) | High frequency (common, many users) |
|---|---|---|
| **High severity** (data loss, blocked flow, security) | Next sprint. Schedule it, with a workaround noted now. | Top of the queue. Often interrupts the current sprint. |
| **Low severity** (cosmetic, workaround exists) | Park or decline. Revisit only if frequency rises. | Batch with nearby work. Queue behind high-severity items. |

Severity uses the scale in the `ticket-authoring` bug template. Frequency comes from reporter count, error logs, or analytics, never from the loudest reporter's estimate.

**Stories and epics: value against effort, inputs on the record.** Use the model your team already trusts. If you have none, RICE is one option: reach, impact, confidence, effort. Record each input with its source. Another team might use value, urgency, and effort. The model matters less than writing the inputs down. See [`references/scoring-template.md`](references/scoring-template.md).

**Tasks and spikes** inherit priority from the story or decision they unblock.

### 5. Promote, park, or decline

Every item leaves triage in one of three states.

- **Promote** to ready only when the definition-of-ready checklist for its type passes. Use the checklist in `ticket-authoring`; do not keep a second copy.
- **Park** with a written reason and a review date. "Not now" without a date means "never" with extra steps.
- **Decline** with a written reason. "Will not do" is a valid outcome and a required field, not an empty state. Tell the reporter.

### 6. Aging

The backlog is a queue, not an archive.

- **Decay threshold.** Items untouched past a set age (for example, 90 days) come back to triage to be re-scored, parked with a new date, or closed.
- **Ceiling.** The team sets a maximum backlog size. Above it, adding one item means closing or declining another.
- **Parked items** return on their review date, not whenever someone remembers.

See [`references/aging-policy-guide.md`](references/aging-policy-guide.md).

### Cadence: the weekly triage session

- **When:** weekly, same slot. Timebox 45 to 60 minutes.
- **Who:** the triage lead (PM or BA) runs it. One engineer for effort and feasibility. One support or customer-facing voice for frequency and reporter context. Design joins when the top of the queue is user-facing.
- **Input:** every item received since the last session, plus anything past its aging threshold or review date.
- **Output:** a ranked top-N (N is roughly one sprint of work) where every item passes its definition of ready, plus the list of merges, parks, and declines with reasons. Reporters of declined and parked items get a reply within the week.

The runbook is [`references/triage-checklist.md`](references/triage-checklist.md).

---

## Workflow

1. **Collect the inbox.** Everything received since the last session, plus items past their aging threshold or review date.
2. **Write intake records** for anything that lacks one. Flag items with no reachable reporter.
3. **Dedupe.** Search the backlog by symptom, area, and wording. Merge into the oldest item and update the reporter count.
4. **Classify** each surviving item. Send a question back on anything you cannot classify.
5. **Score** with inputs recorded. Bugs on the severity and frequency grid. Stories and epics on your value and effort model.
6. **Rank** by score, then by cost of delay for ties.
7. **Promote, park, or decline.** Run the definition of ready on each item headed for the top-N. Park with a reason and a date. Decline with a reason.
8. **Apply aging.** Close or re-score stale items. Check the ceiling.
9. **Close the loop.** Reply to reporters of parked, declined, and merged items. Hand ready items to `ticket-authoring` for any fields still missing.

---

## Failure patterns

- **Loudest-voice ordering.** The item from the most senior or most persistent requester jumps the queue with no inputs recorded. Weight by reporter count and source quality. See `user-feedback-aggregation`.
- **Everything is highest severity.** When every bug is S1, severity carries no information. Recalibrate against the scale's examples and push back on inflated reports.
- **No decline path.** The backlog only grows, so it stops being read. Every session should decline something.
- **Scoring theater.** Scores typed in with no inputs, or inputs reverse-engineered to justify a score already chosen. If the inputs are not on the item, the score is not real.
- **Duplicates that each carry one reporter.** Demand is split across tickets and every one looks minor. Merge and sum.
- **Ready that is not ready.** An item promoted to the top that an engineer cannot start without a conversation. Run the definition of ready, not a gut check.
- **Triage by one person with no follow-up.** One person decides alone and never replies to reporters. Reporters stop reporting, and the backlog loses its best signal.
- **Parked with no date.** A soft decline that never gets revisited or communicated.

---

## Output format

Return a triage summary in markdown:

1. **Ranked top-N table**

| Rank | ID | Type | Title | Score | Inputs | Reporters | Ready |
|---|---|---|---|---|---|---|---|

2. **Merges:** primary ID, merged IDs, new reporter count
3. **Parked:** ID, reason, review date
4. **Declined:** ID, reason, reporter notified (yes or no)
5. **Questions sent:** ID, question, reporter
6. **Aging actions:** items closed or re-scored, current backlog size against the ceiling

Name files `triage-[yyyy-mm-dd].md` when saving to disk.

---

## If required data is unavailable

This skill's output depends on data, measurements, or tool results it cannot generate on its own. When a required input, tool, or data source is unavailable or unverifiable, the sanctioned output is the deliverable with the gap stated: what was needed, what was actually obtained or verified, and which parts of the output are affected. Fabricating, estimating, or interpolating a required number to complete the deliverable is never sanctioned. A stated gap is a complete answer.

For triage, that means: an item missing reach, frequency, or effort is ranked as "unscored" with the missing input named, not given a plausible number.

---

## Reference files

- [`references/intake-template.md`](references/intake-template.md) - The minimum intake record and the question-back message. Read when an item arrives without one.
- [`references/triage-checklist.md`](references/triage-checklist.md) - The weekly session runbook, minute by minute. Read before running a session.
- [`references/scoring-template.md`](references/scoring-template.md) - The severity and frequency grid for bugs and a value and effort sheet with inputs. Read when scoring anything.
- [`references/aging-policy-guide.md`](references/aging-policy-guide.md) - How to set the decay threshold and ceiling, and what to do when the backlog is over it. Read when the backlog feels unreadable.
- [`references/example-triage-session.md`](references/example-triage-session.md) - Ten raw items in, a ranked list out, with two merges, one park, and one decline. Read to calibrate the level of detail.

Licence notice for backlog-triage:
MIT License

Copyright (c) 2026 RampStack Co.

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


=== WHOLE TEXT: roadmap-planning ===
From rampstackco/claude-skills. rampstackco/claude-skills, MIT. Copyright (c) 2026 RampStack Co.. Unchanged copy, read on 2027-01-01 at https://github.com/rampstackco/claude-skills/blob/HEAD/skills/roadmap-planning/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: roadmap-planning
description: "Build a multi-quarter roadmap from a backlog of ideas, requests, and ongoing initiatives. Use this skill when planning the next quarter, sequencing dependent work, balancing build vs improve vs maintain, or making the case for what NOT to do. Triggers on roadmap, quarterly planning, what should we build next, sequencing, prioritization, OKR planning, capacity planning, what's on the roadmap, plan the year, what to ship next quarter. Also triggers when stakeholders are pulling in different directions and the team needs a defensible plan."
category: product
catalog_summary: "Quarterly planning, prioritization, dependency mapping"
display_order: 2
---

# Roadmap Planning

Take a pile of ideas, requests, and ongoing work. Produce a defensible plan for what to ship, when, and why. The output is a roadmap document plus the prioritization work that made it credible.

---

## When to use

- Planning the next quarter or the next year
- Sequencing work where some items depend on others
- Balancing new builds, improvements, and maintenance
- Saying no (or "not yet") to specific requests with a defensible reason
- Aligning a team around a single shared plan
- Communicating the plan to stakeholders outside the team
- Replanning after a strategy shift, a missed quarter, or new constraints

## When NOT to use

- Specifying a single feature for development (use `pm-spec-writing`)
- Validating whether the idea is worth building (use `ux-research`)
- Designing the feature itself (use `design-standards`)
- Writing the launch plan for a single initiative (use `launch-runbook`)
- Reviewing what shipped vs what was promised (use `after-action-report`)

---

## Required inputs

- The team's strategy or top-level goals (1 to 5 OKRs, themes, or pillars)
- The backlog: every candidate item, with at least a one-sentence description
- The team's capacity (people × time)
- Known constraints (deadlines, dependencies, hiring, budget)
- The planning horizon (a quarter, two quarters, a year)

If the strategy is missing, the roadmap will be a list of features, not a plan. Push back and get the strategy first. A roadmap without strategy is just a queue.

---

## The framework: 5 layers

Roadmaps fail at five different layers. A roadmap is only as good as its weakest one.

### Layer 1: Themes (the WHY)

Top-level groupings tied to strategy. Every theme answers: "If we do nothing else this period, this is the outcome we want."

Good themes are:
- Outcome-shaped, not feature-shaped ("Reduce time-to-first-value" beats "Build onboarding")
- Limited (3 to 5 max)
- Defensible (you can explain why this and not something else)
- Measurable (each maps to one or two metrics)

Bad themes look like a junk drawer: "Improvements," "Tech debt," "Misc." If it can't be defended in one sentence, it isn't a theme.

### Layer 2: Initiatives (the WHAT)

Multi-week or multi-month efforts that ladder up to a theme. Each initiative is bigger than a feature but smaller than a theme. Initiatives have:

- A clear outcome (the metric or result it should produce)
- A rough size (S / M / L / XL)
- A confidence rating (how sure are we this is the right initiative?)
- A dependency map (what has to happen first)

Initiatives are where stakeholders push hard. Resist the urge to commit to dates here. Commit to outcomes and rough sizes.

### Layer 3: Sequencing (the WHEN)

The order things happen. Sequencing is constrained by:

- **Dependencies** (X must finish before Y can start)
- **Capacity** (the team can do N things at once)
- **Calendar reality** (Q4 has fewer working days, certain teams have hiring gaps)
- **Strategic windows** (some launches need to land before a season, conference, or competitive moment)

Build the sequence after the prioritization. Putting things in time-order before deciding what matters produces a plan optimized for calendar fit, not impact.

### Layer 4: Capacity reality (the HOW MUCH)

Most roadmaps fail here. The plan looks good on paper but assumes 100% of every person's time on roadmap work. Real capacity is much lower.

Default capacity assumptions:

- Engineers: 60-70% of time on roadmap initiatives. The rest is meetings, reviews, on-call, support, interviews, debugging, ramp-up.
- Designers: 50-60%. Same reasons plus more cross-team support.
- PMs: 40-50%. The rest is planning, comms, stakeholder management, async writing.
- New hires: assume 50% of full capacity for the first quarter, 75% for the second, 100% from Q3 on.
- On-call rotations, leave, holidays: subtract before sizing.

If the math says the plan needs 100% of the team, the plan is wrong. Cut.

### Layer 5: Trade-off communication (the WHY NOT)

Every roadmap has a "Not now" list as important as the "Doing" list. The "Not now" is what makes the plan defensible.

Include:
- The top requests you considered and rejected
- The reason for each rejection (not the right time, not the right size, conflicts with theme, lower expected impact)
- The condition that would make it move into "Doing" (a metric, a date, a finished prerequisite)

Stakeholders pushing for cut items can argue against the rejection criteria, not the omission. That's a productive argument.

---

## Workflow

### Step 1: Anchor the strategy

Before touching the backlog, write down 3 to 5 themes. If the team's OKRs or strategy doc gives you these, copy them. If not, draft them and validate with the people who own strategy.

If the strategy is missing or vague, stop. Producing a roadmap against an unclear strategy is worse than producing nothing. Surface the gap.

### Step 2: Catalog the backlog

Every candidate gets:
- Name (one phrase)
- Theme it ladders up to (or "no theme" - flag for later)
- Source (request, OKR, retro, customer feedback, leadership ask, technical need)
- Rough size (S / M / L / XL)
- Owner or proposed owner
- Status (idea, validated, scoped, ready)

Items with "no theme" are warning flags. Either the theme list is incomplete, or the item should be cut.

### Step 3: Prioritize within each theme

Inside each theme, rank the initiatives. Use one prioritization framework consistently. Common ones:

- **RICE** (Reach × Impact × Confidence ÷ Effort): good for feature-heavy roadmaps
- **MoSCoW** (Must / Should / Could / Won't): good for fixed-deadline projects
- **Kano** (Threshold / Performance / Excitement): good for product investment decisions
- **Cost of delay**: good when timing matters more than effort
- **Strategic alignment + impact**: good for executive-facing roadmaps

The framework matters less than the consistency. Pick one. Use it the same way for every initiative. Document the math.

See [`references/prioritization-frameworks.md`](references/prioritization-frameworks.md) for the full breakdown.

### Step 4: Build the dependency map

For every "Doing" initiative, list what must happen first:
- Other initiatives
- Hiring
- External dependencies (vendor delivery, partner readiness)
- Research or validation work
- Infrastructure or platform readiness

Visualize as a graph or a Gantt-style sequence. Items with no dependencies can start immediately. Items with multiple unmet dependencies are warning flags.

### Step 5: Lay out the sequence

Now place initiatives in time. Use the dependency map. Use the capacity math. Match initiatives to people who can actually do them.

Default cadence: month-by-month for one quarter, quarter-by-quarter beyond that. Weekly is too granular for most roadmaps. Half-year buckets are too vague to commit to.

### Step 6: Validate with the team

Before sharing externally, validate with the people doing the work:
- Are the size estimates realistic?
- Are the dependencies correctly mapped?
- Are the capacity assumptions accurate?
- Is anyone overcommitted?

If the team says the plan is impossible, the plan is impossible. Adjust. Going to leadership with a plan the team disagrees with is how trust gets broken.

### Step 7: Write the "Not now" list

For every "Doing" item, name what got cut to make room. Document why. Document the trigger that would move it to "Doing" later.

### Step 8: Communicate

Different audiences need different views:

- **Team:** detailed sequence, owners, dependencies, sizes
- **Cross-functional partners:** themes, initiatives, rough timing, what they need to provide
- **Leadership:** themes, expected outcomes, key initiatives, top trade-offs
- **Public or customer-facing:** themes, no specific dates, "what to expect"

The same roadmap should produce all four. If it can't, the roadmap is incomplete.

---

## Failure patterns

**A list of features instead of a plan.** Themes are missing. The roadmap is a backlog with months attached. Fix: start over from strategy.

**Date-driven thinking.** "What can we ship by end of Q2?" instead of "What is the most important thing to do in Q2?" Dates are constraints, not goals.

**Capacity fantasy.** The plan adds up to 100% of every person's time. No room for support, interrupts, planning, or unknown unknowns. Roadmap dies in week three.

**Stakeholder pressure overrides strategy.** A loud customer or executive request gets prioritized because they pushed hard, not because it ladders up. The "Not now" list saves you here.

**Missing dependencies.** Initiative B depends on initiative A, but A is scheduled later. Or A depends on a hire that hasn't happened. The plan looks fine until execution starts.

**Too far out.** Specific commitments six months out create promises the team can't keep. Use ranges or themes for far horizons, specifics for near horizons.

**One framework for every level.** RICE for the whole roadmap including platform work, infra, and exploration. RICE is great for features, weak for foundational work. Use different lenses for different initiative types.

**No "Not now."** Stakeholders rediscover their cut requests every two weeks because there's no record of why they were cut. Document once, point to it forever.

---

## Output format

The roadmap document includes:

- **Strategy summary** (1 page or section): themes, why these themes, how they ladder to top-level goals
- **The plan** (the visual): a quarter-by-quarter or month-by-month view, color-coded by theme
- **Initiative briefs** (one per initiative): outcome, size, owner, dependencies, success metric
- **Capacity model**: who is doing what, with utilization math
- **Trade-offs and "Not now"**: top items considered and rejected, with reasons
- **Risks and assumptions**: what could derail the plan
- **Update cadence**: when the roadmap will be revisited (monthly is typical)

The roadmap is a living document. Plan to revisit it monthly. Replan it formally each quarter. Do not treat it as a contract.

---

## Reference files

- [`references/prioritization-frameworks.md`](references/prioritization-frameworks.md) - Detailed breakdown of RICE, MoSCoW, Kano, Cost of Delay, and Strategic Alignment frameworks. When to use each, how to apply them, common mistakes.

Licence notice for roadmap-planning:
MIT License

Copyright (c) 2026 RampStack Co.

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
