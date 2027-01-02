# Client reports (consultant)
Slides that make one point each.

## Learn from these three
- deck-outline-first: Writes all slide titles as claims first and reads only those aloud; gaps show before any slide exists.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/deck-outline-first/SKILL.md
- ib-check-deck: Traces each figure slide by slide, tests words against charts, sorts faults: blocks sending, fix, polish.
  Its whole text stands below. By anthropics, Apache-2.0, https://github.com/anthropics/financial-services/blob/HEAD/plugins/agent-plugins/pitch-agent/skills/ib-check-deck/SKILL.md
- citation-hygiene: Opens each source to find the very sentence; no source means soften the claim, call it our estimate, or cut.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/citation-hygiene/SKILL.md

## How a very good one is made
1. Ask what the client must decide and how long you have: 10 minutes carries 6 to 8 slides.
2. Write one full-sentence claim per slide, from context to problem, cause, proposal and the ask.
3. Read only the titles aloud; fix every leap, then have the likeliest critic review the outline.
4. Note one proof per title, then build: a claim that needs three proofs becomes two slides.
5. Last pass: list each figure with its slide number and compare repeats, totals and chart trends.

## Rules
- Every slide title is a sentence someone could disagree with, not a topic like "Q3 results".
- The titles read in a row give the whole case and end with what the client should decide.
- A figure that appears on several slides has the same value, unit and period on each one.
- Every chart has a small line with its source and its date, for internal figures the system too.

## Never
- Updating the chart on slide 7 and leaving the old story about it on slide 4.
- Writing "studies show", or citing a page that never states the number you quote.

## What comes out
Claim slides in the order of the argument, each with one chart or number as proof and a source line, last a slide with the ask. Beside it a fault list by slide: critical, important, minor.


=== WHOLE TEXT: deck-outline-first ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2027-01-01 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/deck-outline-first/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: deck-outline-first
description: "Outline a deck as headline sentences before opening the slide tool — each slide a claim that reads as an argument top to bottom, the audience-and-ask header, and the skim test that catches broken decks while they're still bullet points. Use when asked start this presentation, structure my deck, why does my deck feel like a data tour, or get sign-off before I build slides. Produces the headline outline, the per-slide evidence notes, the skim test result, and the build rules."
---

# Deck Outline First Skill

Decks built slide-first inherit the tool's failure mode: hours of formatting sunk into slides whose *argument* was never designed, discovered broken in rehearsal (or worse, in the room). The outline-first discipline is [outline-before-prose](../outline-before-prose/SKILL.md) for the slide medium: every slide is one **headline sentence** — a claim, not a topic ("Churn concentrates in month two" not "Churn Analysis") — the headlines read in sequence as the complete argument, and the skim test (read only the headlines — does the case hold?) runs before any slideware opens. Slides then become evidence for their headlines, which is all slides were ever supposed to be.

## What This Skill Produces

- **The header** — audience, the decision/ask, the time slot (which caps the slide count)
- **The headline outline** — one claim-sentence per slide, in argument order
- **The evidence notes** — per slide: what will carry the claim (the chart, the number, the quote — noted, not built)
- **The skim test + build rules** — the headlines-only read-through, and the rules that keep the build faithful

## Required Inputs

Ask for these if not provided:
- **The deck's job** — what the audience should decide or do at the end ([meeting-prep-pack](../meeting-prep-pack/SKILL.md) walk-away logic applies to the presenter too); decks without asks are documentaries
- **The audience and the time slot** — 10 minutes with executives is 6–8 slides; the slot arithmetic caps ambition before the outline overcommits
- **The material** — the findings/evidence available; headlines claim only what evidence can carry ([evidence-grading](../evidence-grading/SKILL.md) keeps the claims honest)
- **The reviewer** — who would restructure this in review; they see the outline, not the finished deck

## Framework: The Outline Rules

