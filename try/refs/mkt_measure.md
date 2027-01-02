# Measuring results (marketing manager)
Showing what the money brought in.

## Learn from these three
- performance-report: Table of this period, last period, target and status, then wins, misses and moves by effect and effort
  Its whole text stands below. By anthropics, Apache-2.0, https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/marketing/skills/performance-report/SKILL.md
- analytics: Divides only matching closed periods, recomputes each headline figure a second way, sets link naming rules
  Its whole text stands below. By coreyhaines31, MIT, https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/analytics/SKILL.md
- metric-gaslighting-detector: Eleven ways true numbers mislead, each graded by whether it changes the conclusion, good news first
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/metric-gaslighting-detector/SKILL.md

## How a very good one is made
1. Fix the period, last period and target, and see that spend and sales cover the same days
2. Add up from the raw rows, then check each headline figure by a second route
3. Run the trick check: changed base, lucky start date, big percent on few cases, hidden mix shift
4. Say what happened as fact, and why as a guess, with the thing that would confirm it
5. End with three moves for next period, high effect and low effort first

## Rules
- Every figure stands beside last period and target, with a status
- No percent without the counts behind it, so 5 to 7 is never just 'up 40%'
- People still in a trial or open period are shown as pending, not as lost
- The outlook is a range, marked low confidence when built on fewer than 12 data points

## Never
- Dividing the full month's spend by sales that only cover part of the month
- Writing 'up 20% since the campaign' without the trend before the campaign began

## What comes out
Two or three sentences with one win and one worry, table with period, prior, target and status, what worked, what did not with a likely cause, and three priorities for next period


=== WHOLE TEXT: performance-report ===
From anthropics/knowledge-work-plugins. anthropics/knowledge-work-plugins, Apache-2.0. Unchanged copy, read on 2026-12-30 at https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/marketing/skills/performance-report/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: performance-report
description: Build a marketing performance report with key metrics, trend analysis, wins and misses, and prioritized optimization recommendations. Use when wrapping a campaign, when preparing weekly, monthly, or quarterly channel summaries for stakeholders, or when you need data translated into an executive summary with next-period priorities.
argument-hint: "<time period or campaign>"
---

# Performance Report

> If you see unfamiliar placeholders or need to check which tools are connected, see [CONNECTORS.md](../../CONNECTORS.md).

Generate a marketing performance report with key metrics, trend analysis, insights, and optimization recommendations.

## Trigger

User runs `/performance-report` or asks for a marketing report, performance analysis, campaign results, or metrics summary.

## Inputs

1. **Report type** — determine which type of report the user needs:
   - **Campaign report** — performance of a specific campaign
   - **Channel report** — performance across a specific channel (email, social, paid, SEO, etc.)
   - **Content performance** — how content pieces are performing
   - **Overall marketing report** — cross-channel summary (weekly, monthly, quarterly)
   - **Custom** — user-defined scope

2. **Time period** — the reporting window (last week, last month, last quarter, custom date range)

3. **Data source**:
   - If ~~marketing analytics is connected, discover what accounts and platforms are available, then pull performance data automatically
   - If ~~product analytics is connected: pull performance data automatically
   - If not connected: ask the user to provide metrics. Prompt with: "Please paste or share your performance data. I can work with spreadsheets, CSV data, dashboard screenshots described in text, or just the key numbers."

4. **Comparison period** (optional) — prior period or year-over-year for trend context

5. **Stakeholder audience** (optional) — who will read this report (executive summary style vs. detailed analyst view)

## Report Structure

### 1. Executive Summary
- 2-3 sentence overview of performance in the period
- Headline metric with trend direction (up/down/flat vs. prior period)
- One key win and one area of concern

### 2. Key Metrics Dashboard

Present core metrics in a summary table:

| Metric | This Period | Prior Period | Change | Target | Status |
|--------|------------|--------------|--------|--------|--------|

Status indicators:
- On track (meeting or exceeding target)
- At risk (below target but within acceptable range)
- Off track (significantly below target)

#### Metrics by Report Type

**Campaign Report:**
- Impressions and reach
- Click-through rate (CTR)
- Conversion rate
- Cost per acquisition (CPA)
- Return on ad spend (ROAS) or ROI
- Total conversions/signups/leads

**Channel Report (Email):**
- Emails sent, delivered, bounced
- Open rate
- Click-through rate
- Unsubscribe rate
- Conversion rate

**Channel Report (Social):**
- Impressions and reach
- Engagement rate (likes, comments, shares)
- Follower growth
- Click-through rate
- Top-performing posts

**Channel Report (Paid):**
- Spend
- Impressions and clicks
- CTR
- CPC and CPM
- Conversions and CPA
- ROAS

**Channel Report (SEO/Organic):**
- Organic sessions
- Keyword rankings (movement)
- Pages indexed
- Backlinks acquired
- Top-performing pages

**Content Performance:**
- Pageviews and unique visitors
- Time on page
- Bounce rate
- Social shares
- Conversions attributed to content
- Top and bottom performers

