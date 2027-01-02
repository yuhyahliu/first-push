# Budget control (project manager)
Knowing what is spent before the bill comes.

## Learn from these three
- team-budget-tracker: Three lanes: paid, signed but not billed, only planned. What is left = budget minus the first two.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/team-budget-tracker/SKILL.md
- variance-analysis: Splits a gap into price, quantity and timing in money, and checks that the parts add up to the whole.
  Its whole text stands below. By anthropics, Apache-2.0, https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/finance/skills/variance-analysis/SKILL.md
- budget-variance-analysis: Asks of each gap: will it reverse next period or stay, and what does it do to the year-end figure?
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/budget-variance-analysis/SKILL.md

## How a very good one is made
1. Hunt for hidden promises: signed contracts, accepted quotes, yearly licences, open job offers
2. Log every signature or order the same day, with the dates its bills will come
3. Each month match paid items with finance's list and move billed orders from signed to paid
4. Explain gaps over the limit (often 10%): price, quantity or timing, each with its amount
5. Forecast the year end as a range: paid, signed, planned by how sure it is, usual monthly spend

## Rules
- Money left = budget minus paid minus signed; planned spend is shown but not taken off
- The causes of each gap add up exactly to the difference between budget and actual
- Any gap blamed on timing names the month it will reverse and the amount
- Share of budget paid and signed is set against the share of the period that has passed

## Never
- Counting only bills received: you look under budget while contracts have used it up
- Cheering an underspend that is only late work whose bill is still to come

## What comes out
One sentence with the money truly left and the next big commitment, a table per category (budget, paid, signed, planned, left), notes on large gaps, then the year-end range against budget.


=== WHOLE TEXT: team-budget-tracker ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2026-12-30 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/team-budget-tracker/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: team-budget-tracker
description: "Track a team's budget so surprises die young — the commitment-based view (spent + committed + planned, not just invoiced), the category grain that matches how the team actually spends, the monthly close with its one-sentence read, and the forecast honesty for the year-end question. Use when asked track my team's budget, are we going to blow the budget, why did finance's number surprise us, or set up budget visibility for the team. Produces the three-lane tracker (spent/committed/planned), the monthly close ritual, the variance signals, and the year-end forecast method."
---

# Team Budget Tracker Skill

Team budgets surprise their owners for one structural reason: the official number tracks *invoices* (what finance has processed), while the truth includes *commitments* (the signed contract not yet billed, the accepted quote, the hire with an offer out) — so a team can be "under budget" while being catastrophically over-committed. The tracker runs three lanes — **spent** (invoiced), **committed** (contractually owed), **planned** (intended but not yet signed) — against the budget line, at the [budget-tracker-design](../budget-tracker-design/SKILL.md) statement-grain, with the monthly close and its one-sentence read. The remaining-to-spend number the team actually needs is budget − spent − committed, and most surprise stories are the word "committed" going untracked.

## What This Skill Produces

- **The three-lane tracker** — spent / committed / planned per category, with true-remaining computed
- **The commitment intake** — the rule that signatures, POs, and offers enter the tracker at commitment-time ([contract-renewal-tracker](../contract-renewal-tracker/SKILL.md) intake logic, budget edition)
- **The monthly close** — reconcile with finance's actuals, roll the lanes, write the one sentence
- **The forecast method** — the year-end projection: run-rate + committed + planned, with the honesty bands

## Required Inputs

Ask for these if not provided:
- **The budget and its shape** — the number, its categories (matched to how finance reports back — reconciliation dies across mismatched taxonomies), and what's in/out (headcount usually tracked separately — confirm)
- **The current commitments, hunted** — the signed-not-billed contracts, the annual licenses ([the renewal inventory](../contract-renewal-tracker/SKILL.md) supplies these), the accepted quotes, the outstanding offers; the first tracker build is mostly this archaeology
- **The spend flow** — who can commit money (everyone who can sign is a tracker input source), and where invoices land
- **Finance's rhythm** — when actuals arrive, in what format; the close reconciles against them monthly

## Framework: The Tracker Rules

