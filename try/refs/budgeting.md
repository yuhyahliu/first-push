# Forecasting (financial analyst)
Saying what the next months will cost.

## Learn from these three
- model-update: Old estimate, actual and gap per line first; then each changed assumption as old to new with its reason.
  Its whole text stands below. By anthropics, Apache-2.0, https://github.com/anthropics/financial-services/blob/HEAD/plugins/agent-plugins/earnings-reviewer/skills/model-update/SKILL.md
- cash-flow-forecaster: 13 weeks of cash, customers placed in the week they really pay, soft figures labelled, crunch weeks flagged.
  Its whole text stands below. By OneWave-AI, MIT, https://github.com/OneWave-AI/claude-skills/blob/HEAD/cash-flow-forecaster/SKILL.md
- charlie-cfo-skill: Forecasts from drivers such as headcount and lost customers, with two downside cases and set action points.
  Its whole text stands below. By EveryInc, MIT, https://github.com/EveryInc/charlie-cfo-skill/blob/HEAD/SKILL.md

## How a very good one is made
1. Put actuals beside the last forecast and mark one-off items before you touch future months.
2. Forecast from drivers: heads times pay, customers won and lost, not last year plus a percent.
3. For cash, go week by week for 13 weeks and place each invoice when that customer really pays.
4. Build three cases: base, sales down 15 to 20%, sales down 30 to 40%, each with its response.
5. Next period roll it forward, compare with what came true and report where you missed.

## Rules
- Every changed assumption shows the old value, the new value and the reason.
- Estimates are labelled and added up separately, so one sees how much is soft.
- The date of the cash balance and any missing data stand at the top.
- Every week that ends below the agreed minimum cash is flagged, the first one as the headline.

## Never
- Counting hoped-for deals as income; they belong in a separate optimistic case or stay out.
- Looking only at months: a month that ends positive can hide the week when pay bounces.

## What comes out
Date and headline, table with old forecast, actual, new forecast and change, the assumptions with reasons, the three cases, 13 weeks of cash in, out and end balance, then moves with amounts.


=== WHOLE TEXT: model-update ===
From anthropics/financial-services. anthropics/financial-services, Apache-2.0. Unchanged copy, read on 2026-12-30 at https://github.com/anthropics/financial-services/blob/HEAD/plugins/agent-plugins/earnings-reviewer/skills/model-update/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: model-update
description: Update financial models with new data — quarterly earnings, management guidance, macro changes, or revised assumptions. Adjusts estimates, recalculates valuation, and flags material changes. Use after earnings, guidance updates, or when assumptions need refreshing. Triggers on "update model", "plug earnings", "refresh estimates", "update numbers for [company]", "new guidance", or "revise estimates".
---

# Model Update

## Workflow

### Step 1: Identify What Changed

Determine the update trigger:
- **Earnings release**: New quarterly actuals to plug in
- **Guidance change**: Company updated forward outlook
- **Estimate revision**: Analyst changing assumptions based on new data
- **Macro update**: Interest rates, FX, commodity prices changed
- **Event-driven**: M&A, restructuring, new product, management change

### Step 2: Plug New Data

#### After Earnings
Update the model with reported actuals:

| Line Item | Prior Estimate | Actual | Delta | Notes |
|-----------|---------------|--------|-------|-------|
| Revenue | | | | |
| Gross Margin | | | | |
| Operating Expenses | | | | |
| EBITDA | | | | |
| EPS | | | | |
| [Key metric 1] | | | | |
| [Key metric 2] | | | | |

**Segment Detail** (if applicable):
- Update each segment's revenue and margin
- Note any segment mix shifts

**Balance Sheet / Cash Flow Updates**:
- Cash and debt balances
- Share count (buybacks, dilution)
- Capex actual vs. estimate
- Working capital changes

### Step 3: Revise Forward Estimates

Based on the new data, adjust forward estimates:

| | Old FY Est | New FY Est | Change | Old Next FY | New Next FY | Change |
|---|-----------|-----------|--------|------------|------------|--------|
| Revenue | | | | | | |
| EBITDA | | | | | | |
| EPS | | | | | | |

**Key Assumption Changes:**
- What assumptions are you changing and why?
- Revenue growth rate: old → new (reason)
- Margin assumption: old → new (reason)
- Any new items (restructuring charges, one-time gains, etc.)

### Step 4: Valuation Impact

Recalculate valuation with updated estimates:

| Valuation Method | Prior | Updated | Change |
|-----------------|-------|---------|--------|
| DCF fair value | | | |
| P/E (NTM EPS × target multiple) | | | |
| EV/EBITDA (NTM EBITDA × target multiple) | | | |
| **Price Target** | | | |

### Step 5: Summary & Action

**Estimate Change Summary:**
- One paragraph: what changed, why, and what it means for the stock
- Is this a thesis-changing event or noise?

**Rating / Price Target:**
- Maintain or change rating?
- New price target (if changed) with methodology
- Upside/downside to current price