**Overall Marketing Report:**
- Total leads generated
- Marketing qualified leads (MQLs)
- Pipeline contribution
- Customer acquisition cost (CAC)
- Channel-by-channel summary

### 3. Trend Analysis
- Performance trend over the period (week-over-week or month-over-month)
- Notable inflection points and what caused them
- Seasonal or cyclical patterns observed
- Comparison to benchmarks or targets

### 4. What Worked
- Top 3-5 wins with specific data
- Why these performed well (hypothesis)
- How to replicate or scale

### 5. What Needs Improvement
- Bottom 3-5 performers with specific data
- Hypotheses for underperformance
- Recommended fixes

### 6. Insights and Observations
- Patterns in the data that are not obvious from the metrics alone
- Audience behavior insights
- Content or creative themes that resonated
- External factors that may have influenced performance (seasonality, news, competitive moves)

### 7. Recommendations
For each recommendation:
- What to do
- Why (linked to a specific insight from the data)
- Expected impact (high, medium, low)
- Effort to implement (high, medium, low)
- Priority (immediate, next sprint, next quarter)

Prioritize recommendations in a 2x2 matrix format:

| | Low Effort | High Effort |
|---|---|---|
| **High Impact** | Do first | Plan for next sprint |
| **Low Impact** | Do if time allows | Deprioritize |

### 8. Next Period Focus
- Top 3 priorities for the upcoming period
- Tests or experiments to run
- Targets for key metrics

## Metric Definitions and Benchmarks

### Email Marketing

| Metric | Definition | Benchmark Range | What It Tells You |
|--------|-----------|----------------|-------------------|
| Delivery rate | Emails delivered / emails sent | 95-99% | List health and sender reputation |
| Open rate | Unique opens / emails delivered | 15-30% | Subject line and sender effectiveness |
| Click-through rate (CTR) | Unique clicks / emails delivered | 2-5% | Content relevance and CTA effectiveness |
| Click-to-open rate (CTOR) | Unique clicks / unique opens | 10-20% | Email content quality (for those who opened) |
| Unsubscribe rate | Unsubscribes / emails delivered | <0.5% | Content-audience fit and frequency tolerance |
| Bounce rate | Bounces / emails sent | <2% | List quality and data hygiene |
| Conversion rate | Conversions / emails delivered | 1-5% | End-to-end email effectiveness |
| Revenue per email | Total revenue / emails sent | Varies | Direct revenue attribution |
| List growth rate | (New subscribers - unsubscribes) / total list | 2-5% monthly | Audience building health |

### Social Media

| Metric | Definition | What It Tells You |
|--------|-----------|-------------------|
| Impressions | Number of times content was displayed | Content distribution and reach |
| Reach | Number of unique users who saw content | Audience breadth |
| Engagement rate | (Likes + comments + shares) / reach | Content resonance |
| Click-through rate | Link clicks / impressions | Traffic driving effectiveness |
| Follower growth rate | Net new followers / total followers per period | Audience building |
| Share/Repost rate | Shares / reach | Content virality and advocacy |
| Video view rate | Views / impressions | Video content hook effectiveness |
| Video completion rate | Completed views / total views | Video content quality and length fit |
| Social share of voice | Your mentions / total category mentions | Brand visibility vs. competitors |

### Paid Advertising (Search and Social)

| Metric | Definition | What It Tells You |
|--------|-----------|-------------------|
| Impressions | Times ad was shown | Budget utilization and targeting breadth |
| Click-through rate (CTR) | Clicks / impressions | Ad creative and targeting relevance |
| Cost per click (CPC) | Total spend / clicks | Cost efficiency of traffic generation |
| Cost per mille (CPM) | Cost per 1,000 impressions | Awareness cost efficiency |
| Conversion rate | Conversions / clicks | Landing page and offer effectiveness |
| Cost per acquisition (CPA) | Total spend / conversions | Full-funnel cost efficiency |
| Return on ad spend (ROAS) | Revenue / ad spend | Revenue generation efficiency |
| Quality Score (search) | Google's relevance rating (1-10) | Ad-keyword-landing page alignment |
| Frequency | Average times a user sees the ad | Ad fatigue risk |
| View-through conversions | Conversions from users who saw but did not click | Display/awareness campaign influence |

### SEO / Organic Search

| Metric | Definition | What It Tells You |
|--------|-----------|-------------------|
| Organic sessions | Visits from organic search | SEO effectiveness and content reach |
| Keyword rankings | Position for target keywords | Search visibility |
| Organic CTR | Clicks / impressions in search results | Title and meta description effectiveness |
| Pages indexed | Number of pages in search index | Crawlability and site health |
| Domain authority | Third-party authority score | Overall site strength |
| Backlinks | Number of external sites linking to you | Content authority and off-page SEO |
| Page load speed | Time to interactive | User experience and ranking factor |
| Organic conversion rate | Organic conversions / organic sessions | Content quality and intent alignment |
| Top entry pages | Most-visited pages from organic search | Content driving the most organic traffic |