1. **Three lanes, one truth:** spent (finance's actuals) + committed (signed/ordered/offered, dated by when it bills) + planned (the intended spend, explicitly soft) — and **true remaining = budget − spent − committed** (planned shown but not subtracted — it's intention, not obligation). The lane discipline is the entire fix; every budget surprise autopsy finds a commitment that lived in someone's inbox instead of the tracker.
2. **Commitments enter at signature, not invoice:** the intake rule — any signature/PO/offer creates its tracker row *that day*, with its billing schedule (the annual license bills once; the contractor bills monthly) — because the gap between commit-day and invoice-day is exactly where the surprise gestates.
3. **The monthly close is reconcile-roll-read:** finance's actuals vs. the spent lane (mismatches chased — often a mis-categorized invoice, occasionally a real leak) → committed items that billed move lanes → the one sentence ("on track; true remaining $84k; the Q4 contractor renewal is the next big commit") ([budget-tracker-design](../budget-tracker-design/SKILL.md) ritual discipline, team edition).
4. **Signals fire on the *combined* trajectory:** the variance thresholds watch spent+committed against the year's elapsed fraction — a team 40% through the year with 70% committed is in trouble *today*, whatever the invoiced number says; that's the signal the invoice-only view structurally cannot fire.
5. **The forecast is arithmetic plus honesty bands:** year-end = spent + committed + (planned × its confidence) + (run-rate for the unplanned residual) — with the band stated ("$310–335k against $320k — the range is the planned-lane uncertainty") and the [proposal-skeleton](../proposal-skeleton/SKILL.md)-grade honesty when the answer is "over": early bad news buys options ([saying-no-kindly](../saying-no-kindly/SKILL.md) tradeoff boards for the spend that must move); November bad news buys apologies.

## Output Format

# Team Budget: [team] — [$X] for [period] · true remaining: [$Y]

## The Three Lanes
| Category | Budget | Spent | Committed | Planned | True remaining |
|---|---|---|---|---|---|

## Commitment Intake
[The at-signature rule · the sources (who can commit) · the billing-schedule field]

## The Monthly Close ([date])
[Reconcile vs. finance → roll billed commitments → the one sentence, written]

## The Forecast
[Year-end arithmetic with the confidence band · the trajectory signal status · the early-warning conversation if warranted]

## Quality Checks

- [ ] True remaining subtracts commitments, not just spend
- [ ] Every signature/PO/offer has a same-day tracker row with its billing schedule
- [ ] The close reconciles against finance's actuals monthly, mismatches chased
- [ ] Signals watch spent+committed trajectory, not invoiced-only
- [ ] The forecast carries its band and bad news ships early

## Anti-Patterns

- [ ] Do not track invoices and call it a budget — commitments are where surprises live
- [ ] Do not let signers bypass intake — everyone who can commit money is a tracker source or a leak
- [ ] Do not skip the finance reconcile — two diverging truths get discovered in the worst meeting
- [ ] Do not subtract planned spend from remaining — intentions aren't obligations; the lanes exist to keep them distinct
- [ ] Do not sit on an over forecast — November's honesty is just an apology with a spreadsheet

## Example Trigger Phrases

- "Track my team's budget."
- "Are we going to blow the budget?"
- "Why did finance's number surprise us?"
- "Set up budget visibility for the team."

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/team-budget-tracker.html

Licence notice for team-budget-tracker:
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


=== WHOLE TEXT: variance-analysis ===
From anthropics/knowledge-work-plugins. anthropics/knowledge-work-plugins, Apache-2.0. Unchanged copy, read on 2026-12-30 at https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/finance/skills/variance-analysis/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: variance-analysis
description: Decompose financial variances into drivers with narrative explanations and waterfall analysis. Use when analyzing budget vs. actual, period-over-period changes, revenue or expense variances, or preparing variance commentary for leadership.
argument-hint: "<line item> <period> vs <comparison>"
---

# Variance Analysis

**Important**: This skill assists with variance analysis workflows but does not provide financial advice. All analyses should be reviewed by qualified financial professionals before use in reporting.

Techniques for decomposing variances, materiality thresholds, narrative generation, waterfall chart methodology, and budget vs actual vs forecast comparisons.

## Variance Decomposition Techniques

### Price / Volume Decomposition

The most fundamental variance decomposition. Used for revenue, cost of goods, and any metric that can be expressed as Price x Volume.

