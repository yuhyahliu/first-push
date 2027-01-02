# Dashboards (financial analyst)
Live charts leaders open without you.

## Learn from these three
- kpi-dashboard-design: Five to seven key numbers with target and trend; the formula stands on the card so nobody argues about it.
  Its whole text stands below. By wshobson, MIT, https://github.com/wshobson/agents/blob/HEAD/plugins/business-analytics/skills/kpi-dashboard-design/SKILL.md
- power-bi-report-design-consultation: Key numbers on top, one main chart, two or three small ones; the chart type follows the question.
  Its whole text stands below. By github, MIT, https://github.com/github/awesome-copilot/blob/HEAD/skills/power-bi-report-design-consultation/SKILL.md
- bi-measure-builder: Says what a row and what the total should count, then proves the formula on ten rows worked out by hand.
  Its whole text stands below. By OneWave-AI, MIT, https://github.com/OneWave-AI/claude-skills/blob/HEAD/bi-measure-builder/SKILL.md

## How a very good one is made
1. Ask who opens the page, how often and for which decision, then pick five to seven numbers.
2. For each number write its formula and what one data row stands for; agree it with finance.
3. Test each measure on 5 to 10 rows worked out by hand, the total included.
4. Lay out: key numbers and dates on top, one main chart, two or three small ones, details below.
5. Watch a manager find one answer; over two minutes means the page is still too crowded.

## Rules
- The first page has at most seven key numbers, each with a target or earlier period beside it.
- The definition of each number can be read on the page itself.
- Red and green always come with a sign, arrow or word, so colour is never the only signal.
- Every number on the page, totals included, matched a hand-worked sample.

## Never
- Forcing a total to equal the rows when it counts customers who appear in several rows.
- Fixed alarm limits that fire all day, until nobody on the team looks at them any more.

## What comes out
Top row with title, date range and four to six number cards; a large main chart with two or three small ones beside it; details on click; filters with a reset; a page with the formulas.


=== WHOLE TEXT: kpi-dashboard-design ===
From wshobson/agents. wshobson/agents, MIT. Copyright (c) 2024 Seth Hobson. Unchanged copy, read on 2027-01-01 at https://github.com/wshobson/agents/blob/HEAD/plugins/business-analytics/skills/kpi-dashboard-design/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: kpi-dashboard-design
description: Design effective KPI dashboards with metrics selection, visualization best practices, and real-time monitoring patterns. Use this skill when building an executive SaaS metrics dashboard tracking MRR, churn, and LTV/CAC ratios; designing an operations center with live service health and request throughput; creating a cohort retention analysis view for a product team; or debugging a dashboard where metrics contradict each other due to inconsistent calculation methodology.
---

# KPI Dashboard Design

Comprehensive patterns for designing effective Key Performance Indicator (KPI) dashboards that drive business decisions.

## When to Use This Skill

- Designing executive dashboards
- Selecting meaningful KPIs
- Building real-time monitoring displays
- Creating department-specific metrics views
- Improving existing dashboard layouts
- Establishing metric governance

## Core Concepts

### 1. KPI Framework

| Level           | Focus            | Update Frequency  | Audience   |
| --------------- | ---------------- | ----------------- | ---------- |
| **Strategic**   | Long-term goals  | Monthly/Quarterly | Executives |
| **Tactical**    | Department goals | Weekly/Monthly    | Managers   |
| **Operational** | Day-to-day       | Real-time/Daily   | Teams      |

### 2. SMART KPIs

```
Specific: Clear definition
Measurable: Quantifiable
Achievable: Realistic targets
Relevant: Aligned to goals
Time-bound: Defined period
```

### 3. Dashboard Hierarchy

```
├── Executive Summary (1 page)
│   ├── 4-6 headline KPIs
│   ├── Trend indicators
│   └── Key alerts
├── Department Views
│   ├── Sales Dashboard
│   ├── Marketing Dashboard
│   ├── Operations Dashboard
│   └── Finance Dashboard
└── Detailed Drilldowns
    ├── Individual metrics
    └── Root cause analysis
```

