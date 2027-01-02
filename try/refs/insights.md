# Data into insight (consultant)
Seeing what the data means, not only what it says.

## Learn from these three
- data-analysis-standard: Four questions for every finding: what changed, why, so what, now what, with a stated confidence.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/data-analysis-standard/SKILL.md
- made-to-stick: Boils the finding down to one sentence with one number that people can repeat, then says its limits openly.
  Its whole text stands below. By wondelai, MIT, https://github.com/wondelai/skills/blob/HEAD/made-to-stick/SKILL.md
- validate-data: A trap list: doubled rows, half months against full ones, averages of averages, who is missing from the data.
  Its whole text stands below. By anthropics, Apache-2.0, https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/data/skills/validate-data/SKILL.md

## How a very good one is made
1. Write the question, the period and the normal level before looking at what moved.
2. Check the table: duplicates, gaps, half-finished months, and who is not in the data at all.
3. Split the move by region, customer type and channel; a flat total can hide two opposite trends.
4. Hold your best cause against one rival cause and show the figure that decides between them.
5. Say it in one sentence with one number, then the action and what the data cannot tell.

## Rules
- Each finding answers all four: what changed, why, what it means, what to do now.
- Every change names its period and what it is compared with, and both periods are complete.
- Confidence is marked high, medium or low, with the reason, and the blind spot is named.
- Bar charts start at zero and the chart title states the finding, not only the measure.

## Never
- Averaging the averages of groups of different size instead of going back to the raw rows.
- Trusting a jump of over 50% or a rate of exactly 0 or 100% without looking for an error.

## What comes out
Question and period, the finding in one or two sentences, one chart, the cause with its proof and the rival ruled out, confidence, actions with owner and date, what the data does not tell.


=== WHOLE TEXT: data-analysis-standard ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2027-01-01 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/data-analysis-standard/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: data-analysis-standard
description: "Structure a product data analysis, metric deep-dive, funnel analysis, or cohort study. Use when asked to analyse product metrics, investigate a drop in conversion, explain a data change to stakeholders, or find the root cause of a metric movement. Produces a structured analysis with question, root cause, confidence level, and recommended action."
---

# Data Analysis Standard Skill

Turn raw numbers into product decisions. Structure every analysis with a clear question, methodology, finding, and recommended action.

## Analysis Framework: The 4-Question Method

Every analysis starts here:
1. **What changed?** (describe the metric and its movement)
2. **Why did it change?** (root cause — segment, funnel step, cohort, channel)
3. **So what?** (business or product impact)
4. **Now what?** (recommended action with confidence level)

Never deliver data without answering all four. A chart with no narrative is not an analysis.

---

## Metric Triage Template

Use when a metric has moved unexpectedly:

```
METRIC: [Name]
MOVEMENT: [X% change over Y period]
BASELINE: [What was normal]

SEGMENTATION CHECK:
- By platform (iOS / Android / Web)?
- By user cohort (new / returning / power users)?
- By acquisition channel?
- By geography?
- By plan/tier?

ROOT CAUSE HYPOTHESIS:
1. [Most likely explanation] — Evidence: [data point]
2. [Alternative explanation] — Evidence: [data point]
3. [Ruling out] — Eliminated because: [reason]

CONCLUSION: [Single sentence answer to "why did this change?"]
CONFIDENCE: [High / Medium / Low] — based on [data available]
```

---

## Funnel Analysis Structure

| Stage | Metric | Current | Benchmark/Target | Drop-off % | Notes |
|---|---|---|---|---|---|
| [Top of funnel] | [Users] | [N] | [N] | — | |
| [Step 2] | [Users] | [N] | [N] | [X%] | |
| [Step 3] | [Users] | [N] | [N] | [X%] | |
| [Conversion] | [Users] | [N] | [N] | [X%] | |

**Biggest drop-off:** [Step X → Step Y] — Hypothesis: [reason]
**Recommended investigation:** [specific query or test]

---

## Cohort Analysis Guidelines

Always define:
- **Cohort definition:** [What groups users — signup week, first action, plan type]
- **Retention metric:** [What counts as retained — login, core action, revenue]
- **Retention window:** [D1, D7, D30, W4, M3, etc.]

Output a cohort retention table and annotate:
- Baseline retention for each cohort
- Cohorts that over/underperform and why (feature launch? campaign? seasonal?)
- Trend direction across cohorts (improving / declining / stable)

---

## Stakeholder Analysis Output Format

### [Analysis Title] — [Date]

**Question being answered:** [Specific question in plain English]
**Time period:** [Date range]
**Data source:** [Where data comes from]

**Finding:**
> [1–2 sentence plain-English summary of what the data shows]

**Key chart / table:** [Include or describe]

**Root cause:** [Best explanation with evidence]

**Confidence level:** [High / Medium / Low] — [reason]

**Recommended action:**
1. [Immediate action — owner, timeline]
2. [Investigation needed — what to check next]
3. [Monitoring — what metric to watch and at what cadence]