**Formula:**
```
Total Variance = Actual - Budget (or Prior)

Volume Effect  = (Actual Volume - Budget Volume) x Budget Price
Price Effect   = (Actual Price - Budget Price) x Actual Volume
Mix Effect     = Residual (interaction term), or allocated proportionally

Verification:  Volume Effect + Price Effect = Total Variance
               (when mix is embedded in the price/volume terms)
```

**Three-way decomposition (separating mix):**
```
Volume Effect = (Actual Volume - Budget Volume) x Budget Price x Budget Mix
Price Effect  = (Actual Price - Budget Price) x Budget Volume x Actual Mix
Mix Effect    = Budget Price x Budget Volume x (Actual Mix - Budget Mix)
```

**Example — Revenue variance:**
- Budget: 10,000 units at $50 = $500,000
- Actual: 11,000 units at $48 = $528,000
- Total variance: +$28,000 favorable
  - Volume effect: +1,000 units x $50 = +$50,000 (favorable — sold more units)
  - Price effect: -$2 x 11,000 units = -$22,000 (unfavorable — lower ASP)
  - Net: +$28,000

### Rate / Mix Decomposition

Used when analyzing blended rates across segments with different unit economics.

**Formula:**
```
Rate Effect = Sum of (Actual Volume_i x (Actual Rate_i - Budget Rate_i))
Mix Effect  = Sum of (Budget Rate_i x (Actual Volume_i - Expected Volume_i at Budget Mix))
```

**Example — Gross margin variance:**
- Product A: 60% margin, Product B: 40% margin
- Budget mix: 50% A, 50% B → Blended margin 50%
- Actual mix: 40% A, 60% B → Blended margin 48%
- Mix effect explains 2pp of margin compression

### Headcount / Compensation Decomposition

Used for analyzing payroll and people-cost variances.

```
Total Comp Variance = Actual Compensation - Budget Compensation

Decompose into:
1. Headcount variance    = (Actual HC - Budget HC) x Budget Avg Comp
2. Rate variance         = (Actual Avg Comp - Budget Avg Comp) x Budget HC
3. Mix variance          = Difference due to level/department mix shift
4. Timing variance       = Hiring earlier/later than planned (partial-period effect)
5. Attrition impact      = Savings from unplanned departures (partially offset by backfill costs)
```

### Spend Category Decomposition

Used for operating expense analysis when price/volume is not applicable.

```
Total OpEx Variance = Actual OpEx - Budget OpEx

Decompose by:
1. Headcount-driven costs    (salaries, benefits, payroll taxes, recruiting)
2. Volume-driven costs       (hosting, transaction fees, commissions, shipping)
3. Discretionary spend       (travel, events, professional services, marketing programs)
4. Contractual/fixed costs   (rent, insurance, software licenses, subscriptions)
5. One-time / non-recurring  (severance, legal settlements, write-offs, project costs)
6. Timing / phasing          (spend shifted between periods vs plan)
```

## Materiality Thresholds and Investigation Triggers

### Setting Thresholds

Materiality thresholds determine which variances require investigation and narrative explanation. Set thresholds based on:

1. **Financial statement materiality:** Typically 1-5% of a key benchmark (revenue, total assets, net income)
2. **Line item size:** Larger line items warrant lower percentage thresholds
3. **Volatility:** More volatile line items may need higher thresholds to avoid noise
4. **Management attention:** What level of variance would change a decision?

### Recommended Threshold Framework

| Comparison Type | Dollar Threshold | Percentage Threshold | Trigger |
|----------------|-----------------|---------------------|---------|
| Actual vs Budget | Organization-specific | 10% | Either exceeded |
| Actual vs Prior Period | Organization-specific | 15% | Either exceeded |
| Actual vs Forecast | Organization-specific | 5% | Either exceeded |
| Sequential (MoM) | Organization-specific | 20% | Either exceeded |

*Set dollar thresholds based on your organization's size. Common practice: 0.5%-1% of revenue for income statement items.*

### Investigation Priority

When multiple variances exceed thresholds, prioritize investigation by:

1. **Largest absolute dollar variance** — biggest P&L impact
2. **Largest percentage variance** — may indicate process issue or error
3. **Unexpected direction** — variance opposite to trend or expectation
4. **New variance** — item that was on track and is now off
5. **Cumulative/trending variance** — growing each period

## Narrative Generation for Variance Explanations

### Structure for Each Variance Narrative