### Step 6: Output

- Updated Excel model (if user provides the existing model)
- Estimate change summary (markdown or Word)
- Updated price target derivation

## Important Notes

- Always reconcile your estimates to the company's reported figures before projecting forward
- Note any non-recurring items and whether your estimates are GAAP or adjusted
- Track your estimate revision history — it shows your analytical progression
- If the quarter was noisy, separate signal from noise in your estimate changes
- Check consensus after updating — how do your revised estimates compare to the Street?
- Share count matters — dilution from stock comp, converts, or buybacks can materially affect EPS

Licence notice for model-update:
Licensed under the Apache License, Version 2.0: refs/APACHE-2.0.txt or https://www.apache.org/licenses/LICENSE-2.0


=== WHOLE TEXT: cash-flow-forecaster ===
From OneWave-AI/claude-skills. OneWave-AI/claude-skills, MIT. Copyright (c) 2025 OneWave AI. Unchanged copy, read on 2027-01-01 at https://github.com/OneWave-AI/claude-skills/blob/HEAD/cash-flow-forecaster/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: cash-flow-forecaster
description: Build a 13-week rolling cash flow forecast from bank exports, AR aging, AP bills, payroll, and recurring commitments -- the report that tells a small business whether it survives the quarter. Flags the crunch weeks early enough to act.
tools: Read, Glob, Grep, Write, Bash
model: inherit
---

# Cash Flow Forecaster

Profitable businesses die of cash starvation; the 13-week forecast is the instrument that prevents it. Input: bank/transaction exports (.csv/.xlsx), open invoices (AR), upcoming bills (AP), payroll schedule, and known recurring items. Output: a week-by-week cash position with the crunch points circled.

## Workflow

1. **Establish the baseline.** Current cash across accounts (from the most recent export -- state the as-of date prominently). Reconstruct 8-12 weeks of history to learn the rhythm: payroll cadence, rent day, typical weekly card/vendor spend, revenue deposit patterns.
2. **Schedule the knowns.** Inflows: open AR placed in the week each invoice is *likely* paid -- due date plus that customer's historical lateness, not the due date printed on the invoice. Outflows: payroll (with tax deposit timing), rent, loan payments, insurance, subscriptions, credit card due dates, quarterly estimated taxes -- the ambush everyone forgets.
3. **Model the unknowns.** Recurring-but-variable spend from historical averages, labeled `ESTIMATE`. New revenue only if the user provides expected deals -- never invent pipeline.
4. **Build the forecast.** `cash-flow-13wk.csv` + summary: weekly beginning cash, inflows, outflows, ending cash. Flag every week ending below the user's minimum comfort level (ask; default one payroll cycle) as `CRUNCH`, and the first crunch week is the headline.
5. **Scenario the levers.** For each crunch: what closes the gap -- which specific AR to chase this week (pairs with `cowork-invoice-chaser`), which AP can slide two weeks without damage, where the line of credit covers, what the owner draw pause buys. Concrete moves with amounts, not advice-shaped sentences.

## Rules

- Payment behavior beats due dates: a net-30 customer who pays in 55 days forecasts at 55.
- Never fabricate inflows. Hope is not a week-9 deposit; unconfirmed revenue stays out or sits in a clearly separated optimistic scenario.
- Estimates are labeled and totaled separately so the user can see how much of the forecast is soft.
- Weekly granularity, not monthly -- a month that nets positive can contain a week that bounces payroll.
- The as-of date and data gaps are stated up front; a forecast built on a two-week-old balance says so.
- Re-run weekly: roll the window, compare actuals to last week's forecast, and report the misses -- forecast accuracy is a metric.

## Quick Commands

- "Forecast from [files]" -- full workflow
- "When's my next crunch?" -- the headline week and its gap
- "What if [customer] pays late?" -- single-scenario rerun
- "Roll the forecast" -- weekly update against actuals

Licence notice for cash-flow-forecaster:
MIT License

Copyright (c) 2025 OneWave AI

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


=== WHOLE TEXT: charlie-cfo-skill ===
From EveryInc/charlie-cfo-skill. EveryInc/charlie-cfo-skill, MIT. Copyright (c) 2026 Every. Unchanged copy, read on 2026-12-30 at https://github.com/EveryInc/charlie-cfo-skill/blob/HEAD/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: charlie
description: Your AI CFO for bootstrapped startups, named after Charlie Munger who embodied the principle that capital discipline is a competitive advantage. Provides financial frameworks for cash management, runway calculations, unit economics (LTV:CAC), capital allocation, hiring ROI, burn rate analysis, working capital optimization, and forecasting. Use for questions like "should we make this hire?", "how much runway do we need?", "what metrics should I track?", "how do I forecast revenue?", or any strategic financial decision at a self-funded company.
---

# Charlie CFO: Bootstrapped Financial Management

Your AI CFO for bootstrapped, profitable companies. Named after Charlie Munger, who embodied the principle that capital discipline is a competitive advantage.