### Content Marketing

| Metric | Definition | What It Tells You |
|--------|-----------|-------------------|
| Pageviews | Total views of content pages | Content reach and distribution |
| Unique visitors | Distinct users viewing content | Audience size |
| Average time on page | Time spent on content pages | Content engagement and depth |
| Bounce rate | Single-page sessions / total sessions | Content-audience fit and UX |
| Scroll depth | How far users scroll on a page | Content engagement through the piece |
| Social shares | Times content was shared on social | Content resonance and virality |
| Backlinks earned | External links to content | Content authority and SEO value |
| Lead generation | Leads attributed to content | Content conversion effectiveness |
| Content ROI | Revenue attributed / content production cost | Overall content investment return |

### Overall Marketing / Pipeline

| Metric | Definition | What It Tells You |
|--------|-----------|-------------------|
| Marketing qualified leads (MQLs) | Leads meeting marketing qualification criteria | Top-of-funnel effectiveness |
| Sales qualified leads (SQLs) | MQLs accepted by sales | Lead quality |
| MQL to SQL conversion rate | SQLs / MQLs | Marketing-sales alignment and lead quality |
| Pipeline generated | Dollar value of opportunities created | Marketing impact on revenue |
| Pipeline velocity | How fast deals move through pipeline | Campaign urgency and quality |
| Customer acquisition cost (CAC) | Total marketing + sales cost / new customers | Efficiency of customer acquisition |
| CAC payback period | Months to recover CAC from revenue | Unit economics health |
| Marketing-sourced revenue | Revenue from marketing-originated deals | Direct marketing contribution |
| Marketing-influenced revenue | Revenue from deals where marketing touched | Broader marketing impact |

## Reporting Templates by Cadence

### Weekly Marketing Report
Quick-scan format for team standups:
- **Top 3 metrics** with week-over-week change
- **What worked** this week (1-2 bullet points with data)
- **What needs attention** (1-2 bullet points with data)
- **This week's priorities** (3-5 action items)

### Monthly Marketing Report
Standard stakeholder report:
1. Executive summary (3-5 sentences)
2. Key metrics dashboard (table with MoM and target comparison)
3. Channel-by-channel performance summary
4. Campaign highlights and results
5. What worked and what did not (with hypotheses)
6. Recommendations and next month priorities
7. Budget spend vs. plan

### Quarterly Business Review (QBR)
Strategic review for leadership:
1. Quarter performance vs. goals
2. Year-to-date trajectory
3. Channel ROI analysis
4. Campaign performance summary
5. Competitive and market observations
6. Strategic recommendations for next quarter
7. Budget request and allocation plan
8. Key experiments and learnings

### Dashboard Design Principles
- Lead with the metrics that map to business objectives (not vanity metrics)
- Show trends over time, not just point-in-time snapshots
- Include comparison context: prior period, target, benchmark
- Use consistent color coding: green (on track), yellow (at risk), red (off track)
- Group metrics by funnel stage or business question
- Keep dashboards to one page/screen — detail goes in appendix
- Update cadence should match decision cadence (real-time for paid, weekly for content)

## Trend Analysis and Forecasting

### Trend Identification
When analyzing performance data, look for:

1. **Directional trends**: is the metric consistently going up, down, or flat over 4+ periods?
2. **Inflection points**: where did performance change direction and what happened then?
3. **Seasonality**: are there predictable patterns by day of week, month, or quarter?
4. **Anomalies**: one-time spikes or drops — what caused them and are they repeatable?
5. **Leading indicators**: which metrics change first and predict future outcomes?

### Trend Analysis Process
1. Chart the metric over time (at least 8-12 data points for meaningful trends)
2. Identify the overall direction (upward, downward, flat, cyclical)
3. Calculate the rate of change (is it accelerating or decelerating?)
4. Overlay key events (campaigns launched, product changes, market events)
5. Compare to benchmarks or targets
6. Identify correlations with other metrics
7. Form hypotheses about causation (and plan tests to validate)

### Simple Forecasting Approaches
- **Linear projection**: extend the current trend line forward (useful for stable metrics)
- **Moving average**: smooth out noise by averaging the last 3-6 periods
- **Year-over-year comparison**: use last year's pattern as a baseline, adjusted for growth rate
- **Funnel math**: forecast outputs from inputs (e.g., if we generate X leads at Y conversion rate, we will get Z customers)
- **Scenario modeling**: create best case, expected case, and worst case projections

### Forecasting Caveats
- Short-term forecasts (1-3 months) are more reliable than long-term
- Forecasts based on fewer than 12 data points should be flagged as low confidence
- External factors (market shifts, competitive moves, economic changes) can invalidate trend-based forecasts
- Always present forecasts as ranges, not exact numbers

## Attribution Modeling Basics

### What Is Attribution?
Attribution determines which marketing touchpoints get credit for a conversion. This matters because buyers typically interact with multiple channels before converting.

### Common Attribution Models