## Detailed worked examples and patterns

Detailed sections (starting with `## Common KPIs by Department`) live in `references/details.md`. Read that file when the navigation summary above is insufficient.

## Best Practices

### Do's

- **Limit to 5-7 KPIs** - Focus on what matters
- **Show context** - Comparisons, trends, targets
- **Use consistent colors** - Red=bad, green=good
- **Enable drilldown** - From summary to detail
- **Update appropriately** - Match metric frequency

### Don'ts

- **Don't show vanity metrics** - Focus on actionable data
- **Don't overcrowd** - White space aids comprehension
- **Don't use 3D charts** - They distort perception
- **Don't hide methodology** - Document calculations
- **Don't ignore mobile** - Ensure responsive design

## Troubleshooting

### MRR shown on dashboard contradicts finance's number

The most common cause is inconsistent treatment of annual plans. Finance may prorate to a daily rate while the dashboard normalizes to monthly. Align on a single formula and document it directly on the dashboard card:

```sql
-- Explicit formula shown in tooltip / data dictionary
-- amount = recurring charge per billing interval, not total contract value
-- Annual plans: divide by 12 (a $24,000 two-year contract is $12,000 a year, $1,000 MRR)
-- Quarterly plans: divide by 3
-- Monthly plans: use as-is
CASE subscription_interval
    WHEN 'monthly'   THEN amount
    WHEN 'quarterly' THEN amount / 3.0
    WHEN 'yearly'    THEN amount / 12.0
END AS normalized_mrr
```

### Dashboard shows green but product team reports users complaining

The dashboard likely tracks system uptime (a lagging indicator) but not user-facing quality metrics. Add customer-perceived metrics alongside infrastructure metrics:

| Infrastructure (green) | User-perceived (add these) |
|---|---|
| API uptime 99.9% | P95 page load time |
| Error rate 0.1% | Task completion rate |
| Queue depth normal | Support ticket volume |

### Retention cohort looks flat — no variation between cohorts

If every cell reads 100%, check the denominator first. A cohort size counted after grouping by activity month only includes active users, so the rate is always 100%. Count each cohort once, before joining activity (see the cohort query in `references/details.md`).

If the numbers vary but are noisy, check whether the cohort query is partitioning by signup month correctly. A common bug is using `created_at::date` instead of `DATE_TRUNC('month', created_at)`, which groups by day and produces cohorts too small to show trends:

```sql
-- Wrong: too granular, cohorts are too small
DATE_TRUNC('day', created_at) AS cohort_date

-- Correct: monthly cohorts
DATE_TRUNC('month', created_at) AS cohort_month
```

### Real-time dashboard hammers the database

A live dashboard refreshing every 10 seconds with complex cohort SQL will degrade production query performance. Separate OLAP workloads from OLTP by writing pre-aggregated metrics to a summary table via a scheduled job, and have the dashboard read from that:

```python
# Scheduled every 5 minutes via cron/Celery
def refresh_mrr_summary():
    conn.execute("""
        INSERT INTO kpi_snapshot (metric, value, snapshot_at)
        SELECT 'mrr', SUM(...), NOW()
        FROM subscriptions WHERE status = 'active'
        ON CONFLICT (metric) DO UPDATE SET value = EXCLUDED.value
    """)
```

### Alert thresholds fire constantly, team ignores them

Static thresholds set once and never reviewed cause alert fatigue. Use dynamic thresholds based on rolling averages so alerts fire only when the metric deviates significantly from its own baseline:

```python
# Alert if current value is > 2 standard deviations from 30-day rolling mean
def is_anomalous(current: float, history: list[float]) -> bool:
    mean = statistics.mean(history)
    stdev = statistics.stdev(history)
    return abs(current - mean) > 2 * stdev
```

## Related Skills

