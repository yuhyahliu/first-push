# Spotting risks (project manager)
Seeing trouble before it arrives.

## Learn from these three
- risk-register: Scores chance times damage, 1 to 5 each: 12 or more gets a named owner, a backup plan and a weekly look.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/risk-register/SKILL.md
- risk-assessment: Six places to look: operations, money, rules, strategy, reputation, security. Marks accepted risks too.
  Its whole text stands below. By anthropics, Apache-2.0, https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/operations/skills/risk-assessment/SKILL.md
- failure-pattern-library: Holds the plan against 18 known ways projects fail, each with the first sign somebody could notice.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/failure-pattern-library/SKILL.md

## How a very good one is made
1. Read the plan for old traps: a date with no cut line, a 'then they will', one person who knows
2. Write each risk as cause and effect, naming the supplier, team or approval it hangs on
3. Score chance and damage 1 to 5, multiply, and sort from 25 down to 1
4. For 12 and above write both: what we do now to lower it, and what we do if it happens anyway
5. At each review list what moved: score up or down and why, closed, new, or turned into a problem

## Rules
- Every risk has one person's name as owner, never 'the team' or 'to be decided'
- Every risk scored 12 or more has a backup plan next to the action that lowers it
- Each risk points to the line of the plan, or the person, it came from
- Things that already happened sit in a separate problem list, not among the risks

## Never
- Writing 'monitor and review' as the action, which lowers neither chance nor damage
- Deleting closed risks, so nobody can later see what was known and when

## What comes out
Top five risks with the decisions leaders must make, then the full table (risk, chance, damage, score, owner, action, backup plan, review date), then what changed since last time.


=== WHOLE TEXT: risk-register ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2026-12-30 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/risk-register/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: risk-register
description: "Build and maintain a project or product risk register. Use when asked to create a risk register, identify project risks, build a risk matrix, or document risks and mitigations for a programme. Produces a complete risk register with likelihood/impact scoring, RAG status, ownership, and prioritised mitigations. In everyday words: what could go wrong, how likely and how bad, who owns each risk, migration or launch risks."
---

# Risk Register Skill

This skill produces a complete risk register for a project, programme, or product. Output follows standard risk management practice with likelihood × impact scoring, RAG status, a risk heat map, and specific mitigation and contingency plans. Ready to share with a project board, steering committee, or programme office.

## Required Inputs

Work from what is given. If any of these is missing, still produce the complete output: fill each gap with a reasonable assumption marked *(assumed, confirm)* and list those assumptions at the end. Ask a question first only when the core subject itself is missing (there is nothing to write about).
- **Project or product name**
- **Project stage** (discovery / delivery / launch / live / programme-level)
- **Key objectives** — what is the project trying to achieve?
- **Known risks** — anything already on the team's radar (even informal concerns count)
- **Key dependencies** — external vendors, teams, systems, or regulatory approvals
- **Deadline or milestone sensitivity** — are there hard dates that cannot move?
- **Audience** — who will read this? (internal team / executive steering / external board / regulator)

## Output Structure

---

# Risk Register: [Project / Product Name]

**Project stage:** [Discovery / Delivery / Launch / Live / Programme]
**Version:** [1.0]
**Owner:** [PM / Programme Manager / Risk Lead]
**Last reviewed:** [Date]
**Next review:** [Date — recommend weekly during delivery, monthly during discovery]
**Status:** [Active / Archived]

---

## 1. Risk Scoring Framework

**Likelihood (L)**

| Score | Label | Definition |
|---|---|---|
| 5 | Almost certain | >80% probability of occurring |
| 4 | Likely | 60–80% probability |
| 3 | Possible | 40–60% probability |
| 2 | Unlikely | 20–40% probability |
| 1 | Rare | <20% probability |

**Impact (I)**

| Score | Label | Definition |
|---|---|---|
| 5 | Critical | Programme failure, regulatory breach, major financial loss, safety event |
| 4 | High | Significant schedule delay (>4 weeks), scope reduction, reputational damage |
| 3 | Medium | Moderate delay (1–4 weeks), cost overrun, reduced quality |
| 2 | Low | Minor delay (<1 week), manageable cost increase |
| 1 | Negligible | Minimal impact, easily absorbed |

**Risk Score = L × I**

| Score | RAG | Action |
|---|---|---|
| 20–25 | 🔴 Critical | Immediate escalation; active management required |
| 12–19 | 🔴 High | Owner-assigned mitigation; weekly review |
| 8–11 | 🟡 Medium | Mitigation planned; fortnightly review |
| 4–7 | 🟡 Low | Monitor; monthly review |
| 1–3 | 🟢 Negligible | Accept; review if context changes |