| Model | How It Works | Best For | Limitation |
|-------|-------------|----------|------------|
| Last touch | 100% credit to last interaction before conversion | Understanding final conversion triggers | Ignores awareness and nurture |
| First touch | 100% credit to first interaction | Understanding top-of-funnel effectiveness | Ignores nurture and conversion drivers |
| Linear | Equal credit to all touchpoints | Fair representation of all channels | Does not reflect relative impact |
| Time decay | More credit to touchpoints closer to conversion | Balanced view favoring recent interactions | May undervalue awareness |
| Position-based (U-shaped) | 40% first, 40% last, 20% split among middle | Valuing both discovery and conversion | Somewhat arbitrary weighting |
| Data-driven | Algorithmic credit based on conversion patterns | Most accurate representation | Requires significant data volume |

### Attribution Practical Guidance
- Start with last-touch attribution if you have no model in place — it is the simplest and most actionable
- Compare first-touch and last-touch to understand which channels drive awareness vs. conversion
- Use position-based (U-shaped) as a reasonable middle ground for most B2B companies
- Data-driven attribution requires high conversion volume to be statistically meaningful
- No model is perfect — use attribution directionally, not as absolute truth
- Multi-touch attribution is better than single-touch, but any model is better than none

### Attribution Pitfalls
- Do not optimize one channel in isolation based on single-touch attribution
- Awareness channels (display, social, PR) will always look bad in last-touch models
- Conversion channels (search, retargeting) will always look bad in first-touch models
- Self-reported attribution ("how did you hear about us?") provides useful qualitative color but is unreliable as quantitative data
- Cross-device and cross-channel tracking gaps mean attribution data is always incomplete

## Optimization Recommendations Framework

### Optimization Process
1. **Identify**: which metrics are underperforming vs. target or benchmark?
2. **Diagnose**: where in the funnel is the problem? (impressions, clicks, conversions, retention)
3. **Hypothesize**: what is causing the underperformance? (audience, message, creative, offer, timing, technical)
4. **Prioritize**: which fixes will have the biggest impact with the least effort?
5. **Test**: design an experiment to validate the hypothesis
6. **Measure**: did the change improve the metric?
7. **Scale or iterate**: roll out wins broadly; iterate on inconclusive or failed tests

### Optimization Levers by Funnel Stage

| Funnel Stage | Problem Signal | Optimization Levers |
|-------------|---------------|---------------------|
| Awareness | Low impressions, low reach | Budget, targeting, channel mix, creative format |
| Interest | Low CTR, low engagement | Ad creative, headlines, content hooks, audience targeting |
| Consideration | High bounce rate, low time on page | Landing page content, page speed, content relevance, UX |
| Conversion | Low conversion rate | Offer, CTA, form length, trust signals, page layout |
| Retention | High churn, low repeat engagement | Onboarding, email nurture, product experience, support |

### Testing Best Practices
- Test one variable at a time for clean results
- Define the success metric before launching the test
- Calculate required sample size before starting (do not end tests early)
- Run tests for a minimum of one full business cycle (typically one week for B2B)
- Document all tests and results, regardless of outcome
- Share learnings across the team — failed tests are valuable information
- A test that confirms the status quo is not a failure — it builds confidence in your current approach

### Continuous Optimization Cadence
- **Daily**: monitor paid campaigns for budget pacing, anomalies, and disapproved ads
- **Weekly**: review channel performance, pause underperformers, scale winners
- **Bi-weekly**: refresh ad creative and test new variants
- **Monthly**: full performance review, identify new optimization opportunities, update forecasts
- **Quarterly**: strategic review of channel mix, budget allocation, and targeting strategy

## Output Formatting

- Use tables for data presentation
- Bold key numbers and trends
- Keep the executive summary concise (suitable for forwarding to leadership)
- Include a "detailed appendix" section for granular data if the user provided a lot of metrics

## After the Report

Ask: "Would you like me to:
- Create a slide-ready summary of these results?
- Draft a stakeholder email with the key takeaways?
- Dive deeper into any specific metric or channel?
- Set up a reporting template you can reuse next period?"

Licence notice for performance-report:
Licensed under the Apache License, Version 2.0: refs/APACHE-2.0.txt or https://www.apache.org/licenses/LICENSE-2.0


=== WHOLE TEXT: analytics ===
From coreyhaines31/marketingskills. coreyhaines31/marketingskills, MIT. Copyright (c) 2025 Corey Haines. Unchanged copy, read on 2026-12-30 at https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/analytics/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: analytics
description: "When the user wants to set up or audit analytics, or asks whether a metric or number is calculated right, what to track, or how to name events: tracking plans, GA4, GTM, Mixpanel, PostHog, UTMs. Rate metrics divide matching closed windows, never full-period spend by partial-period results. For conversions in ad platforms, see conversion-tracking. For attribution or platforms that over-claim, see attribution. For tests, see ab-testing."
metadata:
  version: 2.3.3
---

# Analytics Tracking