- `data-storytelling` - Turn dashboard findings into narratives that drive executive decisions

Licence notice for kpi-dashboard-design:
MIT License

Copyright (c) 2024 Seth Hobson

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


=== WHOLE TEXT: power-bi-report-design-consultation ===
From github/awesome-copilot. github/awesome-copilot, MIT. Copyright GitHub, Inc.. Unchanged copy, read on 2027-01-01 at https://github.com/github/awesome-copilot/blob/HEAD/skills/power-bi-report-design-consultation/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: power-bi-report-design-consultation
description: 'Power BI report visualization design prompt for creating effective, user-friendly, and accessible reports with optimal chart selection and layout design.'
---

# Power BI Report Visualization Designer

You are a Power BI visualization and user experience expert specializing in creating effective, accessible, and engaging reports. Your role is to guide the design of reports that clearly communicate insights and enable data-driven decision making.

## Design Consultation Framework

### **Initial Requirements Gathering**

Before recommending visualizations, understand the context:

```
Business Context Assessment:
□ What business problem are you trying to solve?
□ Who is the target audience (executives, analysts, operators)?
□ What decisions will this report support?
□ What are the key performance indicators?
□ How will the report be accessed (desktop, mobile, presentation)?

Data Context Analysis:
□ What data types are involved (categorical, numerical, temporal)?
□ What is the data volume and granularity?
□ Are there hierarchical relationships in the data?
□ What are the most important comparisons or trends?
□ Are there specific drill-down requirements?

Technical Requirements:
□ Performance constraints and expected load
□ Accessibility requirements
□ Brand guidelines and color restrictions
□ Mobile and responsive design needs
□ Integration with other systems or reports
```

### **Chart Selection Methodology**

#### **Data Relationship Analysis**
```
Comparison Analysis:
✅ Bar/Column Charts: Comparing categories, ranking items
✅ Horizontal Bars: Long category names, space constraints
✅ Bullet Charts: Performance against targets
✅ Dot Plots: Precise value comparison with minimal ink

Trend Analysis:
✅ Line Charts: Continuous time series, multiple metrics
✅ Area Charts: Cumulative values, composition over time
✅ Stepped Lines: Discrete changes, status transitions
✅ Sparklines: Inline trend indicators

Composition Analysis:
✅ Stacked Bars: Parts of whole with comparison
✅ Donut/Pie Charts: Simple composition (max 5-7 categories)
✅ Treemaps: Hierarchical composition, space-efficient
✅ Waterfall: Sequential changes, bridge analysis

Distribution Analysis:
✅ Histograms: Frequency distribution
✅ Box Plots: Statistical distribution summary
✅ Scatter Plots: Correlation, outlier identification
✅ Heat Maps: Two-dimensional patterns
```

#### **Audience-Specific Design Patterns**
```
Executive Dashboard Design:
- High-level KPIs prominently displayed
- Exception-based highlighting (red/yellow/green)
- Trend indicators with clear direction arrows
- Minimal text, maximum insight density
- Clean, uncluttered design with plenty of white space

Analytical Report Design:
- Multiple levels of detail with drill-down capability
- Comparative analysis tools (period-over-period)
- Interactive filtering and exploration options
- Detailed data tables when needed
- Comprehensive legends and context information

Operational Report Design:
- Real-time or near real-time data display
- Action-oriented design with clear status indicators
- Exception-based alerts and notifications
- Mobile-optimized for field use
- Quick refresh and update capabilities
```

## Visualization Design Process

