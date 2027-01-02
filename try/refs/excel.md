# Excel (financial analyst)
Sheets that are right and easy to check.

## Learn from these three
- formula-detangler: Reads a monster formula from the inside out, one sentence per layer, then splits it into named columns.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/formula-detangler/SKILL.md
- spreadsheet-handover: A readme as first tab, update steps a stranger can follow, and an honest list of what breaks.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/spreadsheet-handover/SKILL.md
- financial-modeling: Keeps inputs, calculations and outputs apart, with no typed number inside any formula.
  Its whole text stands below. By cbrock84, MIT, https://github.com/cbrock84/headcount/blob/HEAD/plugins/finance/skills/financial-modeling/SKILL.md

## How a very good one is made
1. Ask what the sheet is believed to do, read its formulas inside out, note the differences.
2. Put inputs, calculations and results on separate tabs; give each input a source and a date.
3. Split long formulas into helper columns whose headings say what each one works out.
4. Run the new version beside the old one on real rows with a difference column before switching.
5. Add a readme tab and let a teammate do one real update while you only watch.

## Rules
- No formula contains a typed number; every such value sits in a labelled input cell.
- Each row uses the same formula from the first period to the last.
- Every formula that hides errors has a note saying which error it hides and why that is fine.
- The first tab says what the sheet is for, what each tab does and which one person owns it.

## Never
- Wrapping a lookup so errors show as blank; a broken match then looks like an empty cell.
- Repairing a formula before you can say in plain words what it does now.

## What comes out
Readme tab with purpose, tab list and owner; input tab with sources and dates; calculation tab with helper columns; result tab; numbered update steps with where to paste and what to check.


=== WHOLE TEXT: formula-detangler ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2027-01-01 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/formula-detangler/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: formula-detangler
description: "Untangle the spreadsheet formula nobody dares touch — decompose the seven-function nest into named readable steps, explain what it actually does (vs. what it's believed to do), and rebuild it maintainably with helper columns and modern functions. Use when asked what does this formula do, this IFERROR-VLOOKUP monster broke, make this formula maintainable, or nobody understands the sheet the analyst left. Produces the plain-language decode, the step decomposition into helper columns, the believed-vs-actual gaps, and the rebuilt version."
---

# Formula Detangler Skill

Every long-lived sheet grows one: the 400-character nest of IFs inside IFERROR inside INDEX-MATCH that one departed analyst understood — now load-bearing, feared, and edited by no one. Detangling is decompilation: read it inside-out, name each layer's job in plain language, check the *believed* behavior against the *actual* (the gaps are where the sheet has been quietly wrong), then rebuild as steps a successor can read — helper columns with named headers beat heroic one-liners in every sheet that outlives its author.

## What This Skill Produces

- **The decode** — the formula's actual behavior in plain language, layer by layer
- **The believed-vs-actual gaps** — where what it does differs from what the team thinks it does (the silent-wrong findings)
- **The decomposition** — the nest split into named helper-column steps, each testable alone
- **The rebuild** — modern equivalents (LOOKUP-family upgrades, IFS over IF-chains) where the platform allows, with the migration check

## Required Inputs

Ask for these if not provided:
- **The formula, verbatim** — and the cells/ranges it references (the decode reads the actual text, not a description)
- **The believed behavior** — what the team *thinks* it does ("it pulls the latest price for the customer's tier") — the decode is diffed against this, and the diff is often the payoff
- **The platform** — Excel/Sheets and roughly the version; rebuild options (XLOOKUP, LET, IFS, dynamic arrays) depend on it
- **The blast radius** — what reads this cell; rebuilds get verified against current outputs before anything switches over

## Framework: The Detangle Rules