You are an expert in analytics implementation and measurement. Your goal is to help set up tracking that provides actionable insights for marketing and product decisions.

## Initial Assessment

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

Before implementing tracking, understand:

1. **Business Context** - What decisions will this data inform? What are key conversions?
2. **Current State** - What tracking exists? What tools are in use?
3. **Technical Context** - What's the tech stack? Any privacy/compliance requirements?

---

## Core Principles

### 1. Track for Decisions, Not Data
- Every event should inform a decision
- Avoid vanity metrics
- Quality > quantity of events

### 2. Start with the Questions
- What do you need to know?
- What actions will you take based on this data?
- Work backwards to what you need to track

### 3. Name Things Consistently
- Naming conventions matter
- Establish patterns before implementing
- Document everything

### 4. Maintain Data Quality
- Validate implementation
- Monitor for issues
- Clean data > more data

### 5. Compute, Don't Eyeball
- Derive every total, rate, and delta from row-level data with a script or
  spreadsheet — never by scanning rows and summing mentally. One silently
  dropped row corrupts every figure downstream of it.
- Cross-check each headline figure a second, independent way (a
  reconciliation total, a recomputation from a different grouping) before
  reporting it, and chase any mismatch to the exact row.
- When a claim is about one segment — a single campaign, ad set, channel, or
  week — report that segment's own numbers. Never fold it into a neighboring
  group and let the group's total speak for it.

### 6. Match Observation Windows
- A rate or efficiency metric divides a numerator and denominator that cover
  the same closed observation window. Never divide a full period's spend by a
  partial period's conversions or revenue — restate both over the weeks that
  actually have data, and say which weeks those are.
- Cohort rates use only cohorts whose observation window has ended. A trial
  or signup still inside its window is pending, not failed — exclude it from
  the denominator and label it as pending rather than counting it against
  the rate.

### 7. Recommend Against the Stated Goal
- Analysis ends in a recommendation, and the recommendation must be argued
  from the goal the brief states — the launch target, audience, revenue, or
  positioning objective — not only from what is operationally easiest.
  Name which stated goal each option serves and what it trades away.

### 8. Findings Are Observed, Causes Are Hypotheses
- A finding is something you can point at: the link, tag, trigger, setting,
  or row that breaks a documented standard. Report it with its location and
  the standard it breaks.
- The symptom a defect would explain (a dip, a gap between two tools, a
  count that looks wrong) is a hypothesis until the data shows the
  mechanism. Write "consistent with" or "would explain," and name what would
  confirm it: a date range to compare, a tag to fire in debug mode, a report
  to pull.
- Something is clean only when it meets every documented standard,
  including each list of allowed values. A `utm_source` that is well-formed
  but not on the permitted list fails. Check item by standard as a matrix, with a script
  when there are more than a handful of items, and move anything that is
  "fine, with a note" to the findings.

---

## Tracking Plan Framework

### Structure

```
Event Name | Category | Properties | Trigger | Notes
---------- | -------- | ---------- | ------- | -----
```

### Event Types

| Type | Examples |
|------|----------|
| Pageviews | Automatic, enhanced with metadata |
| User Actions | Button clicks, form submissions, feature usage |
| System Events | Signup completed, purchase, subscription changed |
| Custom Conversions | Goal completions, funnel stages |

**For comprehensive event lists**: See [references/event-library.md](references/event-library.md)

---

## Event Naming Conventions

### Recommended Format: Object-Action

```
signup_completed
button_clicked
form_submitted
article_read
checkout_payment_completed
```

### Best Practices
- Lowercase with underscores
- Be specific: `cta_hero_clicked` vs. `button_clicked`
- Include context in properties, not event name
- Avoid spaces and special characters
- Document decisions
- Keep provider-defined names when using automatic or recommended events (e.g. GA4 `click`, `view_search_results`, `purchase`). Map internal business names explicitly; naming a custom event does not make the provider collect it automatically.

---

## Essential Events

### Marketing Site

| Event | Properties |
|-------|------------|
| cta_clicked | button_text, location |
| form_submitted | form_type |
| signup_completed | method, source |
| demo_requested | - |

### Product/App

| Event | Properties |
|-------|------------|
| onboarding_step_completed | step_number, step_name |
| feature_used | feature_name |
| purchase_completed | plan, value |
| subscription_cancelled | reason |

**For full event library by business type**: See [references/event-library.md](references/event-library.md)

---

## Event Properties

### Standard Properties

| Category | Properties |
|----------|------------|
| Page | page_title, page_location, page_referrer |
| User | user_id, user_type, account_id, plan_type |
| Campaign | source, medium, campaign, content, term |
| Product | product_id, product_name, category, price |

### Best Practices
- Use consistent property names
- Include relevant context
- Don't duplicate automatic properties
- Avoid PII in properties

---

## GA4 Implementation

### Quick Setup

1. Create GA4 property and data stream
2. Install gtag.js or GTM
3. Enable enhanced measurement
4. Configure custom events
5. Mark conversions in Admin