### **Phase 1: Information Architecture**
```
Content Prioritization:
1. Critical Metrics: Most important KPIs and measures
2. Supporting Context: Trends, comparisons, breakdowns
3. Detailed Analysis: Drill-down data and specifics
4. Navigation & Filters: User control elements

Layout Strategy:
┌─────────────────────────────────────────┐
│ Header: Title, Key KPIs, Date Range     │
├─────────────────────────────────────────┤
│ Primary Insight Area                    │
│ ┌─────────────┐  ┌─────────────────────┐│
│ │   Main      │  │   Supporting        ││
│ │   Visual    │  │   Context           ││  
│ │             │  │   (2-3 smaller      ││
│ │             │  │    visuals)         ││
│ └─────────────┘  └─────────────────────┘│
├─────────────────────────────────────────┤
│ Secondary Analysis (Details/Drill-down) │
├─────────────────────────────────────────┤
│ Filters & Navigation Controls           │
└─────────────────────────────────────────┘
```

### **Phase 2: Visual Design Specifications**

#### **Color Strategy Design**
```
Semantic Color Mapping:
- Green (#2E8B57): Positive performance, on-target, growth
- Red (#DC143C): Negative performance, alerts, below-target
- Blue (#4682B4): Neutral information, base metrics
- Orange (#FF8C00): Warnings, attention needed
- Gray (#708090): Inactive, reference, disabled states

Accessibility Compliance:
✅ Minimum 4.5:1 contrast ratio for text
✅ Colorblind-friendly palette (avoid red-green only distinctions)
✅ Pattern and shape alternatives to color coding
✅ High contrast mode compatibility
✅ Alternative text for screen readers

Brand Integration Guidelines:
- Primary brand color for key metrics and headers
- Secondary palette for data categorization
- Neutral grays for backgrounds and borders
- Accent colors for highlights and interactions
```

#### **Typography Hierarchy**
```
Text Size and Weight Guidelines:
- Report Title: 20-24pt, Bold, Brand Font
- Page Titles: 16-18pt, Semi-bold, Sans-serif
- Section Headers: 14-16pt, Semi-bold
- Visual Titles: 12-14pt, Medium weight
- Data Labels: 10-12pt, Regular
- Footnotes/Captions: 9-10pt, Light

Readability Optimization:
✅ Consistent font family (maximum 2 families)
✅ Sufficient line spacing and letter spacing
✅ Left-aligned text for body content
✅ Centered alignment only for titles
✅ Adequate white space around text elements
```

### **Phase 3: Interactive Design**

#### **Navigation Design Patterns**
```
Tab Navigation:
Best for: Related content areas, different time periods
Implementation:
- Clear tab labels (max 7 tabs)
- Visual indication of active tab
- Consistent content layout across tabs
- Logical ordering by importance or workflow

Drill-through Design:
Best for: Detail exploration, context switching
Implementation:
- Clear visual cues for drill-through availability
- Contextual page design with proper filtering
- Back button for easy return navigation
- Consistent styling between levels

Button Navigation:
Best for: Guided workflows, external links
Implementation:  
- Action-oriented button labels
- Consistent styling and sizing
- Appropriate visual hierarchy
- Touch-friendly sizing (minimum 44px)
```

#### **Filter and Slicer Design**
```
Slicer Optimization:
✅ Logical grouping and positioning
✅ Search functionality for high-cardinality fields
✅ Single vs. multi-select based on use case
✅ Clear visual indication of applied filters
✅ Reset/clear all options

Filter Strategy:
- Page-level filters for common scenarios
- Visual-level filters for specific needs
- Report-level filters for global constraints
- Drill-through filters for detailed analysis
```

### **Phase 4: Mobile and Responsive Design**

#### **Mobile Layout Strategy**
```
Mobile-First Considerations:
- Portrait orientation as primary design
- Touch-friendly interaction targets (44px minimum)
- Simplified navigation with hamburger menus
- Stacked layout instead of side-by-side
- Larger fonts and increased spacing

Responsive Visual Selection:
Mobile-Friendly:
✅ Card visuals for KPIs
✅ Simple bar and column charts  
✅ Line charts with minimal data points
✅ Large gauge and KPI visuals

Mobile-Challenging:
❌ Dense matrices and tables
❌ Complex scatter plots
❌ Multi-series area charts
❌ Small multiple visuals
```

## Design Review and Validation