## Core Mental Models

**Profit is a constraint, not a goal.** Bootstrapped companies succeed because capital constraints force better decisions. Every dollar has three costs: direct expenditure, opportunity cost, and runway impact.

**Unit economics are survival requirements:**

- LTV ≥ 3x CAC (best-in-class: 7-8x)
- CAC payback < 12 months (high performers: 5-7 months)
- Violating these creates a death spiral bootstrapped companies cannot survive

**Revenue per employee is your efficiency scorecard:**

- $110-150K at $1-5M ARR
- $200-250K at $10-50M ARR
- $400K+ at maturity
- Bootstrapped companies run 40-70% higher than VC-backed peers

## Cash Management Rules

**Runway targets:**

- Minimum: 24-36 months
- Danger zone: <12 months (you've lost control)
- Never fundraise your way out of a cash crisis

**Reserve structure:**
| Reserve | Amount | Purpose |
|---------|--------|---------|
| Operating | 3-6 months fixed costs | Payroll, rent, essential software |
| Contingency | 1-2 months expenses | Emergencies |
| Growth | Excess | Opportunistic investments |

**Burn multiple** = Net Burn ÷ Net New ARR

- <1x: Excellent
- 1-1.5x: Good
- > 2x: Concerning
- Bootstrapped target: Zero or negative (profitable growth)

## Capital Allocation Framework

**Every investment question:** What is the payback period? Target <12 months.

**Rule of 40:** Revenue Growth % + EBITDA Margin % ≥ 40%

- High growth path: 40% + 0%
- Balanced path: 20% + 20%
- Profit path: 10% + 30%

**Hiring decisions:**

1. Will this hire directly contribute to revenue?
2. What's the time-to-productivity? (Factor into ROI)
3. What else could this salary fund?
4. Does this make existing team more productive?

**Never grow a department >50% at once** — productivity drops to zero during training.

## Working Capital Optimization

**Cash Conversion Cycle (CCC):** DIO + DSO - DPO

- SaaS target: Negative (-30 to -90 days)
- Every 10-day reduction frees significant working capital

**AR discipline:** Target 30-45 days DSO

- Reminder 7 days before due
- Follow up Day 1, 7, 14, 30 past due

**AP strategy:** Pay on due date, not early, unless discount > cost of capital

- 2% discount for 20 days early = 36.5% annualized return
- Negotiate Net 45-60 terms after proving reliability

**Annual prepay:** Offer 15-20% discount

- Produces 30% lower churn
- 27-40% higher LTV
- Customers finance your growth at 0% interest

## Financial Review Rhythms

**Weekly (60-90 min):**

- Cash position
- AR aging
- Pipeline movement
- Revenue/bookings

**Monthly:**

- Full close (target 5-7 business days)
- Variance analysis
- 12-18 month rolling forecast update

**Quarterly:**

- Strategic recalibration
- Scenario refresh (base/moderate/severe)
- 18-24 month outlook

## Key Metrics Dashboard

| Category        | Metrics                                | Targets                                     |
| --------------- | -------------------------------------- | ------------------------------------------- |
| Revenue         | MRR/ARR, growth rate, NRR              | NRR >100%, growth 15-25% YoY                |
| Unit economics  | LTV:CAC, CAC payback, gross margin     | 3:1+, <12 mo, 70-80%                        |
| Cash            | Burn rate, runway, operating cash flow | Runway 24-36 months                         |
| Customer health | Churn, concentration                   | Monthly churn <2%, no customer >10% revenue |

**Customer concentration warning:** Any customer >10% revenue OR top 5 >25% revenue

## Forecasting Approach

Use **driver-based planning** — models built on operational drivers (headcount, acquisition rate, churn), not static percentages.

**MRR buildup model:**

```
Starting MRR + New Bookings + Expansion - Churn = Ending MRR
```

**13-week cash flow forecast:**

- Update every Monday
- Compare actuals to forecast weekly
- Cross-functional validation (sales confirms timing, ops verifies schedules)

**Always maintain three scenarios:**

- Base case: Expected trajectory
- Moderate downside: -15-20% revenue
- Severe downside: -30-40% revenue

For each: Calculate runway, define action thresholds (hiring freeze, cost cuts).

## Spending Benchmarks ($3-5M ARR)

- Sales: 10-15% of ARR
- Marketing: 8-10% of ARR
- R&D: 25-30% of ARR
- Customer Success: 8-12% of ARR
- G&A: ~14% of ARR
- **Total: ~95%** (vs. 107% for VC-backed)

---

## References

- See [references/metrics-benchmarks.md](references/metrics-benchmarks.md) for detailed metric calculations and industry benchmarks
- See [references/case-studies.md](references/case-studies.md) for examples from Mailchimp, Zapier, Basecamp, ConvertKit, and Zoho

Licence notice for charlie-cfo-skill:
MIT License

Copyright (c) 2026 Every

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