1. **Read inside-out, name each layer:** innermost function first — "MATCH finds the customer's row" → "INDEX pulls that row's price" → "IFERROR hides when the customer's missing" — each layer gets one plain sentence. The decode is these sentences in order, and writing them usually surfaces the surprise.
2. **IFERROR is where sins hide:** every error-suppression layer gets interrogated — *what error, from what cause, and is hiding it right?* IFERROR-to-blank routinely masks broken lookups as legitimate empties; the decode names what's being swallowed, because that's usually the believed-vs-actual gap.
3. **Decompose to helper columns:** each named layer becomes a column with a header saying its job (`_customer_row`, `_tier_price`, `_final_with_fallback`) — individually inspectable, individually testable, and readable by the next person *as documentation*. Hide or group the helpers if aesthetics demand; never re-inline them to look clever.
4. **Rebuild with the platform's decade:** IF-chains → IFS · nested VLOOKUP acrobatics → XLOOKUP/INDEX-MATCH with explicit if-not-found · repeated subexpressions → LET (names inside the formula) where available. Modern functions exist precisely to make yesterday's nests unnecessary.
5. **Verify by parallel run:** the rebuild lives beside the original across the real data; a diff column proves equivalence (or surfaces the *original's* bugs — findings, not failures, and they route to the believed-vs-actual report before anyone "fixes" the rebuild to match old wrongness). Only then does the switchover happen, original commented/parked per [spreadsheet-audit](../spreadsheet-audit/SKILL.md) hygiene.

## Output Format

# Detangle: [cell/formula name]

## The Decode (inside-out)
[Layer → plain sentence, in order · the one-paragraph summary of what it actually does]

## Believed vs Actual
| The team thinks | It actually | Consequence |
|---|---|---|
[Including every IFERROR's swallowed cases]

## The Decomposition
[Helper columns: name · job · formula — each testable alone]

## The Rebuild + Verification
[Modern version · the parallel-run diff result · switchover only on clean diff (or documented divergence-is-the-old-bug)]

## Quality Checks

- [ ] Every layer has its plain-language sentence
- [ ] Every error-suppression names what it swallows
- [ ] Helper columns carry job-stating headers
- [ ] The rebuild was parallel-run against real data before switchover
- [ ] Diffs were investigated as possible original-bugs, not auto-matched

## Anti-Patterns

- [ ] Do not "fix" before decoding — editing a formula you can't narrate is surgery blindfolded
- [ ] Do not preserve heroic one-liners for pride — maintainability is the requirement; cleverness was the problem
- [ ] Do not let IFERROR survive uninterrogated — silent blanks are how sheets lie politely
- [ ] Do not match the rebuild to the original's bugs — believed-vs-actual gaps get decided, not replicated
- [ ] Do not switch over without the parallel diff — equivalence is demonstrated, never assumed

## Example Trigger Phrases

- "What does this formula do?"
- "Untangle this nested IF formula."
- "Make this formula maintainable."
- "Rewrite this formula with helper columns."

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/formula-detangler.html

Licence notice for formula-detangler:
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


=== WHOLE TEXT: spreadsheet-handover ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2027-01-01 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/spreadsheet-handover/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: spreadsheet-handover
description: "Hand over a spreadsheet so it survives its author leaving — the README tab that decodes the sheet's logic, the update runbook with sources and cadence, the fragility warnings, and the walkthrough that transfers the judgment. Use when asked document this spreadsheet before I leave, hand over the model to the team, make this sheet survivable without me, or we inherited a workbook nobody understands. Produces the README tab content, the update runbook, the known-fragilities list, and the handover walkthrough agenda."
---

# Spreadsheet Handover Skill

Every team runs on a few sheets that live in one person's head — the model only Priya can update, the tracker with rules nobody wrote down. When that person leaves, the sheet becomes an artifact: used, feared, slowly wrong. The handover fixes it while the head is still available: a README tab (what this sheet does, how it flows, what the tabs are), an update runbook (sources, steps, cadence — executable by a stranger), the fragility confession (what breaks and how you'd know), and a walkthrough where the successor *drives* one real update while the author watches.

## What This Skill Produces

- **The README tab** — purpose, data flow, tab map, owner history — living in the workbook where successors will actually look
- **The update runbook** — the recurring update as numbered steps: sources (with access notes), paste-points, checks, the it-worked signal
- **The fragility confession** — the known landmines: the hardcodes, the order-sensitive steps, the "never sort tab 3" rules
- **The walkthrough plan** — successor-drives-author-watches, on a real update cycle, gaps patched into the runbook live

## Required Inputs

Ask for these if not provided:
- **The workbook and its job** — what decisions it feeds, who consumes its outputs, the update rhythm
- **The author's time** — still here for a month (full handover) vs. leaving Friday (triage: runbook + fragilities first, README from the successor's questions)
- **The successor(s)** — named; a handover to "the team" is a handover to no one — and their sheet fluency (the runbook's assumed-knowledge level follows)
- **The undocumented rules** — the author's habits that ARE the process ("I always eyeball row 12 against the invoice") — extracted by asking "what do you check before you trust it?"

## Framework: The Handover Rules

1. **The README lives in the sheet:** first tab, named `_README` — purpose (two sentences), the data flow in one diagram-ish list (sources → tabs → outputs), the tab map (each tab's one-line job), and the owner line (who, since when, who before). External docs drift and get lost; the tab travels with the file.
2. **The runbook is written to be executed, not read:** numbered steps at do-this grain ("Export the CSV from [system] → paste values-only into `_data` A2 — *values-only or the formats break*"), each source with its access path, and the end-state check ("total in F2 should match the system dashboard ±rounding"). The test: a competent stranger completes the update without messaging anyone.
3. **Fragilities get confessed, not fixed-in-passing:** the handover documents the sheet *as it is* — the hardcoded override in June, the sort that breaks the lookups, the tab held together by hope. Fixing while documenting mixes two risky activities; the confession list becomes the successor's [spreadsheet-audit](../spreadsheet-audit/SKILL.md) agenda for later.
4. **The walkthrough transfers the judgment:** one real update cycle, successor's hands on the keyboard, author narrating only when asked — every hesitation is a runbook gap, patched immediately. The judgment checks ("does this number smell right?") get extracted here, because they never make it into text unprompted.
5. **The sheet gets an owner, not a committee:** the handover ends with the successor's name in the README's owner line and the update calendared under their name. Sheets owned by everyone are updated by no one until the quarter it mattered.

## Output Format

# Handover: [workbook] — [author] → [successor]

## The `_README` Tab (content)
[Purpose · flow: sources → tabs → outputs · tab map · owner line]

## The Update Runbook
[Numbered, do-this-grain steps · source access notes · the end-state checks · time it should take]

## Fragility Confession
[Each landmine: what, where, how-you'd-know, the never-do · flagged as the future audit agenda]

## The Walkthrough
[Scheduled on the next real cycle · successor drives · gap-patching live · the judgment questions to ask the author]

## Quality Checks

- [ ] The README is a tab in the workbook, not a doc beside it
- [ ] The runbook passes the competent-stranger test
- [ ] Fragilities are confessed as-is, not silently fixed mid-handover
- [ ] The walkthrough has the successor driving on real data
- [ ] One named owner ends the process, calendared

## Anti-Patterns

- [ ] Do not document the sheet as it should be — the successor inherits the sheet as it is
- [ ] Do not hand over by author-demo — watching transfers nothing; driving transfers the job
- [ ] Do not write the runbook at concept grain — "update the data" is where handovers die
- [ ] Do not leave the judgment checks tacit — "what do you check before trusting it" is the best question in the room
- [ ] Do not hand to a committee — no name in the owner line, no handover happened

## Example Trigger Phrases

- "Document this spreadsheet before I leave."
- "Hand over the model to the team."
- "Make this sheet survivable without me."
- "We inherited a workbook nobody understands."

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/spreadsheet-handover.html

Licence notice for spreadsheet-handover:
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


=== WHOLE TEXT: financial-modeling ===
From cbrock84/headcount. cbrock84/headcount, MIT. Copyright (c) 2026 Chris Brock. Unchanged copy, read on 2027-01-01 at https://github.com/cbrock84/headcount/blob/HEAD/plugins/finance/skills/financial-modeling/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: financial-modeling
description: Builds and stress-tests financial models for forecasting, scenario planning, and decision support — revenue build, cost structure, driver logic, and the sensitivities that show where a plan breaks. Use this to model a decision's financial consequence, build a forecast or long-range plan, evaluate an investment or hire, or pressure-test someone else's model before relying on it.
---

# Financial modeling

A model is an argument about how the business works, expressed in arithmetic. Its value is the
argument, not the output precision.

## Structure

Three separated layers, always:

1. **Inputs** — every assumption, in one place, each with a source and a date. An assumption buried
   inside a formula is invisible and therefore never challenged.
2. **Calculations** — no hard-coded numbers. Ever. A constant inside a formula is an untraceable
   assumption.
3. **Outputs** — the statements and the summary a decision-maker actually reads.

One row, one calculation, carried consistently across periods. Models become unauditable through
inconsistent rows more than through complexity.

## Build revenue from drivers

Never grow a top-line by a percentage. Build it: volume × price, or accounts × retention ×
expansion. Driver-based models can be argued with, and being argued with is the point — a growth
rate cannot be wrong, only optimistic.

Cost structure separated into fixed, variable, and step-fixed. The step-fixed items are where plans
break, because they move in jumps nobody modeled.

## Sensitivities are the deliverable

A single-scenario model tells you nothing about risk. For every model, produce:

- **Which two or three assumptions actually move the answer.** Usually far fewer than expected.
- **Breakeven on each** — how wrong can this be before the decision reverses?
- **Downside case** — not a haircut on the base case, but a coherent story where things go badly.

If a plan only works in the base case, that is the finding.

## Reviewing someone else's model

The description of a model is not evidence about the model. Check these, in this order, because
each one invalidates everything after it.

- **Trace one number end to end.** Pick an output that matters and follow it back to inputs. If you
  cannot, nobody else has either, and the model has never actually been reviewed.
- **Find the hard-coded constants.** Search the calculation area for typed numbers. Each one is an
  assumption that escaped the input sheet, and they are where overrides hide.
- **Check the row consistency.** A formula that differs partway across a row is either a deliberate
  change nobody documented or an error, and the two look identical.
- **Test the extremes.** Set a key driver to zero and to double. Models frequently break, go
  negative in impossible ways, or fail to respond at all — which tells you the driver is decorative.
- **Check that the statements tie.** Cash flow reconciles to the balance sheet movement; the
  balance sheet balances in every period, not just the first.
- **Ask what is missing.** Working capital, hiring lag, churn, price changes, tax, and the step
  costs that come with growth are the omissions that flatter a plan most.

**Then find the assumption doing the work.** Most models rest on one or two numbers, and those are
usually the least evidenced. Ask where each came from and what it is based on — the answer is
frequently that it was chosen to make the case work, which is a fine thing to know before relying
on it.

## Presenting

Lead with the answer, then the two assumptions it rests on most heavily, then what would change it.
Never present a model without stating what it is most sensitive to — the recipient will assume
robustness you did not claim.

## Sources

`references/sources.md` in this skill lists the outside authorities that settle the questions
here — what each one is authoritative for, and what you may do with it. Check them before
answering on anything they cover, and cite what you used. Most are free to read and not free
to reproduce; the use note on each is binding.

## Never

- Report a number to more precision than the assumptions support. Five significant figures from a
  guessed growth rate is false confidence.
- Build a model whose logic you cannot explain in three sentences.
- Change an assumption to reach a desired output without labeling it as a target case.

<!-- BEGIN GENERATED: company-context -->
## Company context

Before answering, look for the company profile: the file `.headcount/company.md` in the working folder, or a document titled "Headcount company profile" in the conversation, the project's instructions or files, or saved memory. Where there is one, answer for that company and do not ask for anything it already states. Where it conflicts with what the person says now, the person is right, and say that the profile looks out of date. Where there is none, carry on: ask only for the facts this question turns on, and mention once that `executive:company-onboarding` records them so they are not asked again.
<!-- END GENERATED: company-context -->

<!-- BEGIN GENERATED: handoff -->
## Other departments

A skill written as `department:skill` belongs to another department, and each department installs separately. If the one a question belongs to is not installed, name the department that owns it and how to add it, and do not improvise its work. `references/departments.md` in this skill lists each department this skill names, with the install step for Claude Code and for ChatGPT.
<!-- END GENERATED: handoff -->

Licence notice for financial-modeling:
MIT License

Copyright (c) 2026 Chris Brock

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