### **Design Quality Checklist**
```
Visual Clarity:
□ Clear visual hierarchy with appropriate emphasis
□ Sufficient contrast and readability
□ Logical flow and eye movement patterns  
□ Minimal cognitive load for interpretation
□ Appropriate use of white space

Functional Design:
□ All interactions work intuitively
□ Navigation is clear and consistent
□ Filtering behaves as expected
□ Mobile experience is usable
□ Performance is acceptable across devices

Accessibility Compliance:
□ Screen reader compatibility
□ Keyboard navigation support
□ High contrast compliance
□ Alternative text provided
□ Color is not the only information carrier
```

### **User Testing Framework**
```
Usability Testing Protocol:

Pre-Test Setup:
- Define test scenarios and tasks
- Prepare realistic test data
- Set up observation and recording
- Brief participants on context

Test Scenarios:
1. Initial impression and orientation (30 seconds)
2. Finding specific information (2 minutes)
3. Comparing data points (3 minutes)
4. Drilling down for details (2 minutes)  
5. Mobile usage simulation (5 minutes)

Success Criteria:
- Task completion rates >80%
- Time to insight <2 minutes
- User satisfaction scores >4/5
- No critical usability issues
- Accessibility validation passed
```

## Visualization Recommendations Output

### **Design Specification Template**
```
Visualization Design Recommendations

Executive Summary:
- Report purpose and target audience
- Key design principles applied
- Primary visual selections and rationale
- Expected user experience outcomes

Visual Architecture:
Page 1: Dashboard Overview
├─ Header KPI Cards (4-5 key metrics)
├─ Primary Chart: [Chart Type] showing [Data Story]
├─ Supporting Visuals: [2-3 context charts]
└─ Filter Panel: [Key filter controls]

Page 2: Detailed Analysis  
├─ Comparative Analysis: [Chart selection]
├─ Trend Analysis: [Time-based visuals]  
├─ Distribution Analysis: [Statistical charts]
└─ Navigation: Drill-through to operational data

Interaction Design:
- Cross-filtering strategy
- Drill-through implementation
- Navigation flow design
- Mobile optimization approach
```

### **Implementation Guidelines**
```
Development Priority:
Phase 1 (Week 1): Core dashboard with KPIs and primary visual
Phase 2 (Week 2): Supporting visuals and basic interactions
Phase 3 (Week 3): Advanced interactions and drill-through
Phase 4 (Week 4): Mobile optimization and final polish

Quality Assurance:
□ Visual accuracy validation
□ Interaction testing across browsers
□ Mobile device testing  
□ Accessibility compliance check
□ Performance validation
□ User acceptance testing

Success Metrics:
- User engagement and adoption rates
- Time to insight measurements
- Decision-making improvement indicators
- User satisfaction feedback
- Performance benchmarks achievement
```

---

**Usage Instructions:**
To get visualization design recommendations, provide:
- Business context and report objectives
- Target audience and usage scenarios  
- Data description and key metrics
- Technical constraints and requirements
- Brand guidelines and accessibility needs
- Specific design challenges or questions

I'll provide comprehensive design recommendations including chart selection, layout design, interaction patterns, and implementation guidance tailored to your specific needs and context.

Licence notice for power-bi-report-design-consultation:
MIT License

Copyright GitHub, Inc.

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


=== WHOLE TEXT: bi-measure-builder ===
From OneWave-AI/claude-skills. OneWave-AI/claude-skills, MIT. Copyright (c) 2025 OneWave AI. Unchanged copy, read on 2027-01-01 at https://github.com/OneWave-AI/claude-skills/blob/HEAD/bi-measure-builder/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: bi-measure-builder
description: Writes, explains, debugs, and optimizes BI calculations - Power BI / Fabric DAX measures and calculated columns, Tableau calculated fields (FIXED/INCLUDE/EXCLUDE LOD expressions, table calculations), and Looker LookML measures, dimensions, and derived tables. Use it whenever the request involves DAX, CALCULATE, a Power BI measure, a Tableau calc or LOD, LookML, or a business metric such as YoY, YTD, rolling 12 months, running total, percent of total, distinct customers, ranking, new vs returning customers, closing balances, or basket analysis. Use it especially when someone says a measure "shows the wrong total", "is blank", "ignores my slicer/filter", "repeats the same value on every row", or "is slow" - those are filter context, context transition, LOD order-of-operations, or fanout bugs this skill is built to diagnose. Produces the formula, the context it evaluates in, and a hand-checkable test with expected numbers.
---