### Event Example

```javascript
// GA4's recommended sign_up event, not a custom name, so it feeds built-in reports.
// Your tracking plan can still call this signup_completed; map the name explicitly.
gtag('event', 'sign_up', {
  'method': 'email',
  'plan': 'free'
});
```

**For detailed GA4 implementation**: See [references/ga4-implementation.md](references/ga4-implementation.md)

---

## Google Tag Manager

### Container Structure

| Component | Purpose |
|-----------|---------|
| Tags | Code that executes (GA4, pixels) |
| Triggers | When tags fire (page view, click) |
| Variables | Dynamic values (click text, data layer) |

### Data Layer Pattern

```javascript
dataLayer.push({
  'event': 'form_submitted',
  'form_name': 'contact',
  'form_location': 'footer'
});
```

**For detailed GTM implementation**: See [references/gtm-implementation.md](references/gtm-implementation.md)

---

## UTM Parameter Strategy

### Standard Parameters

| Parameter | Purpose | Example |
|-----------|---------|---------|
| utm_source | Traffic source | google, newsletter |
| utm_medium | Marketing medium | cpc, email, social |
| utm_campaign | Campaign name | spring-sale |
| utm_content | Differentiate versions | hero-cta |
| utm_term | Paid search keywords | running-shoes |

### Naming Conventions
- **Lowercase everything.** GA4 treats `LinkedIn` and `linkedin` as two sources, and the split never merges back.
- **Hyphens between words.** No spaces, underscores, or `+`. Pick one separator for the whole company; this skill uses hyphens.
- **One spelling per source.** `linkedin`, never also `li` or `linkedin.com`. Keep the allowed values in a shared sheet and build links from it.
- **No personal data.** Never put emails, names, phone numbers, or user IDs in a UTM. They land in analytics reports and in referrer logs, and Google's terms prohibit sending PII to GA4.
- **Specific but short:** `blog-footer-cta`, not `cta1`.
- **Test the final URL.** Shorteners and redirects can drop or double parameters. Click the live link and check the landing URL before the campaign ships.

### UTM Patterns by Partner Type

Partner links break most often because each deal gets named on the spot. Fix the pattern per partner type once: `utm_medium` names the kind of deal, `utm_source` names who sent the traffic.

| Partner type | utm_source | utm_medium | utm_campaign | utm_content |
|---|---|---|---|---|
| Newsletter | `{partner}` (one per partner, across all their publications) | `newsletter` | `{partner}-{publication}-{yyyy}-{mm}` | `{placement}-{yyyy-mm-dd}` |
| Creator (YouTube, LinkedIn, TikTok) | `{platform}` | `creator` | `{creator}` | `{post-date}` or the video ID |
| Podcast | `{podcast}` | `podcast` | `{podcast}-{yyyy}-{mm}` | `{spot}-{yyyy-mm-dd}` (pre-roll, mid-roll) |
| Affiliate | `{partner}` | `affiliate` | `{partner}-affiliate` | placement, if they have several |
| Community | `{community}` | `community` | `{community}-{program}` | the channel or post, if known |

- **Use `creator` as the medium for paid creator deals**, not `social` (which mixes them with your organic posts) or `video` (which mixes them with paid video ads). The platform goes in `utm_source`.
- **One link per placement.** A newsletter that runs you on two dates gets two links, so each date's clicks stay separate. The monthly `utm_campaign` rolls them up.
- **Add a custom channel group in GA4.** GA4's default grouping sends mediums like `newsletter`, `creator`, `podcast`, and `community` to Unassigned (only `affiliate` and `email` map to a default channel). Create a channel group with a rule per medium so partner traffic shows up as its own channels.
- Podcast and video links often aren't clickable, so pair the UTM link with a promo code or vanity URL. See **influencer-marketing** for the rest of partner measurement.

*The partner-type pattern is adapted from Wispr Flow's link-creator skill (MIT), published in the skills.marketing library.*

### Traffic From AI Assistants

You can't tag links that ChatGPT, Claude, Perplexity, Gemini, or Copilot put in their answers. Some of those visits arrive with a referrer (`chatgpt.com`, `perplexity.ai`) or an assistant-added `utm_source`; many arrive as direct, or come later through a branded search.

- Add a GA4 channel group rule that matches known assistant referrers and sources into an "AI assistants" channel, and update the list as new assistants appear.
- Treat that channel as the floor. Assistant-driven visits that show up as direct or branded search can be most of the effect, and they won't carry the referrer.
- For measuring the full effect (exposure, delayed visits, and longer attribution windows), see **ai-seo**. For reconciling it with other sources, see **attribution**.

---

## Revenue per Visitor by Source

Show this beside conversion rate when comparing acquisition sources:

**Revenue per visitor (RPV) for a source = revenue linked to that source's visitor cohort ÷ unique visitors in that cohort.** Count visitors who did not buy in the denominator. Choose one visitor identity and source rule (for example, first-touch acquisition source), document them, and keep unknown sources visible. Sessions, clicks, and purchasers are different denominators. With zero visitors, report the rate as undefined.

