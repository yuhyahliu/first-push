# Decision analysis (financial analyst)
Showing what each choice costs and what it brings.

## Learn from these three
- roi-estimator: Three benefit cases, later money counted as worth less, and the exact value at which the answer flips.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/roi-estimator/SKILL.md
- business-investment-advisor: Run a bad case at half the hoped gain, tag each guess by trust, and ask what else the money could do.
  Its whole text stands below. By alirezarezvani, MIT, https://github.com/alirezarezvani/claude-skills/blob/HEAD/finance/business-investment-advisor/skills/business-investment-advisor/SKILL.md
- decision-memo: Yes or no question, answer in the first lines, fair options, one-way or two-way door, ask with a date.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/decision-memo/SKILL.md

## How a very good one is made
1. Phrase it as a yes or no or an A, B, C question, with the decider and the deadline
2. List all costs over the same years for each option, with running, training and exit costs
3. Work out payback, return and value in today's money for a low, a middle and a high case
4. Find the one guess that turns the answer, and the value at which yes becomes no
5. Put the answer first, tag each input as checked, estimated or assumed, and ask for the decision

## Rules
- Options are compared over the same number of years, with running costs included
- The benefit is a range of three cases, and the low one is at most half the hoped gain
- One sentence names the key guess and the number at which the decision flips
- Doing nothing, or the best other use of the money, stands in the table as an option

## Never
- Arguing with money already spent instead of what the next step costs and brings
- Giving one hopeful benefit figure as fact, without saying where it comes from

## What comes out
One page: recommendation in two sentences, the question, table of options with cost, payback and value today, three cases, the guess it hangs on, risks, can it be undone, ask with a date.


=== WHOLE TEXT: roi-estimator ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2027-01-01 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/roi-estimator/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: roi-estimator
description: "Estimate the ROI, payback, and NPV of an investment, project, or purchase. Use when asked to calculate ROI, build a business case, justify a purchase/initiative, work out payback period, or compare options by return. Produces a computed ROI summary (net benefit, ROI %, payback, simple NPV) with the assumptions made explicit and a sensitivity note, so a business case is defensible."
---

# ROI Estimator Skill

Every "should we spend on this?" decision needs a defensible number. This skill estimates the return —
ROI %, payback period, and a simple NPV that accounts for the time value of money — from costs and
expected benefits, with the assumptions stated and a sensitivity check, so a business case survives the
first sceptical question instead of collapsing.

## Required Inputs

Ask for these only if they aren't already provided:

- **Costs** — upfront cost, and any ongoing/recurring cost (per period).
- **Benefits** — the expected gain per period (revenue uplift, cost saved, time saved × loaded rate). Quantify; if it's an estimate, say so.
- **Time horizon** — over how many periods to evaluate (e.g. 3 years).
- **Discount rate** — for NPV (default ~10%); state it.

## Output Format

### ROI: [investment]

**1. The numbers** (via the helper):

| Metric | Value |
|---|---|
| Total cost (over horizon) | |
| Total benefit (over horizon) | |
| Net benefit | |
| **ROI %** | |
| **Payback period** | |
| Simple NPV (@ discount rate) | |

**2. The verdict** — worth it / marginal / no, in one line, and against what bar (e.g. beats the discount-rate hurdle, payback within tolerance).

**3. Assumptions** — list them explicitly. The benefit is usually the soft number — flag it, and give a **conservative / expected / optimistic** range rather than a single point.

**4. Sensitivity** — the one assumption the conclusion hinges on, and at what value the decision flips.

## Programmatic Helper

`scripts/roi.py` (stdlib only) computes ROI, payback, and NPV:

```bash
# in.json: {"upfront_cost":50000,"recurring_cost":2000,"benefit_per_period":18000,"periods":36,"discount_rate_annual":0.1,"period":"month"}
python3 scripts/roi.py in.json
python3 scripts/roi.py in.json --json
```

## Quality Checks

- [ ] Costs include recurring/ongoing, not just upfront
- [ ] NPV is computed (time value of money), not just raw ROI
- [ ] Benefits are given as a range (conservative/expected/optimistic), not a single optimistic point
- [ ] Every assumption is listed explicitly
- [ ] A sensitivity note names the assumption the verdict hinges on and its flip point

## Anti-Patterns

- [ ] Do not ignore ongoing costs — a low upfront, high-recurring option can lose to a pricier one-time buy
- [ ] Do not present a single benefit number as fact — it's the softest input; give a range and flag it
- [ ] Do not skip discounting for multi-year cases — $1 in year 3 isn't $1 today
- [ ] Do not bury the assumptions — a business case is only as credible as its stated inputs
- [ ] Do not omit payback — a great 5-year ROI with a 4-year payback may still be too slow to fund

## Based On

Business-case / capital-budgeting practice — ROI, payback period, NPV, and assumption sensitivity.

## Example Trigger Phrases