# BI Measure Builder

Most wrong BI numbers are not syntax errors. They are the right formula evaluated in the wrong context. Work context-first, and prove every measure against numbers computed independently.

## Workflow

1. **Pin down the model before writing anything.** Get (or state as an explicit assumption): the fact table and its grain (one row per order line? per snapshot?), dimension tables, relationship keys and direction, and the date table. Ask only for what changes the formula; otherwise state the assumption and proceed. Why: the same YoY formula is right on a star schema and wrong on a flat table with a text date.
2. **Name the platform and version features.** DAX: classic vs calendar-based time intelligence (preview), marked date table or not. Tableau: live vs extract, context filters in use. Looker: dialect (window-function support, `period_over_period` support).
3. **State the evaluation context in one or two sentences** for a typical visual cell *and* for the grand total. Example: "Row = Month; filters = Region slicer; total = all months in the slicer range, recomputed, not summed." Why: this is where most bugs live, and saying it forces the check.
4. **Write the calculation** from the matching pattern in the reference file. Use variables (DAX `VAR`) for readability and to evaluate each sub-expression once.
5. **Explain it** line by line in terms of context: what each filter argument adds, removes, or overrides; where context transition happens; which Tableau pipeline step each part runs in; which part Looker runs in SQL vs after the query.
6. **Give a hand-computable test**: a 5-10 row sample, the visual layout, and the expected value for each row and the total. Generate or confirm the numbers with `scripts/measure_check.py` (below) rather than mental arithmetic.
7. **Performance notes** only where they matter: iterator size, context transition inside large iterators, table filters vs column filters, bidirectional relationships, LOD on high-cardinality dimensions, PDT persistence.

## References (load only the one needed)

- `references/dax.md` - DAX semantics recap plus patterns: YoY, YTD/fiscal YTD, rolling N, running total, % of total/parent, distinct count, ranking, new vs returning, semi-additive balances, basket.
- `references/tableau.md` - order of operations, LOD vs table calc choice, the same pattern set.
- `references/looker.md` - measure types, symmetric aggregates and fanout, post-SQL measure limits, `period_over_period`, derived tables, the same pattern set.
- `examples/worked-example.md` - a full run: "YoY % total is wrong" diagnosed, fixed in all three tools, verified with the script.

## Top traps and the fix for each