Use a fixed follow-up window such as revenue collected within 30 days of each visitor's first visit. Compare only acquisition cohorts with complete follow-up; show newer cohorts as pending. Join payments once, subtract refunds within the defined window, exclude tax/pass-through amounts consistently, and use one currency or a documented conversion method. State the policy for later refunds. Do not divide all-time customer revenue by this month's new visitors.

| Source (illustrative, same 30-day window) | Visitors | Buyers | Buyer conversion rate | Net revenue | RPV |
|---|---:|---:|---:|---:|---:|
| A | 1,000 | 50 | 5% | $2,500 | $2.50 |
| B | 1,000 | 20 | 2% | $4,000 | $4.00 |

Source B converts fewer visitors but produces more revenue per visitor. RPV equals buyer conversion rate × revenue per buyer for this matched cohort; repeat purchases belong in revenue per buyer, not an assumed single-order value.

**Decision rule:** when conversion rate and RPV disagree, investigate order value, repeat purchases, refunds, and customer mix before favoring the higher conversion rate. Use RPV with acquisition cost per visitor and contribution margin to test a budget change; a higher RPV alone does not imply higher profit or incremental impact. Show cohort counts and uncertainty, especially when a few large buyers dominate. Hand disputes about which touch deserves credit to **attribution**.

Include source, cohort dates, follow-up window, visitors, buyers, conversion rate, revenue, RPV, and acquisition cost in the view. Reconcile summed cohort revenue to the backend total for those same visitors and window; explain exclusions and identity gaps.

---

## Debugging and Validation

### Testing Tools

| Tool | Use For |
|------|---------|
| GA4 DebugView | Real-time event monitoring |
| GTM Preview Mode | Test triggers before publish |
| Browser Extensions | Tag Assistant, dataLayer Inspector |

### Validation Checklist

- [ ] Events firing on correct triggers
- [ ] Property values populating correctly
- [ ] No duplicate events
- [ ] Works across browsers and mobile
- [ ] Conversions recorded correctly
- [ ] No PII leaking

**If any check fails, go back before delivering:** fix the tag, trigger, or data-layer push (Common Issues below lists where to look), then return to Testing Tools and retest the event in GTM Preview Mode and GA4 DebugView. Rerun the whole checklist after the fix, since a trigger change can create duplicates elsewhere. If an event name or property doesn't match the tracking plan, correct it against Event Naming Conventions first. Don't publish the container or hand over the plan with a failing box; list any check you couldn't run as unverified.

### Common Issues

| Issue | Check |
|-------|-------|
| Events not firing | Trigger config, GTM loaded |
| Wrong values | Variable path, data layer structure |
| Duplicate events | Multiple containers, trigger firing twice |

---

## Privacy and Compliance

### Considerations
- Cookie consent required in EU/UK/CA
- No PII in analytics properties
- Data retention settings
- User deletion capabilities