---

## 2. Risk Register

| ID | Risk | Category | L | I | Score | RAG | Owner | Status | Mitigation | Contingency | Review date |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R01 | [Risk description — be specific: "Third-party API may not support required volume, causing X to fail"] | [Schedule / Technical / Resource / Commercial / Compliance / External] | [1–5] | [1–5] | [L×I] | 🔴/🟡/🟢 | [Name] | [Open / Mitigating / Closed] | [What are we doing to reduce likelihood or impact?] | [What do we do if it happens?] | [Date] |
| R02 | [...] | [...] | [...] | [...] | [...] | [...] | [...] | [...] | [...] | [...] | [...] |

---

## 3. Risk Categories — Common Risks by Type

Use these to prompt risk identification. Add, remove, or customise for your project.

### Schedule & Delivery
- Key milestone depends on a dependency that has not confirmed availability
- Team capacity reduced by planned or unplanned absence during critical period
- Technical complexity is underestimated — story points consistently overrun
- External approval (regulator, legal, procurement) takes longer than planned

### Technical
- Integration with a third-party system not yet prototyped or agreed
- Existing technical debt makes the change harder or riskier than estimated
- Security or compliance review required before launch has not been scoped
- Performance under production load untested
- Key technical knowledge held by one person (single point of failure)

### Resource & People
- Key SME or engineer leaving or unavailable during critical phase
- Budget not confirmed for Phase 2 of the project
- Stakeholder sponsor changes role or leaves the organisation
- Team not yet at full capacity (hiring lag, access issues, onboarding time)

### Commercial & Financial
- Vendor or partner contract not yet signed
- Cost estimate based on assumptions that have not been validated
- Revenue or savings case depends on assumptions outside the team's control
- Currency exposure or exchange rate risk for international projects

### Compliance & Regulatory
- Data privacy impact assessment (DPIA) not yet complete
- Regulatory approval required and timeline is uncertain
- GDPR, HIPAA, SOC 2, or sector-specific compliance requirement not yet mapped
- Legal review of terms of service or contracts pending

### Stakeholder & Adoption
- Key user group has low awareness or motivation to adopt the change
- Internal resistance from a team that will be affected by the change
- Executive sponsor not consistently engaged — decisions are slow
- Communications plan not yet agreed with change management team

### External
- Market or competitive change could undermine the business case
- Macroeconomic conditions affect budget or priority
- Supplier or infrastructure provider risk (e.g. cloud provider, hardware)
- Geopolitical or regulatory environment change

---

## 4. Risk Heat Map

Plot risks by likelihood (Y axis) and impact (X axis):

```
         │  Low     Medium    High    Critical
         │  (1)      (2-3)    (4)      (5)
─────────┼────────────────────────────────────
Almost   │  🟡        🟡       🔴       🔴
certain  │
(5)      │
─────────┼────────────────────────────────────
Likely   │  🟡        🟡       🔴       🔴
(4)      │
─────────┼────────────────────────────────────
Possible │  🟢        🟡       🟡       🔴
(3)      │
─────────┼────────────────────────────────────
Unlikely │  🟢        🟢       🟡       🟡
(2)      │
─────────┼────────────────────────────────────
Rare     │  🟢        🟢       🟢       🟡
(1)      │
```

[Plot each risk ID on this grid — e.g. R01 lands at L4/I5 = 🔴 Critical]

---

## 5. Top Risks — Executive Summary

For steering committee or board-level reporting:

| Rank | Risk | Score | RAG | Owner | Mitigation status |
|---|---|---|---|---|---|
| 1 | [Most critical risk — plain English description] | [X] | 🔴 | [Owner] | [Active / Planned / Not started] |
| 2 | [...] | [...] | 🔴 | [...] | [...] |
| 3 | [...] | [...] | 🟡 | [...] | [...] |
| 4 | [...] | [...] | 🟡 | [...] | [...] |
| 5 | [...] | [...] | 🟡 | [...] | [...] |

**Decisions required from steering:**
- [Any risk that requires budget, scope, or timeline decision to mitigate]

---

## 6. Risk Changes Since Last Review

| Risk ID | Change | Detail |
|---|---|---|
| [R03] | Score increased | [L moved from 2 → 4 — vendor confirmed delay in API availability] |
| [R07] | Risk closed | [Legal sign-off received on 12 May] |
| [NEW] | New risk identified | [R09 — budget freeze announcement affects Phase 2 funding] |

---

## 7. Risk Closure Criteria