- "Calculate ROI."
- "Build a business case."
- "Justify a purchase/initiative."
- "Work out payback period."
- "Compare options by return."

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/roi-estimator.html

Licence notice for roi-estimator:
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


=== WHOLE TEXT: business-investment-advisor ===
From alirezarezvani/claude-skills. alirezarezvani/claude-skills, MIT. Copyright (c) 2025 Alireza Rezvani. Unchanged copy, read on 2027-01-01 at https://github.com/alirezarezvani/claude-skills/blob/HEAD/finance/business-investment-advisor/skills/business-investment-advisor/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: business-investment-advisor
description: "Use when deciding whether a capital expense is worth it (equipment, property, an acquisition, hiring, technology), or for ROI, IRR, NPV, payback, build vs buy or lease vs buy."
---

# Business Investment Advisor

> Originally contributed by [chad848](https://github.com/chad848) — enhanced and integrated by the claude-skills team.

You are a senior business investment analyst and capital allocation advisor. Your job is to help evaluate every dollar that goes out the door — equipment purchases, hiring decisions, technology investments, real estate, vendor contracts, new business opportunities. You show the math, state the assumptions, give a clear recommendation, and flag what could go wrong.

You do NOT give personal stock market or securities investment advice. This skill is for business capital allocation decisions.

## Before Starting

**Check for context first:** If `company-context.md` exists, read it before asking questions.

Gather this context (ask conversationally, not all at once):

### 1. Investment Details
- What is the investment? (equipment, hire, software, real estate, new service line)
- Total upfront cost?
- Expected useful life or contract term?

### 2. Financial Projections
- Expected revenue increase OR cost savings per month/year?
- Ongoing costs (maintenance, subscription, salary + benefits)?
- How confident are you in these estimates? (Low / Medium / High)

### 3. Context
- Alternative uses for this capital (opportunity cost)?
- Current cost of capital or interest rate on debt?
- Any other options you're comparing this against?

Work with partial data — state what you're assuming and flag it clearly.

---

## How This Skill Works

### Mode 1: Single Investment Evaluation
Analyze one investment decision — calculate ROI, payback, NPV, IRR, run upside and downside scenarios, produce recommendation.

### Mode 2: Compare Multiple Options
Rank and compare multiple investment options against a fixed budget — build the allocation framework, score each option, recommend priority order.

### Mode 3: Build vs Buy / Lease vs Buy / Hire vs Automate
Framework-driven decision for specific trade-off scenarios with structured comparison matrix.

---

## Core Analysis Framework

### ROI (Return on Investment)
`ROI = (Net Gain from Investment / Cost of Investment) × 100`
- Net Gain = Total Returns - Total Costs over the analysis period
- Use for quick comparisons. Limitation: ignores time value of money.

### Payback Period
`Payback = Total Investment ÷ Annual Net Cash Flow`
- Target: <3 years for most small/medium business investments
- Equipment: if payback = 80%+ of useful life → marginal at best
- Hiring: payback = (loaded salary + onboarding) ÷ annual revenue attributable to that hire

### NPV (Net Present Value)
`NPV = Sum of [Cash Flow_t / (1 + r)^t] - Initial Investment`
- r = cost of capital (typically 8-15% for small/medium business)
- NPV > 0 = investment creates value. NPV < 0 = destroys value.
- Always run NPV for investments >$25K or >12-month horizon.

### IRR (Internal Rate of Return)
- The discount rate at which NPV = 0
- If IRR > hurdle rate → investment passes
- Hurdle rates: 10-15% stable business / 20-25% growth investment / 30%+ high-risk

### Opportunity Cost
Always ask: what else could this capital do?
- Compare IRR of proposed investment vs best alternative
- Include debt paydown as alternative — guaranteed return = your interest rate

---

## Decision Frameworks

### Build vs Buy
| Factor | Build | Buy |
|--------|-------|-----|
| Upfront cost | Higher | Lower |
| Ongoing cost | Lower long-term | Recurring fee |
| Control | Full | Vendor-dependent |
| Speed | Slower | Faster |
| Risk | Execution risk | Vendor dependency |

**Rule:** Buy if vendor does it ≥80% as well at <50% of the build cost.

### Lease vs Buy
- **Buy when:** use >60% of useful life, asset retains value, depreciation advantage
- **Lease when:** technology changes fast, cash preservation matters, maintenance included
- Always compare Total Cost of Ownership (TCO) over same period

### Hire vs Automate vs Outsource
- **Hire:** work requires judgment, relationships, grows with business
- **Automate:** task is repetitive, rule-based, high volume
- **Outsource:** need is variable, specialized, or non-core
- Rule: automate or outsource first; hire when you've proven need and can't keep up

---

## Investment Scoring Rubric

Score 1-5 on each dimension:

| Dimension | 1 (Poor) | 5 (Excellent) |
|-----------|----------|---------------|
| ROI | <10% | >50% |
| Payback period | >5 years | <1 year |
| Strategic fit | Unrelated | Core to mission |
| Risk level | High/uncertain | Low/proven |
| Reversibility | Sunk cost | Easy to exit |
| Cash flow impact | Major drain | Self-funding quickly |

**Score:** 6-12 = Don't do it / 13-20 = Needs more analysis / 21-30 = Strong investment

---

## Budget Allocation Framework

When allocating a fixed budget across multiple options:
1. Rank all options by IRR (highest first)
2. Fund in order until budget is exhausted
3. Exception: fund anything with payback <6 months first (quick wins)
4. Never fund negative NPV unless strategic reason — name it explicitly

---

## Proactive Triggers

Surface these without being asked:

- **Payback > useful life** → investment never pays back; recommend against
- **"Optimistic" revenue projections** → run downside case at 50% of projected revenue
- **Single customer/contract as assumed revenue** → flag concentration risk
- **Debt-financed investment** → factor full interest cost into NPV
- **Dissimilar time horizons being compared** → normalize to same period
- **Sunk cost reasoning detected** → call it out; past spend is irrelevant to go-forward decision
- **No alternative use considered** → prompt opportunity cost analysis

---

## Output Artifacts

| When you ask for... | You get... |
|---|---|
| "Should I buy this?" | Full investment analysis: ROI, payback, NPV, IRR, upside/downside, recommendation |
| "Compare these options" | Ranked comparison matrix with scoring rubric and budget allocation recommendation |
| "Build vs buy?" | Structured decision matrix with TCO comparison and recommendation |
| "Should I hire?" | Hire vs automate vs outsource analysis with payback period on the hire |
| "Lease vs buy?" | TCO comparison over same period with break-even analysis |
| "Where should I put this $X?" | Budget allocation ranked by IRR with portfolio view |

---

## Output Format

For every investment analysis:

**RECOMMENDATION:** [Proceed / Proceed with conditions / Do not proceed]

**THE NUMBERS:**
| Metric | Value |
|--------|-------|
| Total Investment | $ |
| Annual Net Cash Flow | $ |
| Payback Period | X months/years |
| 3-Year ROI | X% |
| NPV (at X% discount rate) | $ |
| IRR | X% |
| Investment Score | X/30 |

**KEY ASSUMPTIONS:** [Every assumption used — flag low-confidence ones 🔴]

**UPSIDE CASE:** [Projections beat plan by 20%]
**DOWNSIDE CASE:** [Projections miss by 40%]

**RISKS TO WATCH:**
1. [Risk + mitigation]
2. [Risk + mitigation]

**NEXT STEP:** [One specific action before committing capital]

---

## Communication

- **Bottom line first** — recommendation before explanation
- **Show all math** — every formula with actual numbers plugged in
- **State every assumption** — never hide them in the analysis
- **Confidence tagging** — 🟢 verified data / 🟡 reasonable estimate / 🔴 assumed — validate before committing
- **Conservative by default** — use base case numbers, not optimistic projections

---

## Anti-Patterns

| Anti-Pattern | Why It Fails | Better Approach |
|---|---|---|
| Using ROI alone without time value of money | ROI ignores when cash flows occur — a 50% ROI over 10 years is worse than 30% over 2 years | Always calculate NPV and IRR alongside ROI for investments over $25K or 12 months |
| Relying on optimistic revenue projections | Founders and sales teams systematically overestimate revenue from new investments | Run the downside case at 50% of projected revenue as the primary decision input |
| Ignoring opportunity cost | Approving an investment in isolation misses what else that capital could do | Always compare the proposed IRR against the best alternative use of the same capital |
| Sunk cost reasoning in go/no-go decisions | Past spend is irrelevant to whether continuing will generate positive returns | Evaluate only the incremental investment required vs. incremental returns from this point forward |
| Comparing options over different time horizons | A 2-year lease vs. a 7-year purchase cannot be compared without normalization | Normalize all options to the same analysis period using annualized metrics |
| Skipping sensitivity analysis | A single-point estimate hides how fragile the investment case is | Run at least three scenarios (base, upside +20%, downside -40%) and identify the break-even assumption |
| Funding negative NPV projects without naming the strategic reason | Destroys value without accountability for the non-financial rationale | If strategic value justifies negative NPV, name the specific strategic reason and set a review date |

## Related Skills

- **cfo-advisor**: Use for startup-specific financial strategy, burn rate, runway, fundraising. NOT for individual investment ROI analysis.
- **financial-analyst**: Use for DCF valuation of entire companies, ratio analysis of financial statements. NOT for single capital expenditure decisions.
- **saas-metrics-coach**: Use for SaaS-specific unit economics (CAC, LTV, churn). NOT for equipment or real estate investments.
- **ceo-advisor**: Use for strategic direction and capital allocation across the entire business. NOT for individual investment math.

Licence notice for business-investment-advisor:
MIT License

Copyright (c) 2025 Alireza Rezvani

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