```
[Line Item]: [Favorable/Unfavorable] variance of $[amount] ([percentage]%)
vs [comparison basis] for [period]

Driver: [Primary driver description]
[2-3 sentences explaining the business reason for the variance, with specific
quantification of contributing factors]

Outlook: [One-time / Expected to continue / Improving / Deteriorating]
Action: [None required / Monitor / Investigate further / Update forecast]
```

### Narrative Quality Checklist

Good variance narratives should be:

- [ ] **Specific:** Names the actual driver, not just "higher than expected"
- [ ] **Quantified:** Includes dollar and percentage impact of each driver
- [ ] **Causal:** Explains WHY it happened, not just WHAT happened
- [ ] **Forward-looking:** States whether the variance is expected to continue
- [ ] **Actionable:** Identifies any required follow-up or decision
- [ ] **Concise:** 2-4 sentences, not a paragraph of filler

### Common Narrative Anti-Patterns to Avoid

- "Revenue was higher than budget due to higher revenue" (circular — no actual explanation)
- "Expenses were elevated this period" (vague — which expenses? why?)
- "Timing" without specifying what was early/late and when it will normalize
- "One-time" without explaining what the item was
- "Various small items" for a material variance (must decompose further)
- Focusing only on the largest driver and ignoring offsetting items

## Waterfall Chart Methodology

### Concept

A waterfall (or bridge) chart shows how you get from one value to another through a series of positive and negative contributors. Used to visualize variance decomposition.

### Data Structure

```
Starting value:  [Base/Budget/Prior period amount]
Drivers:         [List of contributing factors with signed amounts]
Ending value:    [Actual/Current period amount]

Verification:    Starting value + Sum of all drivers = Ending value
```

### Text-Based Waterfall Format

When a charting tool is not available, present as a text waterfall:

```
WATERFALL: Revenue — Q4 Actual vs Q4 Budget

Q4 Budget Revenue                                    $10,000K
  |
  |--[+] Volume growth (new customers)               +$800K
  |--[+] Expansion revenue (existing customers)      +$400K
  |--[-] Price reductions / discounting               -$200K
  |--[-] Churn / contraction                          -$350K
  |--[+] FX tailwind                                  +$50K
  |--[-] Timing (deals slipped to Q1)                 -$150K
  |
Q4 Actual Revenue                                    $10,550K

Net Variance: +$550K (+5.5% favorable)
```

### Bridge Reconciliation Table

Complement the waterfall with a reconciliation table:

| Driver | Amount | % of Variance | Cumulative |
|--------|--------|---------------|------------|
| Volume growth | +$800K | 145% | +$800K |
| Expansion revenue | +$400K | 73% | +$1,200K |
| Price reductions | -$200K | -36% | +$1,000K |
| Churn / contraction | -$350K | -64% | +$650K |
| FX tailwind | +$50K | 9% | +$700K |
| Timing (deal slippage) | -$150K | -27% | +$550K |
| **Total variance** | **+$550K** | **100%** | |

*Note: Percentages can exceed 100% for individual drivers when there are offsetting items.*

### Waterfall Best Practices

1. Order drivers from largest positive to largest negative (or in logical business sequence)
2. Keep to 5-8 drivers maximum — aggregate smaller items into "Other"
3. Verify the waterfall reconciles (start + drivers = end)
4. Color-code: green for favorable, red for unfavorable (in visual charts)
5. Label each bar with both the amount and a brief description
6. Include a "Total Variance" summary bar

## Budget vs Actual vs Forecast Comparisons

### Three-Way Comparison Framework

| Metric | Budget | Forecast | Actual | Bud Var ($) | Bud Var (%) | Fcast Var ($) | Fcast Var (%) |
|--------|--------|----------|--------|-------------|-------------|---------------|---------------|
| Revenue | $X | $X | $X | $X | X% | $X | X% |
| COGS | $X | $X | $X | $X | X% | $X | X% |
| Gross Profit | $X | $X | $X | $X | X% | $X | X% |

### When to Use Each Comparison

- **Actual vs Budget:** Annual performance measurement, compensation decisions, board reporting. Budget is set at the beginning of the year and typically not changed.
- **Actual vs Forecast:** Operational management, identifying emerging issues. Forecast is updated periodically (monthly or quarterly) to reflect current expectations.
- **Forecast vs Budget:** Understanding how expectations have changed since planning. Useful for identifying planning accuracy issues.
- **Actual vs Prior Period:** Trend analysis, sequential performance. Useful when budget is not meaningful (new business lines, post-acquisition).
- **Actual vs Prior Year:** Year-over-year growth analysis, seasonality-adjusted comparison.