A risk is closed when:
- The risk event can no longer occur (e.g. milestone passed, contract signed), OR
- The residual risk score drops to Negligible (1–3) AND the team formally accepts it, OR
- The risk has materialised and transitioned to an **issue** (tracked separately)

**Issues log:** [Link to issues log — risks that have materialised and are now active problems being managed]

---

## Quality Checks

- [ ] Every risk has a specific owner — not "the team" or "TBD"
- [ ] Mitigations describe what is actively being done — not "monitor and review"
- [ ] Contingency plans exist for all Critical and High risks
- [ ] Risk descriptions are specific — "vendor may be late" is not specific enough; name the vendor and the dependency
- [ ] Register has been reviewed in the last [X] days
- [ ] Closed risks are archived, not deleted — they provide audit trail
- [ ] Risks are distinguished from issues — a risk is something that might happen; an issue is something that has happened

## Example Trigger Phrases

- "Build a risk register for our product launch"
- "Create a risk matrix for [project name]"
- "What risks should I document for a data migration project?"
- "Generate a risk register for our steering committee"
- "Help me identify and score risks for our Q3 delivery plan"

## Anti-Patterns

- [ ] Do not assign risks to "the team" or "TBD" — every risk must have a named individual owner
- [ ] Do not write mitigations as "monitor and review" — mitigations must describe what is actively being done to reduce likelihood or impact
- [ ] Do not delete closed risks — they provide an audit trail; archive them instead
- [ ] Do not confuse risks with issues — a risk is something that might happen; an issue is something that has already happened
- [ ] Do not leave Critical or High risks without a contingency plan — what happens if the mitigation fails must be documented

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/risk-register.html

Licence notice for risk-register:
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


=== WHOLE TEXT: risk-assessment ===
From anthropics/knowledge-work-plugins. anthropics/knowledge-work-plugins, Apache-2.0. Unchanged copy, read on 2026-12-30 at https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/operations/skills/risk-assessment/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: risk-assessment
description: Identify, assess, and mitigate operational risks. Trigger with "what are the risks", "risk assessment", "risk register", "what could go wrong", or when the user is evaluating risks associated with a project, vendor, process, or decision.
---

# Risk Assessment

Systematically identify, assess, and plan mitigations for operational risks.

## Risk Assessment Matrix

| | Low Impact | Medium Impact | High Impact |
|---|-----------|---------------|-------------|
| **High Likelihood** | Medium | High | Critical |
| **Medium Likelihood** | Low | Medium | High |
| **Low Likelihood** | Low | Low | Medium |

## Risk Categories

- **Operational**: Process failures, staffing gaps, system outages
- **Financial**: Budget overruns, vendor cost increases, revenue impact
- **Compliance**: Regulatory violations, audit findings, policy breaches
- **Strategic**: Market changes, competitive threats, technology shifts
- **Reputational**: Customer impact, public perception, partner relationships
- **Security**: Data breaches, access control failures, third-party vulnerabilities

## Risk Register Format

For each risk, document:
- **Description**: What could happen
- **Likelihood**: High / Medium / Low
- **Impact**: High / Medium / Low
- **Risk Level**: Critical / High / Medium / Low
- **Mitigation**: What we're doing to reduce likelihood or impact
- **Owner**: Who is responsible for managing this risk
- **Status**: Open / Mitigated / Accepted / Closed

## Output

Produce a prioritized risk register with specific, actionable mitigations. Focus on risks that are controllable and material.

Licence notice for risk-assessment:
Licensed under the Apache License, Version 2.0: refs/APACHE-2.0.txt or https://www.apache.org/licenses/LICENSE-2.0


=== WHOLE TEXT: failure-pattern-library ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2027-01-01 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/failure-pattern-library/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: failure-pattern-library
description: "Check a plan, launch or system against a catalogue of named ways that projects and systems commonly fail, and report which patterns it is exposed to with the early warning sign for each. Use when asked what usually goes wrong with this, check this plan against known failure modes, which failure patterns apply here, learn from other teams' postmortems, or build our own failure pattern list. Produces a matched-pattern table with evidence from the plan, the earliest observable warning sign for each, a mitigation, and new patterns to add from the user's own incidents."
---

# Failure Pattern Library Skill

Most failures are reruns. The details change, but the shape repeats: a migration with no way back, a launch that depended on a team nobody told, a metric that went up while the product got worse. Teams relearn these because the lessons sit in separate postmortems that nobody reads together. This skill keeps the shapes as a named catalogue and matches a plan against it. It complements `pre-mortem-panel`, which imagines failure from scratch, and `incident-postmortem`, which records one failure after the fact.