1. **Headlines are claims:** every slide title is a full sentence asserting something — "Q3 missed because two enterprise deals slipped" — disagreeable at outline stage, which is the point. Topic titles ("Q3 Results") defer the thinking to the room, live.
2. **The sequence is the argument:** headlines read top-to-bottom as the complete case — context claim → problem claim → cause claim → proposal claim → evidence-of-feasibility claim → the ask. Reordering costs one drag now; one rebuild later.
3. **The skim test is the gate:** read *only* the headlines aloud — a listener who hears just those should get the entire argument and the ask. Where the skim stumbles (a leap, a missing step, two claims in one slide), the outline gets fixed — this test at bullet-stage catches what rehearsal catches at 10× the cost.
4. **Evidence is noted, not built:** each headline gets one line of what will prove it ("the cohort chart, month-2 spike") — slides needing three pieces of evidence are two slides; headlines with *no* available evidence are wishes, and the outline is where wishes get caught ([chart-choice](../chart-choice/SKILL.md) picks the form later, from this note).
5. **The outline gets reviewed, then the build stays faithful:** the five-minute outline review with the key stakeholder replaces the slide-48 restructuring; the build rules — one headline per slide, the evidence note becomes the body, nothing new spawns without re-passing the skim test — keep the deck the outline's child rather than its replacement.

## Output Format

# Deck Outline: [deck] — for [audience] to [ask] · [T] min → ≤[N] slides

## The Headlines (in order)
1. **[Claim sentence]** — evidence: [what carries it]
2. …
[The ask slide explicit at the end]

## The Skim Test
[The headlines read as one paragraph — does the argument hold? · the stumbles fixed]

## Review + Build Rules
[Outline reviewer + the one question · build: headline-per-slide, evidence-as-body, no silent spawns]

## Quality Checks

- [ ] Every slide title is a disagreeable claim sentence
- [ ] The headline sequence survives the skim test as a complete argument
- [ ] Each headline's evidence exists and fits one slide
- [ ] The slide count fits the time slot's arithmetic
- [ ] The outline was reviewed before slideware opened

## Anti-Patterns

- [ ] Do not open the slide tool first — formatting is where broken arguments hide from their authors
- [ ] Do not title slides with topics — topics defer the argument to the live room
- [ ] Do not stack claims on one slide — one headline, one slide, or the skim test lies
- [ ] Do not headline what evidence can't carry — the outline is where overclaims are cheap to fix
- [ ] Do not let the build drift from the outline — every silent new slide re-breaks the tested argument

## Example Trigger Phrases

- "Start this presentation."
- "Structure my deck."
- "Why does my deck feel like a data tour?"
- "Get sign-off before I build slides."

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/deck-outline-first.html

Licence notice for deck-outline-first:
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


=== WHOLE TEXT: ib-check-deck ===
From anthropics/financial-services. anthropics/financial-services, Apache-2.0. Unchanged copy, read on 2027-01-01 at https://github.com/anthropics/financial-services/blob/HEAD/plugins/agent-plugins/pitch-agent/skills/ib-check-deck/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: ib-check-deck
description: Investment banking presentation quality checker. Reviews a pitch deck or client-ready presentation for (1) number consistency across slides, (2) data-narrative alignment, (3) language polish against IB standards, (4) visual and formatting QC. Use whenever the user asks to review, check, QC, proof, or do a final pass on a deck, pitch, or client materials — including requests like "check my numbers", "reconcile figures across slides", "is this client-ready", or "what am I missing before I send this out".
---

# IB Deck Checker

Perform comprehensive QC on the presentation across four dimensions. Read every slide, then report findings.

## Environment check

This skill works in both the PowerPoint add-in and chat. Identify which you're in before starting:

- **Add-in** — read from the live open deck.
- **Chat** — read from the uploaded `.pptx` file.

This is read-and-report only — no edits — so the workflow is identical in both.

## Workflow

### Read the deck