**What this analysis does NOT tell us:** [Important caveat — what data is missing or what can't be concluded]

---

## Required Inputs

Work from what is given. If any of these is missing, still produce the complete output: fill each gap with a reasonable assumption marked *(assumed, confirm)* and list those assumptions at the end. Ask a question first only when the core subject itself is missing (there is nothing to write about).
- **Metric or question** being investigated
- **Time period** (what changed, from when to when)
- **Data available** (which segments, sources, or queries you have access to)
- **Business context** (what decision this analysis informs)
- **Audience** (who will read this — exec / team / data team)

## Deeper Materials

This skill ships with support files — use them when they are available:

- **`references/analysis-integrity.md`** — Analysis Integrity: the Checks Between Query and Conclusion. Apply it while producing the output; it carries the calibration and judgment calls the method summary above compresses.
- **`templates/analysis-writeup.md`** — a fill-in version of the deliverable with the quality gates inline. Offer it when the user wants to work the document themselves rather than have it generated.

## Scoring Rubric (0–40)

Score any output of this skill before handing it over; 32+ is ship-quality.

| Dimension | 0 | 5 | 10 |
|---|---|---|---|
| Four-question completeness | Describes what changed and stops | Covers what/why but "so what / now what" are thin | All four answered with proportionate depth; the "now what" is decision-ready |
| Evidence behind the root cause | Root cause asserted from intuition | One supporting data point, alternatives unexamined | Root cause tested against at least one rival explanation, with the discriminating evidence shown |
| Uncertainty honesty | Reads as certain; no confidence statement | Confidence stated but not justified | Confidence level justified, and "what the data cannot tell us" names the real blind spots, not token ones |
| Actionability | Findings with no action | Action named but ownerless or dateless | Recommended action has an owner, a timeline, and a stated expected effect worth checking later |

## Quality Checks

- [ ] Analysis answers all 4 questions: what changed, why, so what, now what
- [ ] Root cause has evidence (not just hypothesis)
- [ ] Confidence level is stated and justified
- [ ] What the data cannot tell us is explicitly named
- [ ] Recommended action includes an owner and timeline

## Anti-Patterns

- [ ] Do not present correlations as causation — always state the distinction explicitly
- [ ] Do not report a metric movement without stating the time window and comparison baseline
- [ ] Do not skip the "so what" — raw observations without recommended actions are incomplete analysis
- [ ] Do not overstate confidence — label hypotheses clearly and note what data would be needed to confirm them
- [ ] Do not ignore segment breakdowns — aggregate metrics can mask opposing trends in sub-segments

## Guidelines

- Always state what the data *cannot* tell you — never oversell confidence
- Correlations are not causation — flag this every time
- If the user has no baseline, recommend establishing one before drawing conclusions
- Recommend the simplest chart for each finding: bar for comparison, line for trends, scatter for correlation, table for detailed breakdowns
- Always specify the time window — "conversion dropped" is meaningless without "from X to Y over Z period"

## Example Trigger Phrases

- "Analyse product metrics."
- "Investigate a drop in conversion."
- "Explain a data change to stakeholders."
- "Find the root cause of a metric movement."

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/data-analysis-standard.html

Licence notice for data-analysis-standard:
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


=== WHOLE TEXT: made-to-stick ===
From wondelai/skills. wondelai/skills, MIT. Copyright (c) 2025 Wondel.ai sp. z o.o.. Unchanged copy, read on 2026-12-30 at https://github.com/wondelai/skills/blob/HEAD/made-to-stick/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: made-to-stick
description: 'Load before you write or review a pitch, talk, tagline or announcement, explain an idea to non-experts, or make a dull message memorable, even with all the facts given. Use for "nobody remembers our pitch", "my presentation is boring". Overall website message: storybrand-messaging.'
license: MIT
metadata:
  author: wondelai
  version: "1.6.0"
---

# Made to Stick Framework

A framework for crafting ideas and messages that are understood, remembered, and drive lasting action. Based on decades of research into why some ideas survive and others die.

## Core Principle

**The Curse of Knowledge is the single greatest barrier to effective communication.** Once we know something, we can't imagine not knowing it—which makes us bad at explaining our ideas to others. Sticky ideas aren't born, they're made: the SUCCESs framework provides six principles that make any idea more memorable and impactful.

## Working a Case

Use this order when the request brings real material. Apply the six traits silently. Do not name them in the reply unless the user asks about them.

1. **Find who decides.** Name who must act on the message or pass it on, what they must do, and what they believe now. If several people decide, take away those already sure, say how much support is still missing, and write for the people who can give it.
2. **Test the user's diagnosis.** Check it against the material: the audience, the cause, the line they think works. Being liked, or being quoted without its meaning, does not show that a message works. Ask what people could say afterwards about who is speaking and what they should do. If the user is wrong, say so in the first lines, with the figures that decide it.
3. **Rebuild every figure from its source.** Match period, group and unit. Say what the number counts: measured or estimated, gross or net. Try to reproduce a wrong figure, so the user sees the slip. Test a comparison on the exact thing the draft describes, then show each total that a sceptic could pick, not only the one that helps. Show the working for every result, and the full cost of the yes you ask for.
4. **Write one sentence to pass on.** Say what happens and for whom, in one breath, with one number or one before-and-after pair. "Bring it back by Friday and you pay nothing" survives retelling; four figures do not. Move price, method and limits to the parts around it. If a line has been tested, repeat it word for word. A new twist on it has no proof behind it.
5. **Open on one real scene.** Take the most telling event in the material and keep the details that carry the stakes: the time, the deadline, the outcome. Add no detail the user did not give, however small. If the scene is an extreme case, say what is typical.
6. **Explain why it happens.** Put one plain picture of the mechanism in the text itself, not only in your notes, using things this audience handles. Turn any unit they do not use into one they do.
7. **Say the awkward limits yourself.** Two or three short sentences are enough: the misses, and whatever made the results look better than usual. Give a total before its parts, so nobody has to add up. Do not stack limits right before the key sentence. Follow them with a solid result, then the key sentence, then a direct request. Keep further limits for the prepared answers.
8. **Make short lines plain.** On a label, cover or slogan, lead with the action and its object, or with who and what. Say what to do, not what falls short. If it is costly to redo, prefer bare facts that stay true everywhere over a new clever phrase, and commit to one version. If it was never tested, say so. Suggest that a few outsiders read it before it is final. Fix what they misread, but do not count their liking it as proof.
9. **Write out every version in full.** For a second audience, place or date, give the whole text, not a list of edits. Read each one as if on its first day and on its last. If something changes in between, write the text for after the change too. Put each fact beside the place or step it belongs to.
10. **Clear what contradicts the message.** Look for a policy, a gap in supply, an old page or a manager's habit that makes it false. Anything harmful stops now, not at launch. Give each of the rest an owner and a date, counted back from the launch, without piling the work onto the last day. Say what happens if it slips. The people in charge must visibly do what the message asks.
11. **Protect the people in it.** Get consent for names, quotes and stories, and have a replacement if they refuse. Keep to the condition a person set. If they only want no name, keep the scene and its details, and ask the user to check with them whether it still gives them away. If someone asked to be left out, tell the speakers what to say when others raise it.
12. **Prepare for the no.** Answer an objection by granting what is true in it, then giving one checkable fact, not a new promise. Invite the doubter to check that fact in person if the user can arrange it. Add a smaller yes to offer if they hesitate.

Before sending, check:
- **Length:** plan the whole reply at about 85% of the limit, tables and drafts included, and each capped part the same way. Decide first what to leave out. Number the words of any line with a tiny limit, one by one. Do not print a word count you have not numbered. After the parts the user asked for, add only the few lines that could change the outcome.
- **Strength:** no claim goes past the record. "Not confirmed" is not "false", logged cases are not all cases, one person's estimate is not a result. Name whose estimate it is where the figure first appears, also in speech. Try to break every "all", "never" and "only". Mark approval nobody has given yet as a condition.
- **Agreement:** no part uses a figure another part rejects, no line undercuts your own numbers, and no answer does what it has just said it will not do. Sums must work with the digits shown.
- **Ear:** say each line aloud as a stranger, a joker and someone looking for a loophole. Remove double meanings, instructions that leave a risky case open, and ratios that are hard to say.
- **Coverage:** go back through the material. Every person, date, rule and odd remark is used, answered or flagged.

## Scoring

**Goal: 10/10.** Score any messaging (copy, presentations, campaigns, onboarding) by running the [Quick Diagnostic](#quick-diagnostic): rate each of the six traits 1-10, then map the 6-60 total to a band (50-60 = 9-10, extremely sticky; 35-49 = 7-8, strong; 20-34 = 4-6, forgettable; below 20 = ≤3, won't stick). If the format leaves no room for a trait (a tagline rarely carries a story), mark it n/a and scale: total = sum ÷ traits scored × 6. When the user asked for a score, a rating or an audit, state the current score, which traits scored lowest, and the specific fix from the diagnostic's Fix column, in plain words. For any other request, use the score to check your own work and leave it out of the reply.

## The SUCCESs Framework

**S**imple · **U**nexpected · **C**oncrete · **C**redible · **E**motional · **S**tories

**Not a checklist—a toolkit.** Not every sticky idea uses all six, but the stickiest ideas tend to use most of them—don't force all six onto a message that only needs two.

### 1. Simple

**Core concept:** Find the core of the idea and share it compactly. Simple ≠ dumbed down—it means ruthless prioritization: "if you say three things, you say nothing."

**The Commander's Intent:** if everything else goes wrong, what ONE thing must we accomplish? For messaging: if people remember ONE thing about your product, what should it be? **The inverted pyramid:** lead with the most important thing; readers who stop anywhere still got the core.

**Techniques for simplicity:**

| Technique | How It Works | Example |
|-----------|-------------|---------|
| **Core message** | Strip to the essential | Southwest: "THE low-fare airline" |
| **Analogy** | Explain new via known | "It's like Uber for dog walking" |
| **Generative** | Core idea that generates behavior | "Names, names, names" (local newspaper motto) |

**Application to product messaging:**

| Before (Complex) | After (Simple) |
|-------------------|----------------|
| "AI-powered, cloud-native customer engagement platform with omnichannel capabilities" | "Talk to all your customers in one place" |
| "We leverage machine learning algorithms to optimize conversion funnels" | "We find why visitors don't buy and fix it" |
| "Enterprise-grade project management with Gantt charts, resource allocation..." | "The simplest way to manage projects" |

**The test:** Can you explain it to a smart 12-year-old? **Warning:** don't simplify into emptiness—"we make the world better" is simple but meaningless.

See [references/simple.md](references/simple.md) when you can't reduce a message to one core idea—it has the Commander's Intent exercise, the inverted-pyramid pattern, and five "find the core" drills.

### 2. Unexpected

**Core concept:** Get attention by breaking patterns (surprise); hold attention by creating curiosity gaps (interest). The surprise must connect to the core message—identify the counterintuitive implication and communicate that.

**Example surprises:**

| Category | Expected | Unexpected (Sticky) |
|----------|----------|---------------------|
| **Product launch** | "Introducing our new feature" | "We removed your favorite feature. Here's why." |
| **Statistics** | "Obesity is growing" | "A bag of movie popcorn has more saturated fat than a bacon-and-eggs breakfast, Big Mac and fries, and steak dinner — combined" |
| **Value prop** | "Save money on insurance" | "15 minutes could save you 15%" (specific, unexpected) |

**Creating curiosity gaps** — open a gap in knowledge, create the desire to fill it:

| Technique | How It Works | Example |
|-----------|-------------|---------|
| **Question** | Ask what they don't know | "What's the #1 reason startups fail?" |
| **Prediction** | Ask them to predict | "How many X do you think...?" |
| **Mystery** | Present a puzzle, delay the resolution | "Nordstrom once refunded a set of tires. They don't sell tires." |
| **Challenge** | Violate assumptions | "Everything you know about X is wrong" |

**Anti-pattern:** Gimmicky surprise without substance.

See [references/unexpected.md](references/unexpected.md) when a message reads as predictable—it has techniques for finding the counterintuitive angle and engineering curiosity gaps.

### 3. Concrete

**Core concept:** Use sensory language and specific details instead of abstract concepts. Abstraction kills memorability; the more concrete and specific the idea, the stickier it becomes.

**Abstract vs. Concrete:**

| Abstract | Concrete |
|----------|----------|
| "Improve customer experience" | "Customers get their order in 30 minutes, still hot" |
| "Increase engagement" | "Users open the app 8 times a day" |
| "Optimize efficiency" | "Reduce report generation from 4 hours to 10 minutes" |
| "World-class support" | "Call us and a human answers in under 60 seconds" |
| "Scalable solution" | "Handle 10,000 users on day one without code changes" |

**The Velcro theory of memory:** concrete ideas have more "hooks"—"bicycle" is easier to remember than "vehicle" because you can picture it.

**Techniques for concreteness:**

| Technique | How It Works | Example |
|-----------|-------------|---------|
| **Specific numbers** | Replace "a lot" with exact figures | "2,347 customers" not "thousands" |
| **Sensory language** | Engage senses | "Crispy, not crunchy" |
| **Concrete example** | Replace category with a real instance | "Like John, a 35-year-old teacher in Denver" |
| **Before/after** | Tangible transformation | "Before: 4 hours. After: 10 minutes." |

**Application:** features → outcomes; percentages → real numbers with their base and period ("saves 40%" → "saves 16 hours/month"); categories → specific examples ("restaurants" → "pizza shops in Brooklyn"); demos > feature lists.

See [references/concrete.md](references/concrete.md) when a message stays abstract—it has sensory-language drills and the abstract-to-concrete conversion process.

### 4. Credible

**Core concept:** Help people believe your idea using external credibility (authorities, credentials) and internal credibility (vivid details, human-scale statistics, testable claims)—internal is more powerful.

**External credibility:**

| Source | How It Works | Example |
|--------|-------------|---------|
| **Authorities** | Expert endorsement | "Recommended by Harvard Business Review" |
| **Anti-authorities** | Real people with experience | "Here's what a customer with the same problem found" |
| **Credentials** | Verifiable achievements | "10 years experience, SOC 2 certified" |

**Internal credibility:**

| Technique | How It Works | Example |
|-----------|-------------|---------|
| **Vivid details** | Real specifics from the material make it believable | "On Tuesday at 3pm, in the conference room on the 4th floor..." |
| **Human-scale statistics** | Relate numbers to experience | Not "10TB of data" but "the text of about 10 million books" |
| **The Sinatra Test** | One case so hard that it settles the doubt about easier ones | "If I can make it there, I can make it anywhere" |
| **Testable credential** | Let them verify | "Try it free for 14 days" |

**The Sinatra Test:** one reference so impressive it handles all objections—"We secured the White House" (security), "We handle Super Bowl traffic" (scalability), "Used by Apple, Google, and Microsoft" (quality).

**Making statistics stick:** put them in a context people understand—not "37 grams of saturated fat" but "more saturated fat than a bacon-and-eggs breakfast, a Big Mac and fries, and a steak dinner combined."

**Specific must also be true:** precise numbers, named customers, and quotes persuade because readers assume they were checked. Take them from the user; when a fact is missing, leave a labelled gap such as `[hours saved: ask]` instead of a plausible detail. Figures and names in this skill's examples are illustrative.

See [references/credible.md](references/credible.md) when a claim sounds unbelievable—it has authority types, the Sinatra Test, and methods for making statistics human-scale.

### 5. Emotional

**Core concept:** Make people feel something, because analysis alone rarely moves them. Large statistics numb; one person's story inspires action. A sceptic with a budget still needs the sums, so give both. Mother Teresa principle: "If I look at the mass, I will never act. If I look at the one, I will."

**Emotional appeals:**

| Approach | How It Works | Example |
|----------|-------------|---------|
| **Individual focus** | One person's story > statistics | "Meet Sarah, who..." > "10,000 people affected" |
| **Self-interest** | "What's in it for me?" | WIIFM: features → personal benefits |
| **Identity** | "What would someone like me do?" | "Texans don't litter" (Don't Mess with Texas) |
| **Maslow's hierarchy** | Appeal to the right level | Security, belonging, esteem, self-actualization |

**The identity approach:** people often decide on identity as well as calculation—frame your product as consistent with who they want to be:

| Identity Frame | Product | Message |
|---------------|---------|---------|
| "I'm an innovative leader" | SaaS tool | "For teams that move fast" |
| "I care about my health" | Food product | "Made with ingredients you can pronounce" |
| "I'm a serious professional" | B2B service | "The tool Fortune 500 CTOs rely on" |

**Avoid the "semantic stretch":** an emotional word used for everything stops meaning anything ("unique", "revolutionary", "world-class"). Drop the worn-out word and tie the message to a fresh, specific feeling, the way "Honoring the Game" replaced a diluted "sportsmanship."

See [references/emotional.md](references/emotional.md) when a message is all logic and no feeling—it has the individual-focus, identity, and self-interest appeal frameworks.

### 6. Stories

**Core concept:** Stories are flight simulators for the brain: they simulate experience, inspire action, and stay memorable through narrative structure. A story must carry the core message: if people retell it and the point is missing, replace it. One story shows what can happen, not how often.

**Three story plots that work:**

| Plot | Structure | When to Use | Example |
|------|-----------|-------------|---------|
| **Challenge** | Protagonist overcomes obstacle | Inspire courage, perseverance | "We started in a garage..." |
| **Connection** | People bridging a gap | Inspire tolerance, teamwork | "A customer helped another customer..." |
| **Creativity** | Novel solution to problem | Inspire innovation, thinking | "We tried X, Y, Z... then discovered..." |

**Story structure for product messaging:** character (relatable customer) → problem (emotional) → journey (what they tried, concrete) → solution (how your product helped, specific) → outcome (measurable + emotional).

**Example:**
> "Sarah ran a 10-person design agency. Her team spent 4 hours every Friday compiling client reports from 5 different tools. She'd tried hiring an intern, building spreadsheets, even a custom tool. Nothing worked. Then she found [Product]. Now reports generate in 10 minutes. Last Friday, her team left at 3pm for the first time in years."

**Spotting stories in the wild:** support tickets (problems + resolutions), sales calls (objections + breakthroughs), user interviews (before/after moments), internal Slack (team wins).

See [references/stories.md](references/stories.md) when you need to build a narrative—it has the three story plots, the product-story structure, and methods for collecting real stories.

## The Curse of Knowledge

**How it manifests:** jargon your audience doesn't know; skipping context that seems "obvious"; assuming your audience sees what you see; over-abstracting because you know the specifics.

**Solutions:** test messaging with outsiders (not your team); use concrete language, not abstractions; tell stories, not bullet points; ask "would my mom understand this?"

See [references/curse-of-knowledge.md](references/curse-of-knowledge.md) when your own message reads clearly but lands flat on others—it has diagnosis and remedies for shared-context blind spots.

## Applying SUCCESs to Product

### Landing Pages
- **Simple:** one clear value proposition above the fold
- **Unexpected:** counterintuitive claim or statistic
- **Concrete:** specific outcome ("save 4 hours/week" not "save time")
- **Credible:** customer logos, specific testimonials
- **Emotional + Stories:** customer pain point and transformation narrative

### Product Demos
- **Simple:** show ONE core workflow, not every feature
- **Unexpected:** start with the "aha moment", not a tour
- **Concrete:** use real data, not "Lorem ipsum"
- **Credible:** show how [specific company] uses it
- **Emotional + Stories:** "Let me show you what happens when [customer] has this problem..."

### Onboarding
- **Simple:** one action per screen
- **Unexpected:** delight with a quick win early
- **Concrete:** show real results, not abstract promises
- **Credible:** "Join 5,000 teams already using..."
- **Emotional + Stories:** celebrate first success; "here's how [user] got started..."

See [references/applications.md](references/applications.md) when applying SUCCESs to a specific format—it has element-by-element tables, fill-in templates, and before/after examples for landing pages, demos, onboarding, presentations, email campaigns, internal comms, and documentation. See [references/case-studies.md](references/case-studies.md) for full worked teardowns (JFK's moonshot, Don't Mess with Texas, the Nordstrom tires) when you want to see all six traits operating together in a famous message.

## Common Mistakes

| Mistake | Why It Fails | Fix |
|---------|-------------|------|
| **Burying the lead** | Core message lost in details | Commander's Intent: what's the ONE thing? |
| **Feature listing** | No emotional connection | Tell customer stories, show transformations |
| **Jargon** | Curse of Knowledge | Test with outsiders |

## Quick Diagnostic

The single scoring instrument. Score each trait 1-10, fix the lowest, then re-score:

| Trait | Question | If weak | Fix |
|-------|----------|---------|-----|
| **Simple** | Can I state the core in one sentence? | Too complex | Find the Commander's Intent |
| **Unexpected** | Would this surprise someone? | Predictable = forgettable | Find the counterintuitive angle |
| **Concrete** | Can I picture it happening? | Too abstract | Add true, specific details from the material |
| **Credible** | Why should someone believe this? | No credibility | Add proof, examples, Sinatra Test |
| **Emotional** | Does it make me feel something? | Purely logical | Lead with one real person; add figures only for readers who must check the sums |
| **Stories** | Is there a story? | List of facts | Wrap in character + problem + resolution |

Sum the six scores and band per [Scoring](#scoring) above.

## Further Reading

For the complete framework and research:

- [*"Made to Stick"*](https://www.amazon.com/Made-Stick-Ideas-Survive-Others/dp/1400064287?tag=wondelai00-20) by Chip Heath & Dan Heath
- [*"Switch"*](https://www.amazon.com/Switch-Change-Things-When-Hard/dp/0385528752?tag=wondelai00-20) by Chip Heath & Dan Heath (companion: how to make change stick)

## About the Authors

**Chip Heath** is a professor emeritus at Stanford Graduate School of Business, and **Dan Heath** is a senior fellow at Duke University's CASE center. Together they have written four New York Times bestsellers; *Made to Stick* spent over two years on the list, and its SUCCESs framework is used by educators, marketers, nonprofits, and product teams worldwide.

Licence notice for made-to-stick:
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


=== WHOLE TEXT: validate-data ===
From anthropics/knowledge-work-plugins. anthropics/knowledge-work-plugins, Apache-2.0. Unchanged copy, read on 2026-12-30 at https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/data/skills/validate-data/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: validate-data
description: QA an analysis before sharing -- methodology, accuracy, and bias checks. Use when reviewing an analysis before a stakeholder presentation, spot-checking calculations and aggregation logic, verifying a SQL query's results look right, or assessing whether conclusions are actually supported by the data.
argument-hint: "<analysis to review>"
---

# /validate-data - Validate Analysis Before Sharing

> If you see unfamiliar placeholders or need to check which tools are connected, see [CONNECTORS.md](../../CONNECTORS.md).

Review an analysis for accuracy, methodology, and potential biases before sharing with stakeholders. Generates a confidence assessment and improvement suggestions.

## Usage

```
/validate-data <analysis to review>
```

The analysis can be:
- A document or report in the conversation
- A file (markdown, notebook, spreadsheet)
- SQL queries and their results
- Charts and their underlying data
- A description of methodology and findings

## Workflow

### 1. Review Methodology and Assumptions

Examine:

- **Question framing**: Is the analysis answering the right question? Could the question be interpreted differently?
- **Data selection**: Are the right tables/datasets being used? Is the time range appropriate?
- **Population definition**: Is the analysis population correctly defined? Are there unintended exclusions?
- **Metric definitions**: Are metrics defined clearly and consistently? Do they match how stakeholders understand them?
- **Baseline and comparison**: Is the comparison fair? Are time periods, cohort sizes, and contexts comparable?

### 2. Run the Pre-Delivery QA Checklist

Work through the checklist below — data quality, calculation, reasonableness, and presentation checks.

### 3. Check for Common Analytical Pitfalls

Systematically review against the detailed pitfall catalog below (join explosion, survivorship bias, incomplete period comparison, denominator shifting, average of averages, timezone mismatches, selection bias).

### 4. Verify Calculations and Aggregations

Where possible, spot-check:

- Recalculate a few key numbers independently
- Verify that subtotals sum to totals
- Check that percentages sum to 100% (or close to it) where expected
- Confirm that YoY/MoM comparisons use the correct base periods
- Validate that filters are applied consistently across all metrics

Apply the result sanity-checking techniques below (magnitude checks, cross-validation, red-flag detection).

### 5. Assess Visualizations

If the analysis includes charts:

- Do axes start at appropriate values (zero for bar charts)?
- Are scales consistent across comparison charts?
- Do chart titles accurately describe what's shown?
- Could the visualization mislead a quick reader?
- Are there truncated axes, inconsistent intervals, or 3D effects that distort perception?

### 6. Evaluate Narrative and Conclusions

Review whether:

- Conclusions are supported by the data shown
- Alternative explanations are acknowledged
- Uncertainty is communicated appropriately
- Recommendations follow logically from findings
- The level of confidence matches the strength of evidence

### 7. Suggest Improvements

Provide specific, actionable suggestions:

- Additional analyses that would strengthen the conclusions
- Caveats or limitations that should be noted
- Better visualizations or framings for key points
- Missing context that stakeholders would want

### 8. Generate Confidence Assessment

Rate the analysis on a 3-level scale:

**Ready to share** -- Analysis is methodologically sound, calculations verified, caveats noted. Minor suggestions for improvement but nothing blocking.

**Share with noted caveats** -- Analysis is largely correct but has specific limitations or assumptions that must be communicated to stakeholders. List the required caveats.

**Needs revision** -- Found specific errors, methodological issues, or missing analyses that should be addressed before sharing. List the required changes with priority order.

## Output Format

```
## Validation Report

### Overall Assessment: [Ready to share | Share with caveats | Needs revision]

### Methodology Review
[Findings about approach, data selection, definitions]

### Issues Found
1. [Severity: High/Medium/Low] [Issue description and impact]
2. ...

### Calculation Spot-Checks
- [Metric]: [Verified / Discrepancy found]
- ...

### Visualization Review
[Any issues with charts or visual presentation]

### Suggested Improvements
1. [Improvement and why it matters]
2. ...

### Required Caveats for Stakeholders
- [Caveat that must be communicated]
- ...
```

---

## Pre-Delivery QA Checklist

Run through this checklist before sharing any analysis with stakeholders.

### Data Quality Checks

- [ ] **Source verification**: Confirmed which tables/data sources were used. Are they the right ones for this question?
- [ ] **Freshness**: Data is current enough for the analysis. Noted the "as of" date.
- [ ] **Completeness**: No unexpected gaps in time series or missing segments.
- [ ] **Null handling**: Checked null rates in key columns. Nulls are handled appropriately (excluded, imputed, or flagged).
- [ ] **Deduplication**: Confirmed no double-counting from bad joins or duplicate source records.
- [ ] **Filter verification**: All WHERE clauses and filters are correct. No unintended exclusions.

### Calculation Checks

- [ ] **Aggregation logic**: GROUP BY includes all non-aggregated columns. Aggregation level matches the analysis grain.
- [ ] **Denominator correctness**: Rate and percentage calculations use the right denominator. Denominators are non-zero.
- [ ] **Date alignment**: Comparisons use the same time period length. Partial periods are excluded or noted.
- [ ] **Join correctness**: JOIN types are appropriate (INNER vs LEFT). Many-to-many joins haven't inflated counts.
- [ ] **Metric definitions**: Metrics match how stakeholders define them. Any deviations are noted.
- [ ] **Subtotals sum**: Parts add up to the whole where expected. If they don't, explain why (e.g., overlap).

### Reasonableness Checks

- [ ] **Magnitude**: Numbers are in a plausible range. Revenue isn't negative. Percentages are between 0-100%.
- [ ] **Trend continuity**: No unexplained jumps or drops in time series.
- [ ] **Cross-reference**: Key numbers match other known sources (dashboards, previous reports, finance data).
- [ ] **Order of magnitude**: Total revenue is in the right ballpark. User counts match known figures.
- [ ] **Edge cases**: What happens at the boundaries? Empty segments, zero-activity periods, new entities.

### Presentation Checks

- [ ] **Chart accuracy**: Bar charts start at zero. Axes are labeled. Scales are consistent across panels.
- [ ] **Number formatting**: Appropriate precision. Consistent currency/percentage formatting. Thousands separators where needed.
- [ ] **Title clarity**: Titles state the insight, not just the metric. Date ranges are specified.
- [ ] **Caveat transparency**: Known limitations and assumptions are stated explicitly.
- [ ] **Reproducibility**: Someone else could recreate this analysis from the documentation provided.

## Common Data Analysis Pitfalls

### Join Explosion

**The problem**: A many-to-many join silently multiplies rows, inflating counts and sums.

**How to detect**:
```sql
-- Check row count before and after join
SELECT COUNT(*) FROM table_a;  -- 1,000
SELECT COUNT(*) FROM table_a a JOIN table_b b ON a.id = b.a_id;  -- 3,500 (uh oh)
```

**How to prevent**:
- Always check row counts after joins
- If counts increase, investigate the join relationship (is it really 1:1 or 1:many?)
- Use `COUNT(DISTINCT a.id)` instead of `COUNT(*)` when counting entities through joins

### Survivorship Bias

**The problem**: Analyzing only entities that exist today, ignoring those that were deleted, churned, or failed.

**Examples**:
- Analyzing user behavior of "current users" misses churned users
- Looking at "companies using our product" ignores those who evaluated and left
- Studying properties of "successful" outcomes without "unsuccessful" ones

**How to prevent**: Ask "who is NOT in this dataset?" before drawing conclusions.

### Incomplete Period Comparison

**The problem**: Comparing a partial period to a full period.

**Examples**:
- "January revenue is $500K vs. December's $800K" -- but January isn't over yet
- "This week's signups are down" -- checked on Wednesday, comparing to a full prior week

**How to prevent**: Always filter to complete periods, or compare same-day-of-month / same-number-of-days.

### Denominator Shifting

**The problem**: The denominator changes between periods, making rates incomparable.

**Examples**:
- Conversion rate improves because you changed how you count "eligible" users
- Churn rate changes because the definition of "active" was updated

**How to prevent**: Use consistent definitions across all compared periods. Note any definition changes.

### Average of Averages

**The problem**: Averaging pre-computed averages gives wrong results when group sizes differ.

**Example**:
- Group A: 100 users, average revenue $50
- Group B: 10 users, average revenue $200
- Wrong: Average of averages = ($50 + $200) / 2 = $125
- Right: Weighted average = (100*$50 + 10*$200) / 110 = $63.64

**How to prevent**: Always aggregate from raw data. Never average pre-aggregated averages.

### Timezone Mismatches

**The problem**: Different data sources use different timezones, causing misalignment.

**Examples**:
- Event timestamps in UTC vs. user-facing dates in local time
- Daily rollups that use different cutoff times

**How to prevent**: Standardize all timestamps to a single timezone (UTC recommended) before analysis. Document the timezone used.

### Selection Bias in Segmentation

**The problem**: Segments are defined by the outcome you're measuring, creating circular logic.

**Examples**:
- "Users who completed onboarding have higher retention" -- obviously, they self-selected
- "Power users generate more revenue" -- they became power users BY generating revenue

**How to prevent**: Define segments based on pre-treatment characteristics, not outcomes.

### Other Statistical Traps

- **Simpson's paradox**: Trend reverses when data is aggregated vs. segmented
- **Correlation presented as causation** without supporting evidence
- **Small sample sizes** leading to unreliable conclusions
- **Outliers disproportionately affecting averages** (should medians be used instead?)
- **Multiple testing / cherry-picking** significant results
- **Look-ahead bias**: Using future information to explain past events
- **Cherry-picked time ranges** that favor a particular narrative

## Result Sanity Checking

### Magnitude Checks

For any key number in your analysis, verify it passes the "smell test":

| Metric Type | Sanity Check |
|---|---|
| User counts | Does this match known MAU/DAU figures? |
| Revenue | Is this in the right order of magnitude vs. known ARR? |
| Conversion rates | Is this between 0% and 100%? Does it match dashboard figures? |
| Growth rates | Is 50%+ MoM growth realistic, or is there a data issue? |
| Averages | Is the average reasonable given what you know about the distribution? |
| Percentages | Do segment percentages sum to ~100%? |

### Cross-Validation Techniques

1. **Calculate the same metric two different ways** and verify they match
2. **Spot-check individual records** -- pick a few specific entities and trace their data manually
3. **Compare to known benchmarks** -- match against published dashboards, finance reports, or prior analyses
4. **Reverse engineer** -- if total revenue is X, does per-user revenue times user count approximately equal X?
5. **Boundary checks** -- what happens when you filter to a single day, a single user, or a single category? Are those micro-results sensible?

### Red Flags That Warrant Investigation

- Any metric that changed by more than 50% period-over-period without an obvious cause
- Counts or sums that are exact round numbers (suggests a filter or default value issue)
- Rates exactly at 0% or 100% (may indicate incomplete data)
- Results that perfectly confirm the hypothesis (reality is usually messier)
- Identical values across time periods or segments (suggests the query is ignoring a dimension)

## Documentation Standards for Reproducibility

### Analysis Documentation Template

Every non-trivial analysis should include:

```markdown
## Analysis: [Title]

### Question
[The specific question being answered]

### Data Sources
- Table: [schema.table_name] (as of [date])
- Table: [schema.other_table] (as of [date])
- File: [filename] (source: [where it came from])

### Definitions
- [Metric A]: [Exactly how it's calculated]
- [Segment X]: [Exactly how membership is determined]
- [Time period]: [Start date] to [end date], [timezone]

### Methodology
1. [Step 1 of the analysis approach]
2. [Step 2]
3. [Step 3]

### Assumptions and Limitations
- [Assumption 1 and why it's reasonable]
- [Limitation 1 and its potential impact on conclusions]

### Key Findings
1. [Finding 1 with supporting evidence]
2. [Finding 2 with supporting evidence]

### SQL Queries
[All queries used, with comments]

### Caveats
- [Things the reader should know before acting on this]
```

### Code Documentation

For any code (SQL, Python) that may be reused:

```python
"""
Analysis: Monthly Cohort Retention
Author: [Name]
Date: [Date]
Data Source: events table, users table
Last Validated: [Date] -- results matched dashboard within 2%

Purpose:
    Calculate monthly user retention cohorts based on first activity date.

Assumptions:
    - "Active" means at least one event in the month
    - Excludes test/internal accounts (user_type != 'internal')
    - Uses UTC dates throughout

Output:
    Cohort retention matrix with cohort_month rows and months_since_signup columns.
    Values are retention rates (0-100%).
"""
```

### Version Control for Analyses

- Save queries and code in version control (git) or a shared docs system
- Note the date of the data snapshot used
- If an analysis is re-run with updated data, document what changed and why
- Link to prior versions of recurring analyses for trend comparison

## Examples

```
/validate-data Review this quarterly revenue analysis before I send it to the exec team: [analysis]
```

```
/validate-data Check my churn analysis -- I'm comparing Q4 churn rates to Q3 but Q4 has a shorter measurement window
```

```
/validate-data Here's a SQL query and its results for our conversion funnel. Does the logic look right? [query + results]
```

## Tips

- Run /validate-data before any high-stakes presentation or decision
- Even quick analyses benefit from a sanity check -- it takes a minute and can save your credibility
- If the validation finds issues, fix them and re-validate
- Share the validation output alongside your analysis to build stakeholder confidence

Licence notice for validate-data:
Licensed under the Apache License, Version 2.0: refs/APACHE-2.0.txt or https://www.apache.org/licenses/LICENSE-2.0