## What This Skill Produces

- **A matched-pattern table**: which catalogue patterns the plan is exposed to, with the line of the plan that shows it
- **The earliest warning sign** for each match, as something a person could observe
- **A mitigation** sized to the risk
- **Patterns that do not apply**, briefly, so the coverage is visible
- **New patterns** distilled from incidents the user describes, written in the catalogue's format

## Required Inputs

Ask for these if not provided:
- **The plan**: a launch plan, a migration plan, a roadmap, an architecture, or a process
- **The context**: team size, how reversible the change is, who depends on it
- **Past incidents**, if the user wants their own patterns added: what happened, in their words

The catalogue below describes general shapes. It contains no statistics. Do not attach a frequency, a percentage or a named company's incident to a pattern unless the user supplies the source.

## Framework: The Catalogue

Match each pattern by evidence in the plan, not by topic.

**Planning and scope**
1. **The date without a scope.** A deadline is fixed and the contents are not. Sign: the plan lists a date and a wish list with no cut line.
2. **The hidden dependency.** Success needs another team that is not in the plan. Sign: a step that begins with "then they will".
3. **The second system.** A rewrite that must match every behaviour of the old system before it is useful. Sign: no intermediate release.
4. **Success with no test.** Nobody can say what result would count as failure. Sign: goals without a number or an observable.

**Delivery and change**
5. **The one-way migration.** A data or schema change with no rollback. Sign: the rollback section says "restore from backup" and no restore has been rehearsed.
6. **The big bang.** Everything changes for everyone at once. Sign: no staged rollout, no flag.
7. **The untested path.** The recovery procedure has never been run. Sign: a runbook with no last-exercised date.
8. **The silent partial.** A job can half succeed and report success. Sign: no reconciliation step.

**Systems**
9. **The retry storm.** Clients retry a struggling service and finish it off. Sign: retries with no backoff or cap.
10. **The shared fate.** Primary and fallback rely on the same thing. Sign: the fallback uses the same database, region or credential.
11. **The unbounded queue.** Work is accepted faster than it is done, with no limit. Sign: no back-pressure and no alert on age of oldest item.
12. **The stale cache as truth.** A cached answer outlives the fact. Sign: no invalidation on write and no expiry.

**Product and metrics**
13. **The proxy that drifted.** A metric is pushed up while the thing it stood for gets worse. Sign: one number, no counter-metric.
14. **The launch without a listener.** Nobody is assigned to watch the first days. Sign: no named owner for post-launch signals.
15. **The demo path.** It works on the path shown and nowhere else. Sign: empty, error and slow states are undefined.

**People and process**
16. **The single holder.** One person knows how it works. Sign: a step with a name instead of a role.
17. **The unowned handoff.** Work crosses a boundary and each side thinks the other has it. Sign: a step with no owner or two owners.
18. **The normalised warning.** An alert has been firing so long that it is ignored. Sign: known noisy alerts on the system being changed.

To add a pattern from the user's incident, write: a short name, the shape in one sentence, the earliest sign, and the mitigation that would have worked.

## Output Format

# Failure Pattern Check: [plan]

**Most exposed to:** [the one or two patterns that matter most]

## Matches
| Pattern | Evidence in the plan | Earliest warning sign | Mitigation | Owner |
|---------|----------------------|-----------------------|------------|-------|

## Checked and Not Found
[Pattern names, one line]

## Could Not Assess
[Patterns that need information the plan does not contain]

## New Patterns From Your Incidents
[Name · shape · earliest sign · mitigation]

## Quality Checks

- [ ] Every match quotes or points to the part of the plan that shows it
- [ ] Each warning sign is observable by a named role
- [ ] Patterns that could not be assessed are listed separately from those not found
- [ ] No frequency or company example was added without a source from the user
- [ ] Mitigations are proportionate; a small plan does not get an enterprise process

## Anti-Patterns

- [ ] Do not match by keyword: a plan that mentions a queue is not automatically an unbounded queue
- [ ] Do not report every pattern as a risk to look thorough
- [ ] Do not invent incident histories or statistics to make a pattern persuasive
- [ ] Do not stop at naming the pattern; give the sign and the mitigation
- [ ] Do not treat the catalogue as complete; add the user's own

## Example Trigger Phrases

- "What usually goes wrong with a plan like this?"
- "Check this migration plan against known failure modes."
- "Turn our last three incidents into reusable patterns."
- "Which failure patterns are we exposed to in this launch?"

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/failure-pattern-library.html

Licence notice for failure-pattern-library:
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