Pull text from every slide, keeping track of which slide each line came from. You'll need slide-level attribution for every finding ("$500M appears on slides 3 and 8, but slide 15 shows $485M"). A deck with 30 slides is too much to hold in working memory reliably — write the extracted text to a file so the number-checking script can process it.

The script expects markdown-ish input with slide markers. Format as:

```
## Slide 1
[slide 1 text content]

## Slide 2
[slide 2 text content]
```

### 1. Number consistency

Run the extraction script on what you collected:

```bash
python scripts/extract_numbers.py /tmp/deck_content.md --check
```

It normalizes units ($500M vs $500MM vs $500,000,000 → same number), categorizes values (revenue, EBITDA, multiples, margins), and flags when the same metric category shows conflicting values on different slides. This is the part most likely to catch something a human missed on the fifth read-through.

Beyond what the script flags, verify:
- Calculations are correct (totals sum, percentages add up, growth rates match the endpoints)
- Unit style is consistent — the deck should pick one of $M or $MM and stick with it
- Time periods are aligned — FY vs LTM vs quarterly, explicitly labeled

### 2. Data-narrative alignment

Map claims to the data that's supposed to support them. This is where decks go wrong quietly — someone edits the chart on slide 7 and forgets the narrative on slide 4.

- Trend statements ("declining margins") → does the chart actually go that direction?
- Market position claims ("#1 player") → revenue and share data support it?
- Plausibility — "#1 in a $100B market" with $200M revenue is 0.2% share; that's not #1

### 3. Language polish

IB decks have a register. Scan for anything that breaks it: casual phrasing ("pretty good", "a lot of"), contractions, exclamation points, vague quantifiers without numbers, inconsistent terminology for the same concept.

See `references/ib-terminology.md` for replacement patterns.

### 4. Visual and formatting QC

Run standard visual verification checks on each slide. You're looking for: missing chart source citations, missing axis labels, typography inconsistencies, number formatting drift (1,000 vs 1K within the same deck), date format drift, footnote and disclaimer gaps.

Visual verification catches overlaps, overflow, and contrast issues that don't show up in text extraction. Don't skip it — a chart with no source citation looks the same as a properly sourced one in the text dump.

## Output

Use `references/report-format.md` as the structure. Categorize by severity:

- **Critical** — number mismatches, factual errors, data contradicting narrative. These block client delivery.
- **Important** — language, missing sources, terminology drift. Should fix.
- **Minor** — font sizes, spacing, date formats. Polish.

Lead with criticals. If there aren't any, say so explicitly — "no number inconsistencies found" is a finding, not an absence of one.

Licence notice for ib-check-deck:
Licensed under the Apache License, Version 2.0: refs/APACHE-2.0.txt or https://www.apache.org/licenses/LICENSE-2.0


=== WHOLE TEXT: citation-hygiene ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2027-01-01 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/citation-hygiene/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: citation-hygiene
description: "Keep citations honest in business documents — every load-bearing claim sourced, links that actually contain the claim, the as-of dates that keep numbers honest, and the internal-vs-external sourcing rules for decks and memos. Use when asked check the sourcing in this deck, add citations to this doc, our slide says 'studies show' — which studies, or set citation norms for the team. Produces the claim-by-claim audit, the fixes (source found, claim softened, or cut), the citation format for the venue, and the team norm card."
---

# Citation Hygiene Skill

Business documents run on unsourced confidence: "studies show," "industry-standard," the market-size number nobody can trace, the chart with no as-of date. Each unsourced load-bearing claim is a small loan against credibility — called in the moment a skeptic asks "says who?" in front of the room. Citation hygiene is not academia: it's the practical discipline that every claim someone might *challenge or act on* carries its source, the link actually contains the claim (the classic drive-by cite doesn't), numbers wear their dates, and claims that can't be sourced get softened or cut *before* the meeting does it for you.

## What This Skill Produces

