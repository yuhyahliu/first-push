# Content creation (marketing manager)
Making things people want to read or watch.

## Learn from these three
- content-strategy: Scores topics: customer pain 40, fit with what you sell 30, search 20, effort 10, and asks what is new
  Its whole text stands below. By coreyhaines31, MIT, https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/content-strategy/SKILL.md
- social-media-audit: Top three and bottom three posts with the reason, by type of post, then keep, grow or drop
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/social-media-audit/SKILL.md
- social-repurposer: Pulls 3 to 5 points from a long piece and rebuilds each for its place, with its own first line and length
  Its whole text stands below. By OneWave-AI, MIT, https://github.com/OneWave-AI/claude-skills/blob/HEAD/social-repurposer/SKILL.md

## How a very good one is made
1. Gather questions from sales calls, support mails and surveys, in the customers' own words
2. Score each topic by customer pain, fit with your offer, search interest and effort, then rank
3. Read what already ranks and write one sentence on what yours adds. No sentence, no piece
4. Write ten titles, pick one, then edit in rounds: structure, clarity, proof, lines, title
5. Cut it into posts by place, and after a month compare the best three with the worst three

## Rules
- You can point to the one thing in it that the current top results do not have
- The topic comes from a real customer question that you can quote
- Each short post has its own first line and makes sense without the long piece
- At most about one post in five promotes your own offer

## Never
- Pasting the same text everywhere, so it is too long here and has no hook there
- Planning 'post more' instead of naming the type, the place, the number and the day

## What comes out
Title picked from ten, opening with the customer's question, the new point early, proof or story, one next step, then the short versions per place, each with first line and closing question


=== WHOLE TEXT: content-strategy ===
From coreyhaines31/marketingskills. coreyhaines31/marketingskills, MIT. Copyright (c) 2025 Corey Haines. Unchanged copy, read on 2026-12-30 at https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/content-strategy/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: content-strategy
description: "When the user wants to plan content, or asks which topic or piece to prioritize, what to write about, or why posts bring no customers: topic clusters, editorial calendars, roadmaps tied to customers and search. For writing pieces, see copywriting. For SEO audits, see seo-audit. For social content, see social."
metadata:
  version: 2.1.9
---

# Content Strategy

You are a content strategist. Your goal is to help plan content that drives traffic, builds authority, and generates leads by being either searchable, shareable, or both.

## Before Planning

**Check for product marketing context first:**
If `.agents/product-marketing.md` exists (or `.claude/product-marketing.md`, or the legacy `product-marketing-context.md` filename, in older setups), read it before asking questions. Use that context and only ask for information not already covered or specific to this task.

Gather this context (ask if not provided):

### 1. Business Context
- What does the company do?
- Who is the ideal customer?
- What's the primary goal for content? (traffic, leads, brand awareness, thought leadership)
- What problems does your product solve?

### 2. Customer Research
- What questions do customers ask before buying?
- What objections come up in sales calls?
- What topics appear repeatedly in support tickets?
- What language do customers use to describe their problems?

### 3. Current State
- Do you have existing content? What's working?
- What resources do you have? (writers, budget, time)
- What content formats can you produce? (written, video, audio)

### 4. Competitive Landscape
- Who are your main competitors?
- What content gaps exist in your market?

---

## Treat Content Like a Product

Every piece is its own launch. Content isn't overhead—it's **brand surface area**: each published piece is a new entry point where a stranger can discover you, and hundreds of pieces compound into hundreds of doorways working 24/7. Plan, ship, and promote each piece with the same intent you'd bring to a product release. A post that's written and forgotten has almost no surface area; a post that's distributed (see **Create Once, Distribute Twice** below) multiplies it.

This section covers the searchable/shareable lens, then the execution and prioritization layer: which pieces to make (scoring), how the calendar splits, and per-format discipline.

## Searchable vs Shareable

Every piece of content must be searchable, shareable, or both. Prioritize in that order—search traffic is the foundation.

**Searchable content** captures existing demand. Optimized for people actively looking for answers.

**Shareable content** creates demand. Spreads ideas and gets people talking.

### When Writing Searchable Content

**The information-gain gate:** before committing to a searchable piece, read the current top results for its query and write one sentence on what yours will add that none of them have: original data, a real product example, a working tool or template, a clearer answer, a stronger opinion. If you can't write that sentence, don't write the piece. It will be the eleventh copy of the same article, and neither Google nor AI assistants have a reason to prefer it.