### Forecast Accuracy Analysis

Track how accurate forecasts are over time to improve planning:

```
Forecast Accuracy = 1 - |Actual - Forecast| / |Actual|

MAPE (Mean Absolute Percentage Error) = Average of |Actual - Forecast| / |Actual| across periods
```

| Period | Forecast | Actual | Variance | Accuracy |
|--------|----------|--------|----------|----------|
| Jan    | $X       | $X     | $X (X%)  | XX%      |
| Feb    | $X       | $X     | $X (X%)  | XX%      |
| ...    | ...      | ...    | ...      | ...      |
| **Avg**|          |        | **MAPE** | **XX%**  |

### Variance Trending

Track how variances evolve over the year to identify systematic bias:

- **Consistently favorable:** Budget may be too conservative (sandbagging)
- **Consistently unfavorable:** Budget may be too aggressive or execution issues
- **Growing unfavorable:** Deteriorating performance or unrealistic targets
- **Shrinking variance:** Forecast accuracy improving through the year (normal pattern)
- **Volatile:** Unpredictable business or poor forecasting methodology

Licence notice for variance-analysis:
Licensed under the Apache License, Version 2.0: refs/APACHE-2.0.txt or https://www.apache.org/licenses/LICENSE-2.0


=== WHOLE TEXT: budget-variance-analysis ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2026-12-30 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/budget-variance-analysis/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: budget-variance-analysis
description: "Produce a structured budget variance analysis from actual vs budget figures. Use when asked to analyse budget variances, explain underspend or overspend, write a variance commentary, or investigate why actuals differ from plan. Produces a categorised variance table with root cause analysis and management commentary."
---

# Budget Variance Analysis Skill

Produces a complete variance analysis from numbers through to root cause explanation and management commentary.

## Required Inputs
- **Actuals and budget figures** (paste as table or describe line by line)
- **Period** (month / quarter / YTD)
- **Materiality threshold** (e.g. £10k or 5%)
- **Known reasons for variances** (if any)
- **Audience** (CFO / board / management / auditor)

## Output Structure

### 1. Variance Summary Table

| Line Item | Budget | Actual | Variance £ | Variance % | F/A |
|---|---|---|---|---|---|
| Revenue | | | | | |
| Cost of Sales | | | | | |
| Gross Profit | | | | | |
| Opex | | | | | |
| EBITDA | | | | | |

F = Favourable | A = Adverse

### 2. Material Variance Commentary

For each variance above threshold:

**[Line item] — £[amount] F/A ([%])**
- **Root cause:** [Specific explanation — not "timing" without detail]
- **Permanent or timing?** Will this reverse next period?
- **Management action:** What is being done
- **Forecast impact:** Does this change full-year outlook?

### 3. Top 3 Variances Requiring Attention
Ranked by materiality and strategic significance.

### 4. Forecast Revision
Does the full-year forecast need updating? State revised expectation and key assumptions.

### 5. Executive Summary
3-4 sentences of management commentary suitable for a board pack.

## Quality Checks
- [ ] All variances above threshold explained
- [ ] Root causes specific (not vague)
- [ ] Favourable/Adverse correctly labelled
- [ ] Forecast impact stated for material variances

## Anti-Patterns

- [ ] Do not explain a variance as "timing" without specifying which period it will reverse into and what amount is expected
- [ ] Do not label a favourable variance on a cost line without checking whether it is due to underspend, delayed spend, or reduced activity — the cause determines whether it is genuinely good news
- [ ] Do not omit variances below the materiality threshold entirely — note them collectively so the reader knows they exist and were reviewed
- [ ] Do not present a variance analysis without a forecast impact statement for material items — historical variances without forward implications are incomplete

## Example Trigger Phrases
- "Write a variance analysis for these actuals vs budget: [paste]"
- "Explain why we are over budget on [cost line]"
- "Write the variance commentary for our finance review"
- "Produce a budget vs actual analysis for Q[N]"

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/budget-variance-analysis.html

Licence notice for budget-variance-analysis:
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