- **The claim audit** — the doc's load-bearing claims listed, each: sourced / sourceable / soften / cut
- **The fixes** — sources attached (verified to contain the claim — the [source-triangulation](../source-triangulation/SKILL.md) quick check), softenings drafted, the cut list
- **The venue format** — how citations look here: footnotes for memos, the source line for slides, links for docs
- **The norm card** — the team's three citation rules, postable

## Required Inputs

Ask for these if not provided:
- **The document** — and its stakes/venue (the board deck's bar differs from the team memo's; both have one)
- **Which claims are load-bearing** — the ones decisions or credibility rest on; hygiene triages (sourcing every sentence is academia cosplay — sourcing none is the current problem)
- **The available sources** — where the numbers came from (the analyst's model? a report? memory?) — "memory" is an honest answer that routes to softening
- **Internal-data provenance** — for internal numbers: which system, what query, as of when — internal claims need internal citations too ("revenue dashboard, July 15" beats "our data shows")

## Framework: The Hygiene Rules

1. **Triage by load-bearing:** the claims that carry the recommendation, the sizing, or the urgency get the audit; connective prose doesn't. The test: if challenged in the room, would the author need to defend it? Then it needs its source *now*, cheaply, instead of live, expensively.
2. **The link must contain the claim:** the drive-by cite — a link that discusses the topic but never states the number — is the most common citation fraud, usually accidental (the chain of paraphrase drifted). The verify step: open the source, find the sentence. Absent, the claim inherits the source's actual wording or loses the cite.
3. **Numbers wear dates and denominators:** "as of Q2 2026" on every market figure and internal metric ("40% growth" — of what, since when?); an undated number in a living deck becomes silently false on schedule. Internal numbers cite system + date ("CRM export, Jul 15") so the inevitable "that doesn't match my dashboard" resolves in seconds.
4. **Unsourceable claims soften or die:** the options, in order — find the source · soften to earned confidence ("we believe, based on [basis]" / "directionally," per the triangulation phrasing rules) · attribute honestly ("our estimate") · cut. What never survives: the bare assertion whose defense is hope.
5. **Venue formats keep it light:** slides get the small source line (source, date) per chart/claim · memos get footnotes or inline links · docs get links. The norm card is three lines: *load-bearing claims carry sources · numbers carry dates · "studies show" is banned without the study* — light enough to enforce, sharp enough to matter.

## Output Format

# Citation Audit: [document] — [N] load-bearing claims

## The Audit
| Claim | Status | Fix |
|---|---|---|
[Sourced ✓ (verified-contains) / softened to: "…" / internal-cited / cut]

## The Fixes Applied
[Sources attached in venue format · the softened phrasings · the cut list with the credibility logic]

## The Venue Format
[The citation style for this document type, shown]

## The Norm Card (post this)
[The three rules · the banned phrase list ("studies show", "industry-standard" unaccompanied)]

## Quality Checks

- [ ] Load-bearing claims were triaged from connective prose
- [ ] Every attached source was opened and verified to contain the claim
- [ ] Every number carries its date (and internal numbers their system)
- [ ] Unsourceable claims were softened or cut, never left bare
- [ ] The format matches the venue and stays light

## Anti-Patterns

- [ ] Do not cite everything — academia cosplay buries the load-bearing sources in noise
- [ ] Do not link topics — the link contains the claim or it's decoration
- [ ] Do not ship undated numbers — they're scheduled falsehoods
- [ ] Do not let "studies show" survive without the studies — it's the tell the whole audit exists for
- [ ] Do not defend unsourceable claims by intensity — soften, attribute, or cut; the room's skeptic is faster than you

## Example Trigger Phrases

- "Check the sourcing in this deck."
- "Does every claim in this memo have a source?"
- "Do these links actually say what we claim?"
- "Set citation norms for the team."

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/citation-hygiene.html

Licence notice for citation-hygiene:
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