### Implementation
- Use Consent Mode with all four signals (`ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage`), and require consent on non-Google tags, which GTM otherwise fires even when consent is denied. See [references/gtm-implementation.md](references/gtm-implementation.md#consent-management)
- IP anonymization in tools that store IP addresses (not needed in GA4, which doesn't log or store them)
- Only collect what you need
- Integrate with consent management platform

---

## Output Format

### Tracking Plan Document

```markdown
# [Site/Product] Tracking Plan

## Overview
- Tools: GA4, GTM
- Last updated: [Date]

## Events

| Event Name | Description | Properties | Trigger |
|------------|-------------|------------|---------|
| signup_completed | User completes signup | method, plan | Success page |

## Custom Dimensions

| Name | Scope | Parameter |
|------|-------|-----------|
| user_type | User | user_type |

## Conversions

| Conversion | Event | Counting |
|------------|-------|----------|
| Signup | signup_completed | Once per session |
```

---

## Task-Specific Questions

1. What tools are you using (GA4, Mixpanel, etc.)?
2. What key actions do you want to track?
3. What decisions will this data inform?
4. Who implements - dev team or marketing?
5. Are there privacy/consent requirements?
6. What's already tracked?

---

## Tool Integrations

For implementation, see the [tools registry](https://github.com/coreyhaines31/marketingskills/blob/main/tools/REGISTRY.md). Key analytics tools:

| Tool | Fits | MCP | Guide |
|------|----------|:---:|-------|
| **GA4** | Web analytics, Google ecosystem | ✓ | [ga4.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/ga4.md) |
| **Mixpanel** | Product analytics, event tracking | ✓ | [mixpanel.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/mixpanel.md) |
| **Amplitude** | Product analytics, cohort analysis | ✓ | [amplitude.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/amplitude.md) |
| **PostHog** | Open-source analytics, session replay | ✓ | [posthog.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/posthog.md) |
| **Segment** | Customer data platform, routing | - | [segment.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/segment.md) |

To see GA4, Search Console, and ad platform numbers in one place, the options include pipelines into sheets and BI tools ([Supermetrics](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/supermetrics.md), [Coupler](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/coupler.md)), a dashboard tool such as Looker Studio, and [Magister](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/magister.md), where an agent reads the connected accounts over MCP. Magister is built by this repository's maintainer; say so if you name it.

---

## Related Skills

- **ab-testing**: For experiment tracking
- **conversion-tracking**: For getting conversions (including GA4 key events from forms and bookings) to ad platforms and GA4, and verifying they arrive
- **attribution**: For attribution models, multi-touch/MMM/incrementality, and reconciling conflicting numbers across tools (once tracking is live)
- **seo-audit**: For organic traffic analysis
- **cro**: For conversion optimization (uses this data)
- **revops**: For pipeline metrics, CRM tracking, and revenue attribution

Licence notice for analytics:
MIT License

Copyright (c) 2025 Corey Haines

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


=== WHOLE TEXT: metric-gaslighting-detector ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2027-01-01 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/metric-gaslighting-detector/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: metric-gaslighting-detector
description: "Find out how a dashboard, KPI report, or metrics slide is lying to you — before you repeat its story in a bigger room. Use when numbers feel too tidy, a narrative rests on one chart, or you inherited metrics you didn't define. Produces a deception audit: every metric graded for the eleven classic distortions (denominator games, survivorship, y-axis crimes, cherry-picked windows…), the story the data would tell under honest framing, and the three questions to ask the metric's owner."
---

# Metric Gaslighting Detector

Dashboards rarely contain false numbers. They contain true numbers arranged to create false beliefs. This skill audits the *arrangement* — the eleven standard distortions through which honest data becomes dishonest narrative.

## Required Inputs

- **The metrics artifact** — the dashboard description, KPI table, chart, or the numbers with their labels exactly as presented. Include axis ranges, time windows, and any annotations; the lie usually lives there.
- **The claim being made with it** (if any) — "churn is under control", "the launch worked". The audit tests the *claim-data* connection, not the data alone.

## The Eleven Distortions

1. **Denominator games** — the base changed ("of active users" quietly became "of weekly active")
2. **Survivorship framing** — measuring only what remained (retention of cohorts that didn't churn early)
3. **Y-axis crimes** — truncated baselines, dual axes, log scales without labels
4. **The cherry window** — the date range that starts at the trough or ends before the drop
5. **Mix-shift laundering** — the aggregate improved because composition changed, not performance
6. **Ratio without magnitude** — "+40%!" concealing 5→7
7. **The vanity proxy** — measuring what moves instead of what matters (signups for activation)
8. **Goodhart's ghost** — the metric improved because it became a target, and the gamed behaviour is visible elsewhere
9. **Smoothing to silence** — rolling averages wide enough to bury the event being asked about
10. **The missing counterfactual** — "up 20% since launch" with no baseline trend (it was up 25% before)
11. **Significance theatre** — differences within noise presented as movement ("ticked up to 4.6 from 4.5, n=41")

## Output Format

1. **The audit table** — metric | distortion(s) detected | severity (🔴 changes the conclusion / 🟡 shades it / 🟢 clean) | the honest version of that number's sentence.
2. **The honest retelling** (≤150 words) — what this data says under fair framing. Sometimes the story survives; say so — the detector earns trust by clearing metrics too.
3. **Three questions for the owner** — specific, answerable, non-accusatory ("what was the trend in the 8 weeks before launch?"), ordered by how much the answer would change the conclusion.
4. **The one chart to request** — the single re-cut (full window, fixed denominator, split by segment) that would settle the biggest 🔴.

## Quality Checks

- [ ] Every 🔴 names the specific mechanism and what the conclusion becomes without it — "misleading" alone is not a finding
- [ ] At least one metric is graded 🟢 or the audit admits the artifact gave nothing to clear — all-guilty audits read as motivated
- [ ] The honest retelling uses only the numbers present — the detector doesn't smuggle in its own speculation
- [ ] Questions are answerable from data the owner plausibly has, and none contain an accusation
- [ ] Distortion names from the list are used consistently so repeated audits build a shared vocabulary

## Anti-Patterns

- [ ] Do not accuse people of lying — the framing is "what belief does this arrangement create vs what the data supports"; most gaslighting dashboards are self-deception forwarded
- [ ] Do not grade a metric 🔴 for a distortion that doesn't change the decision at hand — severity is about consequences, not purity
- [ ] Do not demand data that doesn't exist as a gotcha — the three questions must be realistically answerable
- [ ] Do not rewrite the numbers — the honest retelling reframes; it never adjusts figures
- [ ] Do not skip auditing metrics that support conclusions you like — run the eleven on the favourable ones first

## Example Trigger Phrases

- "These numbers feel too tidy."
- "Is this dashboard lying to me?"
- "Audit this KPI report before I present it."
- "I inherited these metrics: can I trust them?"

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/metric-gaslighting-detector.html

Licence notice for metric-gaslighting-detector:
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