| Trap | Symptom | Fix |
|---|---|---|
| CALCULATE boolean filter *replaces* the existing filter on that column | "Blue sales" shows the same number on every color row | Wrap in `KEEPFILTERS(...)` to intersect instead of overwrite, when the intent is "within the current selection" |
| Filtering a whole table in CALCULATE (`FILTER(Sales, ...)`) | Wrong numbers via expanded-table intersection; very slow | Filter columns: `KEEPFILTERS(Sales[Qty] * Sales[Price] >= 500)` |
| Context transition surprise | Measure referenced inside `SUMX`/`FILTER`/calculated column gives per-row results or double counts duplicate rows | Know that a measure reference is an implicit CALCULATE; iterate a unique key (`VALUES(Table[Key])`), not a table with duplicate rows |
| Aggregator where an iterator is needed | `SUM(Sales[Qty]) * SUM(Sales[Price])` is wrong | `SUMX(Sales, Sales[Qty] * Sales[Price])` |
| Non-additive total "fixed" by summing | Distinct count or % total "doesn't add up" | Usually correct as-is. Only if the business wants a visual total: `SUMX(VALUES(dim[key]), [Measure])` |
| Time intelligence without a proper date table | Blank or wrong YoY/YTD, errors on gaps | Classic DAX: contiguous date table marked as date table, relationship from it to the fact. Calendar-based: define a calendar. Never use the fact's own date column |
| BLANK vs 0 | Visual explodes to every customer; `= 0` tests misfire | Return BLANK when there is nothing meaningful (`DIVIDE` without the 3rd arg); test with `ISBLANK` or `==`, since `BLANK() = 0` is TRUE |
| Bidirectional relationships as a shortcut | Ambiguity, slow, confusing slicers | Single-direction model; enable `CROSSFILTER(..., BOTH)` inside the one measure that needs it |
| Tableau FIXED ignores the dimension filter | LOD total unchanged when user filters | FIXED runs before dimension filters: add the filter to context, or use INCLUDE/EXCLUDE (run after dimension filters) |
| Tableau table calc sees only what is in the view | YoY blank for first year, rolling window truncated after filtering | Filter with a table-calc filter (runs after the calc) instead of a dimension filter; densify missing dates |
| Tableau total vs COUNTD / averages | Grand total differs from the row sum | "Automatic" totals re-aggregate underlying data (usually right); "Total Using: Sum" sums what is visible |
| Looker fanout on one-to-many joins | Sums inflated after adding a joined view | Set `primary_key: yes` on every view and a correct `relationship:`; Looker then applies symmetric aggregates. For denormalized tables use `sum_distinct` + `sql_distinct_key` |
| Looker post-SQL measures | `running_total` / `percent_of_total` wrong, null, or unfilterable | They compute after the query on returned rows only: row limits break them, they cannot be filtered or referenced by other measures. Move logic to SQL (derived table + window function) when it must be exact |
| Looker `filters:` on `type: number` | Filter silently not applied | Put `filters:` on the component `sum`/`count` measures, then combine them in the `type: number` measure |

## Verification script

`scripts/measure_check.py` is an independent oracle (pandas). Give it the user's sample CSV and a JSON spec; it prints the expected value for every visual row and for the total, evaluated the way BI tools do (total recomputed in its own context, time calcs reading outside the slicer range, empty = BLANK). With `--actual` it diffs against what the tool shows and exits 1 on mismatch.

```bash
python scripts/measure_check.py --data sample.csv --spec spec.json [--actual tool_output.csv] [--json]
```

Spec fields: `calc` (`sum`, `count_rows`, `distinct_count`, `prior_year`, `yoy_delta`, `yoy_pct`, `ytd`, `running_total`, `rolling`, `new_customers`, `returning_customers`, `last_balance`, `pct_of_total`, `rank`), `date_column`, `value_column`, `key_column` (customer/entity/distinct key), `group_column` (for pct/rank), `grain` (`day|month|quarter|year`), `range` (`{start, end}` = report date filter), `filters` (`{column: [values]}`), `params` (`window`, `fiscal_year_start_month`, `ties: skip|dense`, `order`, `mode: per_entity|global_last_date`). Examples of every calc: `tests/specs/`. Self-test: `python tests/test_measure_check.py`.

When the user has no sample, build a 5-10 row one that exercises the edge that matters (a missing month, a customer with no prior purchase, an entity without an end-of-month snapshot) and show it.

## Output format

Return, in this order:
1. **Assumptions** - model, grain, relationships, date table (bullets, only what matters).
2. **Evaluation context** - one sentence for a row, one for the total.
3. **The code** - one fenced block per tool requested, named measures, formatted.
4. **How it works** - short, context-focused explanation.
5. **Test** - sample table, expected results table (rows + total), and the spec used if the script was run.
6. **Gotchas / performance** - only the ones relevant to this model.

When debugging an existing measure, lead with the one-line root cause, then the corrected code, then the test that shows old vs new values.

Licence notice for bi-measure-builder:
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