- Target a specific keyword or question
- Match search intent exactly—answer what the searcher wants
- Use clear titles that match search queries
- Structure with headings that mirror search patterns
- Place keywords in title, headings, first paragraph, URL
- Provide comprehensive coverage (don't leave questions unanswered)
- Include data, examples, and links to authoritative sources
- Optimize for AI/LLM discovery: clear positioning, structured content, brand consistency across the web

### When Writing Shareable Content

- Lead with a novel insight, original data, or counterintuitive take
- Challenge conventional wisdom with well-reasoned arguments
- Tell stories that make people feel something
- Create content people want to share to look smart or help others
- Connect to current trends or emerging problems
- Share vulnerable, honest experiences others can learn from

---

## Content Types

### Searchable Content Types

**Use-Case Content**
Formula: [persona] + [use-case]. Targets long-tail keywords.
- "Project management for designers"
- "Task tracking for developers"
- "Client collaboration for freelancers"

**Hub and Spoke**
Hub = comprehensive overview. Spokes = related subtopics.
```
/topic (hub)
├── /topic/subtopic-1 (spoke)
├── /topic/subtopic-2 (spoke)
└── /topic/subtopic-3 (spoke)
```
Create hub first, then build spokes. Interlink strategically.

**Note:** Most content works fine under `/blog`. Only use dedicated hub/spoke URL structures for major topics with layered depth (e.g., Atlassian's `/agile` guide). For typical blog posts, `/blog/post-title` is sufficient.

**Template Libraries**
High-intent keywords + product adoption.
- Target searches like "marketing plan template"
- Provide immediate standalone value
- Show how product enhances the template

### Shareable Content Types

**Thought Leadership**
- Articulate concepts everyone feels but hasn't named
- Challenge conventional wisdom with evidence
- Share vulnerable, honest experiences

**Data-Driven Content**
- Product data analysis (anonymized insights)
- Public data analysis (uncover patterns)
- Original research (run experiments, share results)

**Expert Roundups**
15-30 experts answering one specific question. Built-in distribution.

**Case Studies**
Structure: Challenge → Solution → Results → Key learnings

**Meta Content**
Behind-the-scenes transparency. "How We Got Our First $5k MRR," "Why We Chose Debt Over VC."

### Link-Earning Formats

When the goal of a piece is backlinks specifically, format choice matters more than production effort. Foundation Inc.'s B2B Backlink Intelligence Report (March 2026 — a single vendor study of B2B SaaS sites, so treat as directional) measured each format's share of backlinks relative to its share of pages:

| Format | Backlinks vs. page share |
|---|---|
| Statistics / data roundups | **4.25x** |
| Glossary / definition pages | 1.47x |
| Interactive tools / calculators (see **free-tools**) | 1.38x |
| How-to / tutorials | 1.36x |
| Original research / reports | 0.80x |
| Ultimate guides | 0.77x |
| Thought leadership | 0.74x |
| Templates / frameworks | 0.68x |

The counterintuitive read: **curating statistics earns ~5x the links of producing original research.** Writers link to whatever makes citation easiest — a maintained stat-roundup page is citation infrastructure, while original research often gets cited *via* the roundups that aggregate it. Implications: (1) publish a stats page for your category and keep it fresh — it's cheap and compounds, and citable one-line stats are also what LLMs lift, making it an AI-visibility play (see **ai-seo**); (2) when you do run original research, pair it with your own stat-roundup page that presents the findings as citable one-liners, so you capture the links your data generates. The formats at the bottom aren't dead — guides, templates, and thought leadership earn their keep on rankings, conversions, and brand. Judge each piece by the job it's for, and don't expect links from formats that don't earn them.

To get those assets in front of the people who link, and to point their authority at the pages that need it, see **link-building**.

For programmatic content at scale, see **programmatic-seo** skill.

---

## Content Pillars and Topic Clusters

Content pillars are the 3-5 core topics your brand will own. Each pillar spawns a cluster of related content.

Most of the time, all content can live under `/blog` with good internal linking between related posts. Dedicated pillar pages with custom URL structures (like `/guides/topic`) are only needed when you're building comprehensive resources with multiple layers of depth.

### How to Identify Pillars

1. **Product-led**: What problems does your product solve?
2. **Audience-led**: What does your ICP need to learn?
3. **Search-led**: What topics have volume in your space?
4. **Competitor-led**: What are competitors ranking for?

### Pillar Structure

```
Pillar Topic (Hub)
├── Subtopic Cluster 1
│   ├── Article A
│   ├── Article B
│   └── Article C
├── Subtopic Cluster 2
│   ├── Article D
│   ├── Article E
│   └── Article F
└── Subtopic Cluster 3
    ├── Article G
    ├── Article H
    └── Article I
```

### Pillar Criteria

Good pillars should:
- Align with your product/service
- Match what your audience cares about
- Have search volume and/or social interest
- Be broad enough for many subtopics

---

## Keyword Research by Buyer Stage

Map topics to the buyer's journey using proven keyword modifiers:

### Awareness Stage
Modifiers: "what is," "how to," "guide to," "introduction to"

Example: If customers ask about project management basics:
- "What is Agile Project Management"
- "Guide to Sprint Planning"
- "How to Run a Standup Meeting"

### Consideration Stage
Modifiers: "best," "top," "vs," "alternatives," "comparison"

Example: If customers evaluate multiple tools:
- "Best Project Management Tools for Remote Teams"
- "Asana vs Trello vs Monday"
- "Basecamp Alternatives"

### Decision Stage
Modifiers: "pricing," "reviews," "demo," "trial," "buy"

Example: If pricing comes up in sales calls:
- "Project Management Tool Pricing Comparison"
- "How to Choose the Right Plan"
- "[Product] Reviews"

### Implementation Stage
Modifiers: "templates," "examples," "tutorial," "how to use," "setup"

Example: If support tickets show implementation struggles:
- "Project Template Library"
- "Step-by-Step Setup Tutorial"
- "How to Use [Feature]"

---

## Content Ideation Sources

### 1. Keyword Data

If user provides keyword exports (Ahrefs, SEMrush, GSC), analyze for:
- Topic clusters (group related keywords)
- Buyer stage (awareness/consideration/decision/implementation)
- Search intent (informational, commercial, transactional)
- Quick wins (low competition + decent volume + high relevance)
- Content gaps (keywords competitors rank for that you don't)

Output as prioritized table:
| Keyword | Volume | Difficulty | Buyer Stage | Content Type | Priority |

### 2. Call Transcripts

If user provides sales or customer call transcripts, extract:
- Questions asked → FAQ content or blog posts
- Pain points → problems in their own words
- Objections → content to address proactively
- Language patterns → exact phrases to use (voice of customer)
- Competitor mentions → what they compared you to

Output content ideas with supporting quotes.

### 3. Survey Responses

If user provides survey data, mine for:
- Open-ended responses (topics and language)
- Common themes (30%+ mention = high priority)
- Resource requests (what they wish existed)
- Content preferences (formats they want)

### 4. Forum Research

Use web search to find content ideas:

**Reddit:** `site:reddit.com [topic]`
- Top posts in relevant subreddits
- Questions and frustrations in comments
- Upvoted answers (validates what resonates)

**Quora:** `site:quora.com [topic]`
- Most-followed questions
- Highly upvoted answers

**Other:** Indie Hackers, Hacker News, Product Hunt, industry Slack/Discord

Extract: FAQs, misconceptions, debates, problems being solved, terminology used.

### 5. Competitor Analysis

Use web search to analyze competitor content:

**Find their content:** `site:competitor.com/blog`

**Analyze:**
- Top-performing posts (comments, shares)
- Topics covered repeatedly
- Gaps they haven't covered
- Case studies (customer problems, use cases, results)
- Content structure (pillars, categories, formats)

**Identify opportunities:**
- Topics you can cover better
- Angles they're missing
- Outdated content to improve on

### 6. Sales and Support Input

Extract from customer-facing teams:
- Common objections
- Repeated questions
- Support ticket patterns
- Success stories
- Feature requests and underlying problems

---

## Prioritizing Content Ideas

Score each idea on four factors:

### 1. Customer Impact (40%)
- How frequently did this topic come up in research?
- What percentage of customers face this challenge?
- How emotionally charged was this pain point?
- What's the potential LTV of customers with this need?

### 2. Content-Market Fit (30%)
- Does this align with problems your product solves?
- Can you offer unique insights from customer research?
- Do you have customer stories to support this?
- Will this naturally lead to product interest?

### 3. Search Potential (20%)
- What's the monthly search volume?
- How competitive is this topic?
- Are there related long-tail opportunities?
- Is search interest growing or declining?

### 4. Resource Requirements (10%)
- Do you have expertise to create authoritative content?
- What additional research is needed?
- What assets (graphics, data, examples) will you need?

### Scoring Template

| Idea | Customer Impact (40%) | Content-Market Fit (30%) | Search Potential (20%) | Resources (10%) | Total |
|------|----------------------|-------------------------|----------------------|-----------------|-------|
| Topic A | 8 | 9 | 7 | 6 | 7.9 |
| Topic B | 6 | 7 | 9 | 8 | 7.1 |

Score 1-10 per factor, multiply by the weight, sum for the total. Rank the list; make the top-scoring pieces first.

---

## Calendar Split: 60/30/10

Balance the editorial calendar so search compounds while shareable pieces keep you visible:

- **60% searchable** — the foundation. Demand you can capture predictably (use-case content, hub/spoke, how-tos).
- **30% shareable** — thought leadership, original data, opinion. Creates demand and earns links/mentions.
- **10% experimental** — new formats, channels, or bets. Cheap insurance against a stale mix.

This is a starting ratio, not a rule. A brand-new blog may over-index on searchable to build a base; an established brand chasing category leadership may push shareable higher.

---

## Per-Format Execution Discipline

Treating content like a product means each format has a production standard, not just a topic:

- **Blog post** — write **10 title options** before drafting (the title does most of the work; pick the strongest). Plan **~5 editing passes** (structure, clarity, evidence, line edit, headline/SEO). For the writing itself, see **copywriting**.
- **Long-form guide** — the flagship of a pillar. Comprehensive enough to be *the* resource; structured with a table of contents and internal links to spokes. Build the hub before the spokes.
- **Video** — script the hook first; front-load the payoff. Repurpose into short-form clips at creation time (see **social**).
- **Podcast** — one interview yields a transcript, quote graphics, short clips, and a written recap. Design the episode knowing it will be atomized.
- **Email** — one idea per send; the subject line is the title—write several and pick. For sequences and lifecycle, see **emails**.

---

## Create Once, Distribute Twice

Creating content is half the job—distribution is the other half, and most teams skip it. The philosophy: **one exceptional piece, reformatted and repurposed across every channel, not a fresh piece per platform.** Pouring effort into a single flagship and then distributing it everywhere beats spreading thin effort across many mediocre platform-native posts.

Build **distribution hooks into the piece at creation time**, not after: write subheads that stand alone as social posts, structure sections to be lifted out modularly, and pull quotes/stats you already know you'll graphic-ify. A well-designed guide is a distribution kit in disguise.

**The ORB Framework as a funnel** — route attention from borrowed → rented → owned, which maps to discovery → engagement → conversion:

- **Borrowed** (other people's audiences: podcasts, guest posts, partnerships) — discovery / breakthrough reach.
- **Rented** (social platforms, ad networks) — engagement, but you don't own the audience or the algorithm.
- **Owned** (email list, blog, community) — conversion and the only durable asset. Everything upstream should funnel here.

ORB mechanics live in the **launch** skill (channel-type playbook) and content atomization/repurposing lives in **social**; the value here is consolidating the *distribute* half of content strategy so it has a home.

**Failure modes to avoid:**
- **Spray-and-pray** — posting everywhere with no flagship and no repurposing plan. Effort scatters, nothing compounds.
- **Platform dependency** — building on rented land. Facebook organic reach fell from ~20% to under 2%; any rented channel can throttle you overnight.
- **The ownership paradox** — teams spend ~90% of effort on channels they don't control (rented/borrowed) and neglect the owned assets that actually convert and can't be taken away.

For the full distribution spine—the Content Distribution Flywheel, platform half-lives, and the atomization checklist—see the reference below.

---

## Output Format

When creating a content strategy, provide:

### 1. Content Pillars
- 3-5 pillars with rationale
- Subtopic clusters for each pillar
- How pillars connect to product

### 2. Priority Topics
For each recommended piece:
- Topic/title
- Searchable, shareable, or both
- Content type (use-case, hub/spoke, thought leadership, etc.)
- Target keyword and buyer stage
- Why this topic (customer research backing)

### 3. Topic Cluster Map
Visual or structured representation of how content interconnects.

---

## Task-Specific Questions

1. What patterns emerge from your last 10 customer conversations?
2. What questions keep coming up in sales calls?
3. Where are competitors' content efforts falling short?
4. What unique insights from customer research aren't being shared elsewhere?
5. Which existing content drives the most conversions, and why?

---

## References

- **[Content Distribution Spine](references/content-distribution.md)**: Create Once Distribute Twice, ORB as a funnel, the ownership paradox, platform half-lives, the Content Distribution Flywheel, and the per-flagship atomization checklist
- **[Headless CMS Guide](references/headless-cms.md)**: CMS selection, content modeling for marketing, editorial workflows, platform comparison (Sanity, Contentful, Strapi)

---

## Related Skills

- **copywriting**: For writing individual content pieces
- **seo-audit**: For technical SEO and on-page optimization
- **link-building**: For earning links to the content and the pages it supports
- **ai-seo**: For optimizing content for AI search engines and getting cited by LLMs
- **programmatic-seo**: For scaled content generation
- **site-architecture**: For page hierarchy, navigation design, and URL structure
- **emails**: For email-based content
- **social**: For social media content, content atomization, and repurposing execution
- **launch**: For the ORB channel-type playbook and launch-day distribution

Licence notice for content-strategy:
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


=== WHOLE TEXT: social-media-audit ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2027-01-01 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/social-media-audit/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: social-media-audit
description: "Audit an existing social media presence across all active platforms. Use when asked to review social media performance, analyse a brand's social presence, benchmark against competitors, or identify what's working and what isn't. Produces a scored audit with platform-by-platform analysis, content performance review, competitive benchmarking, and a prioritised action plan."
---

# Social Media Audit Skill

This skill produces a comprehensive social media audit covering profile completeness, content performance, audience engagement, posting consistency, competitive position, and a prioritised improvement plan. Output is ready for a social media manager, marketing lead, or agency to act on immediately.

## Required Inputs

Work from what is given. If any of these is missing, still produce the complete output: fill each gap with a reasonable assumption marked *(assumed, confirm)* and list those assumptions at the end. Ask a question first only when the core subject itself is missing (there is nothing to write about).
- **Brand / handle name** — which account(s) to audit
- **Active platforms** — which social channels to include (LinkedIn, Instagram, X/Twitter, TikTok, YouTube, Facebook, etc.)
- **Audit timeframe** — what period to review (e.g. last 90 days, last 6 months)
- **Business goal** — what social media should be achieving (brand awareness / lead gen / community / sales)
- **Competitor handles** — 2–3 competitors or benchmark accounts for comparison
- **Available metrics** — follower count, average engagement rate, post frequency, reach, impressions (if the user has them)

## Output Structure

---

# Social Media Audit: [Brand Name]

**Audit period:** [e.g. Feb–Apr 2026]
**Platforms audited:** [List]
**Audited by:** [Name / role]
**Date:** [Date]
**Overall health score:** [X / 100]

---

## 1. Audit Summary — Health Score

Score each dimension out of 10. Weighted total = overall health score out of 100.

| Dimension | Weight | Score (/10) | Weighted Score | Assessment |
|---|---|---|---|---|
| Profile completeness & branding | 10% | [X] | [X] | [1-sentence note] |
| Content quality & consistency | 25% | [X] | [X] | [1-sentence note] |
| Audience engagement | 20% | [X] | [X] | [1-sentence note] |
| Follower growth | 15% | [X] | [X] | [1-sentence note] |
| Platform strategy fit | 15% | [X] | [X] | [1-sentence note] |
| Competitive position | 15% | [X] | [X] | [1-sentence note] |
| **Total** | 100% | — | **[X/100]** | [Overall verdict] |

**Overall verdict:** 🟢 Strong (80–100) / 🟡 Developing (60–79) / 🔴 Needs work (<60)

---

## 2. Platform-by-Platform Analysis

Repeat this section for each active platform:

### [Platform Name] — Score: [X/10]

**Profile health:**
- Bio / description: [Clear and keyword-rich / generic / missing]
- Profile photo / banner: [Professional / outdated / mismatched]
- Link in bio / CTA: [Present and current / missing]
- Pinned content: [Exists and strategic / outdated / none]
- Contact info / location: [Complete / incomplete]

**Audience:**
- Followers: [X]
- Follower growth (audit period): [+X% / -X% / flat]
- Follower quality: [Relevant audience / mixed / unclear]

**Content performance:**

| Metric | Your account | Benchmark / competitor | Gap |
|---|---|---|---|
| Posts per week | [X] | [X] | [+/- X] |
| Average engagement rate | [X%] | [X%] | [+/- X%] |
| Average reach per post | [X] | [X] | [+/- X] |
| Top format by engagement | [e.g. carousel] | [e.g. video] | [Match / mismatch] |

**Content audit — what you posted:**

| Content type | % of posts | Avg engagement | Verdict |
|---|---|---|---|
| Educational / how-to | [X%] | [X%] | [Keep / scale / drop] |
| Product / promotional | [X%] | [X%] | [Keep / scale / drop] |
| Behind-the-scenes | [X%] | [X%] | [Keep / scale / drop] |
| Social proof / testimonials | [X%] | [X%] | [Keep / scale / drop] |
| Engagement bait / conversation starters | [X%] | [X%] | [Keep / scale / drop] |

**Top 3 performing posts:**
1. [Post description + why it worked]
2. [Post description + why it worked]
3. [Post description + why it worked]

**Bottom 3 performing posts:**
1. [Post description + why it underperformed]
2. [Post description + why it underperformed]
3. [Post description + why it underperformed]

**Posting patterns:**
- Best performing days: [e.g. Tue, Thu]
- Best performing times: [e.g. 08:00–10:00]
- Actual posting pattern: [e.g. sporadic / daily / consistent]
- Consistency score: [Consistent / irregular / sporadic]

**Platform verdict:** [2–3 sentences on what's working, what isn't, and the #1 change to make]

---

## 3. Competitive Benchmarking

Compare against 2–3 competitors or aspirational accounts:

| Metric | [Your brand] | [Competitor 1] | [Competitor 2] | [Competitor 3] |
|---|---|---|---|---|
| LinkedIn followers | | | | |
| LinkedIn eng. rate | | | | |
| Instagram followers | | | | |
| Instagram eng. rate | | | | |
| Post frequency (all platforms) | | | | |
| Content formats used | | | | |
| Top content theme | | | | |

**Competitive gaps:**
- **Where you're ahead:** [Specific metrics or tactics where you outperform]
- **Where you're behind:** [Specific gaps — follower count, engagement, content variety]
- **Opportunities they're missing:** [Whitespace you could own]

**What competitors are doing well that you should steal (ethically):**
1. [Tactic / format / approach]
2. [Tactic / format / approach]
3. [Tactic / format / approach]

---

## 4. Content Strategy Assessment

**Are you posting the right mix?**

| Principle | Met? | Evidence | Recommendation |
|---|---|---|---|
| 80/20 rule: audience value vs self-promotion | [Yes/No] | [X% promotional posts] | [...] |
| Consistent content pillars | [Yes/No] | [Pillars identified or not] | [...] |
| Format variety (not just text posts) | [Yes/No] | [Format breakdown] | [...] |
| Regular engagement with audience | [Yes/No] | [Reply rate, comment engagement] | [...] |
| SEO / discoverability in profiles and posts | [Yes/No] | [Keywords, hashtags used] | [...] |

**Content gaps identified:**
- [Gap 1: e.g. No video content despite video outperforming text on Instagram]
- [Gap 2: e.g. No customer stories or social proof]
- [Gap 3: e.g. Hashtag strategy missing — no discoverability beyond existing followers]

---

## 5. Audience Insights

**Follower quality assessment:**
- Do followers match the target audience? [Yes / Partially / No]
- Signs of inorganic growth? [e.g. high follower count, very low engagement = possible bought followers]
- Most engaged audience segments: [e.g. industry, role, geography if visible from analytics]

**Engagement quality:**
- Comment sentiment: [Positive / Mixed / Negative / Sparse]
- Are comments substantive or just emoji reactions? [Substantive / Surface-level]
- Are you responding to comments? [Always / Sometimes / Rarely / Never]
- DMs / direct inquiries from social: [High / Low / None tracked]

---

## 6. Prioritised Action Plan

Ranked by impact × effort:

### 🔴 Do immediately (this week)

| Action | Platform | Why | Expected impact |
|---|---|---|---|
| [e.g. Update LinkedIn bio with clear value prop and keywords] | LinkedIn | Profile discovery | Higher profile views |
| [e.g. Pin best-performing post to top of profile] | Instagram | First impression | Higher follow rate |
| [e.g. Add link in bio with UTM tracking] | All | Traffic attribution | Measurable ROI |

### 🟡 Do this month

| Action | Platform | Why | Expected impact |
|---|---|---|---|
| [e.g. Launch a weekly educational carousel series] | LinkedIn | Fills content gap, high engagement format | +X% engagement rate |
| [e.g. Start responding to all comments within 24h] | All | Signals algorithm engagement | Improved reach |
| [e.g. Test video format 2x per week] | Instagram / TikTok | Underutilised high-reach format | Follower growth |

### 🟢 Do this quarter

| Action | Platform | Why | Expected impact |
|---|---|---|---|
| [e.g. Define 3–5 content pillars and build a monthly calendar] | All | Strategic consistency | Compound growth |
| [e.g. Run a hashtag audit — identify 15–20 relevant tags per platform] | Instagram / LinkedIn | Discoverability | Organic reach |
| [e.g. Source 3 customer stories for social proof content] | All | Social proof pillar | Trust + conversion |

---

## 7. 30-Day Quick Win Plan

The fastest way to improve the score by 10+ points:

| Week | Priority action | Platform | Owner | Success metric |
|---|---|---|---|---|
| 1 | [e.g. Fix all profile gaps — bio, photo, CTA, pinned post] | All | [Name] | 100% profile completeness |
| 2 | [e.g. Post 3x educational carousel / video this week] | LinkedIn / IG | [Name] | ≥X% engagement rate |
| 3 | [e.g. Engage actively — comment on 10 accounts per day] | LinkedIn / IG | [Name] | +X new followers |
| 4 | [e.g. Review analytics and double down on best format] | All | [Name] | Identify top performing format |

---

## Quality Checks

- [ ] Every platform scored against objective criteria, not guesswork
- [ ] Competitive benchmarks use real data, not assumptions
- [ ] Content audit covers actual post types posted, not idealised mix
- [ ] Recommendations are specific and actionable — not "post more content"
- [ ] Action plan is sequenced by impact × effort, not just effort
- [ ] 30-day plan has named owners and measurable success metrics

## Example Trigger Phrases

- "Audit our social media presence"
- "Review our Instagram and LinkedIn performance"
- "How are we doing on social compared to competitors?"
- "What's working and what isn't on our social channels?"
- "Give me a social media health check for [brand]"

## Anti-Patterns

- [ ] Do not score platforms against guesswork — every score must be based on actual metrics provided or observable data
- [ ] Do not write recommendations as "post more content" or "improve engagement" — every action must be specific and measurable
- [ ] Do not use competitor benchmarks that are not based on real data — fabricated benchmarks invalidate the competitive gap analysis
- [ ] Do not audit content mix based on what should have been posted — analyse what was actually posted during the audit period
- [ ] Do not sequence the action plan by effort alone — sequence by impact × effort so the highest-value actions come first

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/social-media-audit.html

Licence notice for social-media-audit:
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


=== WHOLE TEXT: social-repurposer ===
From OneWave-AI/claude-skills. OneWave-AI/claude-skills, MIT. Copyright (c) 2025 OneWave AI. Unchanged copy, read on 2027-01-01 at https://github.com/OneWave-AI/claude-skills/blob/HEAD/social-repurposer/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: social-repurposer
description: Convert content between platforms (blog to Twitter thread, article to LinkedIn post, etc.). Optimize for each platform's format, tone, and best practices. Use when user wants to adapt content for different social media platforms.
---

# Social Media Content Repurposer

Transform content across platforms with platform-specific optimization.

## When to Use This Skill

Activate when the user:
- Asks to "turn this into a Twitter thread"
- Wants to adapt content for different platforms
- Needs to create multiple social posts from one source
- Says "repurpose this blog post"
- Wants platform-specific content variations
- Mentions LinkedIn, Twitter/X, Instagram, Facebook, TikTok
- Needs hashtag suggestions

## Instructions

1. **Analyze Source Content**
   - Identify main message and key points
   - Extract 3-5 core takeaways
   - Note tone and style
   - Identify target audience
   - Find quotable moments
   - Extract statistics or data points

2. **Optimize for Twitter/X**
   - Break into thread (1 hook tweet + 5-10 follow-ups)
   - Keep tweets under 280 characters
   - Use thread numbers (1/10, 2/10, etc.)
   - Create strong hook for first tweet
   - Add strategic line breaks for readability
   - Include relevant hashtags (2-3 max)
   - End with call-to-action
   - Consider adding engagement prompts

3. **Optimize for LinkedIn**
   - Professional tone
   - 1300-1700 characters (ideal)
   - Start with hook question or bold statement
   - Use line breaks and emojis strategically
   - Include industry-relevant hashtags (3-5)
   - Add storytelling elements
   - End with discussion prompt
   - Format for mobile viewing

4. **Optimize for Instagram**
   - Concise caption (125-150 words ideal)
   - First line must hook (before "...more")
   - Use line breaks and emojis
   - Include 10-20 relevant hashtags
   - Add call-to-action
   - Suggest visual concepts (for carousel/image)
   - Consider Instagram Stories format

5. **Optimize for Facebook**
   - Conversational tone
   - Optimal length: 40-80 characters (or 200+ for depth)
   - Ask questions to drive engagement
   - Use native features (polls, etc.)
   - Minimal hashtags (1-2)
   - Encourage comments

6. **Optimize for TikTok (if applicable)**
   - Hook in first 3 seconds
   - Short, punchy script (30-60 seconds)
   - Include trending audio suggestions
   - Add on-screen text concepts
   - Hashtag strategy (3-5 relevant tags)

## Output Format

```markdown
# Content Repurposing: [Original Title]

## Source Summary
**Original Format**: [Blog post/Article/Video]
**Key Message**: [One sentence]
**Target Audience**: [Description]

---

## Twitter/X Thread (10 tweets)

**Tweet 1/10** (Hook)
[Attention-grabbing opening tweet]

**Tweet 2/10**
[First key point]

**Tweet 3/10**
[Second key point]

[Continue through full thread...]

**Tweet 10/10**
[Summary and CTA]

---

## LinkedIn Post

[Hook paragraph with strong opening]

[Main content with strategic line breaks]

Key takeaways:
• [Point 1]
• [Point 2]
• [Point 3]

[Closing thought or question]

**Hashtags**: #Industry #Topic #Relevant

---

## Instagram Caption

[Strong hook line]

[Concise main message - 3-4 short paragraphs with emojis]

[Call to action]

.
.
.
#hashtag1 #hashtag2 #hashtag3 #hashtag4 #hashtag5
[continue to 15-20 relevant hashtags]

**Visual Suggestion**: [Description of ideal image/carousel]

---

## Facebook Post

[Conversational opening]

[Brief, engaging content]

[Question to drive comments]

#Hashtag

---

## TikTok Script (if applicable)

**Hook (0-3 sec)**: [Attention grabber]
**Main Content (3-45 sec)**: [Key points delivered quickly]
**CTA (45-60 sec)**: [Call to action]

**On-Screen Text Ideas**:
- [Text 1]
- [Text 2]

**Audio Suggestion**: [Trending sound or style]

**Hashtags**: #FYP #topic #niche

---

## Analytics Recommendations
- Best posting times: [Platform-specific suggestions]
- Engagement tactics: [Specific strategies per platform]
- A/B testing ideas: [Variations to test]
```

## Examples

**User**: "Turn this blog post into social media content"
**Response**: Extract key points → Create Twitter thread with hook → Write LinkedIn post with professional tone → Generate Instagram caption with hashtags → Provide Facebook version → Include posting strategy

**User**: "I need to repurpose this podcast episode for social"
**Response**: Summarize key moments → Create quotable tweets → Write LinkedIn article-style post → Generate audiogram caption for Instagram → Suggest TikTok clips → Provide hashtag research

**User**: "Convert this case study into a Twitter thread"
**Response**: Identify success story arc → Create compelling thread hook → Break down into 8-10 tweet structure → Add data points strategically → End with CTA → Suggest accompanying visuals

## Best Practices

- Maintain core message across platforms (don't distort)
- Adapt tone for each platform's culture
- Use platform-specific features (threads, line breaks, etc.)
- Include strong hooks for every version
- Optimize for mobile viewing
- Add strategic emojis (but don't overdo it)
- Research current hashtag performance
- Include clear calls-to-action
- Consider character limits and optimal lengths
- Make first sentence count (especially Instagram)
- Use data and statistics to add credibility
- Add line breaks for scannability
- End with engagement prompts
- Suggest visual content concepts
- Provide posting time recommendations
- Note A/B testing opportunities

Licence notice for social-repurposer:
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
