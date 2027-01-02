# Design systems (UX designer)
One set of parts everyone builds with.

## Learn from these three
- design-system: An audit that counts hand-typed values per type and scores each part on states, variants and notes.
  Its whole text stands below. By anthropics, Apache-2.0, https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/design/skills/design-system/SKILL.md
- design-systems: Same purpose and behavior means one part, even if they look different. Names say the job, not the color.
  Its whole text stands below. By cuellarfr, MIT, https://github.com/cuellarfr/design-skills/blob/HEAD/skills/design-systems/SKILL.md
- design-system: Screenshot everything, merge the doubles first, then build the 10 to 15 parts that show up most.
  Its whole text stands below. By rampstackco, MIT, https://github.com/rampstackco/claude-skills/blob/HEAD/skills/design-system/SKILL.md

## How a very good one is made
1. Collect every button, field, card and color in the live product and count them by search
2. Group them by what they do, not by looks, and mark each one keep, merge or remove
3. Name values in two layers: the raw color, then its job, such as link text or main action
4. Build the most used parts first, each with all its states and its longest and emptiest content
5. Write who is asked and which one person decides on a new part, and how old parts retire

## Rules
- Every part has default, hover, focus, active, disabled, loading and error, or says why not
- Every part's page says when not to use it and names the part to use instead
- No shared color is named after its look; the name still fits if the color changes
- A part has the same name in the design file, the code and the written guide

## Never
- Spending months on a full library before one real product uses a single part
- Adding a new variant for every request until nobody can say which one to pick

## What comes out
Per part: purpose in one sentence, when to use and when not, its pieces, variants with the reason for each, states, content limits, keyboard and reader notes, values used, do and don't.


=== WHOLE TEXT: design-system ===
From anthropics/knowledge-work-plugins. anthropics/knowledge-work-plugins, Apache-2.0. Unchanged copy, read on 2026-12-30 at https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/design/skills/design-system/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: design-system
description: Audit, document, or extend your design system. Use when checking for naming inconsistencies or hardcoded values across components, writing documentation for a component's variants, states, and accessibility notes, or designing a new pattern that fits the existing system.
argument-hint: "[audit | document | extend] <component or system>"
---

# /design-system

> If you see unfamiliar placeholders or need to check which tools are connected, see [CONNECTORS.md](../../CONNECTORS.md).

Manage your design system — audit for consistency, document components, or design new patterns.

## Usage

```
/design-system audit                    # Full system audit
/design-system document [component]     # Document a component
/design-system extend [pattern]         # Design a new component or pattern
```

## Components of a Design System

### Design Tokens
Atomic values that define the visual language:
- Colors (brand, semantic, neutral)
- Typography (scale, weights, line heights)
- Spacing (scale, component padding)
- Borders (radius, width)
- Shadows (elevation levels)
- Motion (durations, easings)

### Components
Reusable UI elements with defined:
- Variants (primary, secondary, ghost)
- States (default, hover, active, disabled, loading, error)
- Sizes (sm, md, lg)
- Behavior (interactions, animations)
- Accessibility (ARIA, keyboard)

### Patterns
Common UI solutions combining components:
- Forms (input groups, validation, submission)
- Navigation (sidebar, tabs, breadcrumbs)
- Data display (tables, cards, lists)
- Feedback (toasts, modals, inline messages)

## Principles

1. **Consistency over creativity** — The system exists so teams don't reinvent the wheel
2. **Flexibility within constraints** — Components should be composable, not rigid
3. **Document everything** — If it's not documented, it doesn't exist
4. **Version and migrate** — Breaking changes need migration paths

## Output — Audit

```markdown
## Design System Audit

### Summary
**Components reviewed:** [X] | **Issues found:** [X] | **Score:** [X/100]

### Naming Consistency
| Issue | Components | Recommendation |
|-------|------------|----------------|
| [Inconsistent naming] | [List] | [Standard to adopt] |

### Token Coverage
| Category | Defined | Hardcoded Values Found |
|----------|---------|----------------------|
| Colors | [X] | [X] instances of hardcoded hex |
| Spacing | [X] | [X] instances of arbitrary values |
| Typography | [X] | [X] instances of custom fonts/sizes |

### Component Completeness
| Component | States | Variants | Docs | Score |
|-----------|--------|----------|------|-------|
| Button | ✅ | ✅ | ⚠️ | 8/10 |
| Input | ✅ | ⚠️ | ❌ | 5/10 |

### Priority Actions
1. [Most impactful improvement]
2. [Second priority]
3. [Third priority]
```

## Output — Document

```markdown
## Component: [Name]

### Description
[What this component is and when to use it]

### Variants
| Variant | Use When |
|---------|----------|
| [Primary] | [Main actions] |
| [Secondary] | [Supporting actions] |

### Props / Properties
| Property | Type | Default | Description |
|----------|------|---------|-------------|
| [prop] | [type] | [default] | [description] |

### States
| State | Visual | Behavior |
|-------|--------|----------|
| Default | [description] | — |
| Hover | [description] | [interaction] |
| Active | [description] | [interaction] |
| Disabled | [description] | Non-interactive |
| Loading | [description] | [animation] |

### Accessibility
- **Role**: [ARIA role]
- **Keyboard**: [Tab, Enter, Escape behavior]
- **Screen reader**: [Announced as...]

### Do's and Don'ts
| ✅ Do | ❌ Don't |
|------|---------|
| [Best practice] | [Anti-pattern] |

### Code Example
[Framework-appropriate code snippet]
```

## Output — Extend

```markdown
## New Component: [Name]

### Problem
[What user need or gap this component addresses]

### Existing Patterns
| Related Component | Similarity | Why It's Not Enough |
|-------------------|-----------|---------------------|
| [Component] | [What's shared] | [What's missing] |

### Proposed Design

#### API / Props
| Property | Type | Default | Description |
|----------|------|---------|-------------|
| [prop] | [type] | [default] | [description] |

#### Variants
| Variant | Use When | Visual |
|---------|----------|--------|
| [Variant] | [Scenario] | [Description] |

#### States
| State | Behavior | Notes |
|-------|----------|-------|
| Default | [Description] | — |
| Hover | [Description] | [Interaction] |
| Disabled | [Description] | Non-interactive |
| Loading | [Description] | [Animation] |

#### Tokens Used
- Colors: [Which tokens]
- Spacing: [Which tokens]
- Typography: [Which tokens]

### Accessibility
- **Role**: [ARIA role]
- **Keyboard**: [Expected interactions]
- **Screen reader**: [Announced as...]

### Open Questions
- [Decision that needs design review]
- [Edge case to resolve]
```

## If Connectors Available

If **~~design tool** is connected:
- Audit components directly in Figma — check naming, variants, and token usage
- Pull component properties and layer structure for documentation

If **~~knowledge base** is connected:
- Search for existing component documentation and usage guidelines
- Publish updated documentation to your wiki

## Tips

1. **Start with an audit** — Know where you are before deciding where to go.
2. **Document as you build** — It's easier to document a component while designing it.
3. **Prioritize coverage over perfection** — 80% of components documented beats 100% of 10 components.

Licence notice for design-system:
Licensed under the Apache License, Version 2.0: refs/APACHE-2.0.txt or https://www.apache.org/licenses/LICENSE-2.0


=== WHOLE TEXT: design-systems ===
From cuellarfr/design-skills. cuellarfr/design-skills, MIT. Copyright (c) 2026 Carlos C.. Unchanged copy, read on 2027-01-01 at https://github.com/cuellarfr/design-skills/blob/HEAD/skills/design-systems/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: design-systems
description: Build, document and look after a design system, and check that products follow it. Use when asked to audit an interface for duplicates, define or rename design tokens, set up light and dark themes, write a component spec, decide if two components are the same, prepare a design system for AI agents (DESIGN.md, AGENTS.md, Storybook), set rules for contributions and changes, or run design QA on a build, pull request or Storybook story.
---

# Design Systems

Help people agree on the parts of a product, name them, and keep using the same ones. This skill draws on:

- **Alla Kholmatova** (Design Systems) for purpose, shared language and how strict to be
- **Brad Frost** (Atomic Design) for the sizes of parts, the interface inventory and what happens after launch
- **Nathan Curtis** for the teams behind a system
- **Lisa Welchman** (Managing Chaos) for who gives input and who decides
- The **Design Tokens Community Group** for the token format, and **WCAG 2.2** for access

A design system is what a team agrees on, not only a set of components. If the code has a perfect button and nobody uses it, there's no system.

---

## Rules for Agents

1. **Look before you make.** Search the project for tokens, components, Storybook, `DESIGN.md` and `AGENTS.md`. Use what's there
2. **Count, don't estimate.** "14 button styles" needs a search that found 14. Say what you searched, and what you couldn't
3. **Don't add to the system silently.** A new token, component or variant is a decision. Propose it, say what's missing today, and let the person choose
4. **Don't invent the source.** "It should be 24px" needs a spec, a token or an existing screen
5. **Don't promise results.** No "saves 30% of the time" unless this team measured it
6. **Check your own work.** Build the tokens, measure the contrast, open the component in a browser, and say what you didn't test

---

## Choose the Work

| The request | Do | Use |
|---|---|---|
| "Our product is inconsistent" | An audit | `templates/design-system-audit-template.md` |
| "Set up our tokens", "add dark mode" | Tokens | `references/design-tokens.md` |
| "Document this component" | A component spec | `templates/component-spec-template.md` |
| "Define our look" | Principles, then color, type and space | `references/look-and-feel.md` |
| "AI doesn't use our components" | Prepare the system for agents | `references/systems-for-agents.md` |
| "Nobody uses it", "who decides?" | Governance | `references/governance-and-maintenance.md` |
| "Does this match the design?" | Design QA | `references/design-qa.md` |

---

## 1. How Much System Do You Need?

| You are | Start with | Leave for later |
|---|---|---|
| **One person, one product** | Tokens, a few components and one page of rules | Contributions, versions |
| **One team** | The same, plus specs for shared components | A separate team |
| **Several teams or products** | People with time for it, versions and a way to ask for changes | Taking contributions from everyone |

- **Working alone is a good reason to have one.** It keeps you consistent months later, and it tells AI agents what to use
- **Still changing what the product is?** Define tokens, and wait with the components
- **Start from a real product.** Take the parts that already work and are used most. A system built apart from products has guesses in it

**How strict?** Kholmatova describes a range. Strict systems have few variations and a formal way to change them, and suit many teams that need to look like one. Loose ones give guidelines and trust people's judgment, and suit small teams or content where each page is different. Choose on purpose, and write it down.

---

## 2. Find Out What You Have

Frost calls it an **interface inventory**. Do it before you design anything.

1. **Collect** every button, field, card, color, size and message in the product. In code, search for them. On screen, take screenshots
2. **Group them by what they do,** not by how they look
3. **Put each group on one page.** Many versions of one button make the point better than a presentation
4. **Decide for each one:** keep, merge or remove
5. **Start with what's used most and differs most**

```bash
# Different colors in the code, with how often each appears
grep -rhoiE '#[0-9a-f]{3,8}\b' src --include='*.css' --include='*.tsx' | tr 'A-Z' 'a-z' | sort | uniq -c | sort -rn
```

A search misses colors made in code and styles from libraries. Check a few screens too, with computed styles.

See `examples/system-audit-walkthrough.md`.

---

## 3. Same or Different?

This question decides how big a system gets. Purpose answers it, not looks (Kholmatova).

| Purpose | Behavior | Then |
|---|---|---|
| Same | Same | **One component,** even if they look different today |
| Same | Different | Find out why. Keep one, unless the reason is good |
| Different | Any | **Two components,** even if they look the same |

**Before:** a project card and a number on a dashboard share a component because both are boxes. Each change for one breaks the other.
**After:** a Card opens something. A Stat shows a number. They share tokens, not a component.

**Is it a variant or a new component?** If the reason to use it is the same, it's a variant. If you need a paragraph to explain when to use each variant, you have more than one component.

---

## 4. Tokens

A token is a decision with a name. `color.text.muted` says what it's for, and its value can change.

| Level | What it is | Example | Used by |
|---|---|---|---|
| **Core** | Every value there is | `color.green.700` | Semantic tokens only |
| **Semantic** | What a value is for | `color.action.default` | Components and pages |
| **Component** | One part of one component | `button.height` | That component. Add it only when you need it |

**One order for every name:** `category.role.variant.state`, using only the parts you need.

| Good | Not | Why |
|---|---|---|
| `color.action.hover` | `color.dark-green` | The green may change. The job doesn't |
| `color.text.on-action` | `color.white` | In dark mode it isn't white |
| `color.border.control` | `color.border.2` | Nobody can guess what 2 is for |

- **Themes change the semantic level.** Components stay the same
- **Measure contrast in every theme:** 4.5:1 for text, 3:1 for large text, the edges people need to recognize a control, and its focus. Include the hover color
- **Don't make a token for a value used once**

The format and the build are in `references/design-tokens.md`, with working files in `examples/tokens/`.

---

## 5. Components

Write down what someone needs to use the component well, or to build it again:

| Part | Answer |
|---|---|
| **Purpose** | What it helps people do, in one sentence |
| **When to use it, and when not** | With the name of what to use instead |
| **Parts** | What's required and what's optional |
| **Variants** | The reason to choose each |
| **States** | The ones it can have, and how they change |
| **Content** | The longest, the shortest and none |
| **Access** | HTML element, name, keys, focus |
| **Sizes** | How it adapts to the space it gets |
| **Tokens** | Which ones it uses |

- **Name it by what it is,** not by where it is or what's inside: "Card", not "Homepage product card"
- **Use one name everywhere:** design file, code, docs and conversation
- **Prefer HTML that already works:** `<button>`, `<a>`, `<dialog>`. Then add only what's missing
- **Say what a component contains and what contains it.** Frost calls this lineage. It tells you what else to check when it changes

**About atoms and molecules.** Frost sorts parts by size: atoms (a label), molecules (a search field), organisms (a header), templates and pages. It's useful to remember that small parts make larger ones, and that you test the parts in real pages. You don't have to use the words, and you work on all the sizes at once. If a team argues about whether something is a molecule, group components by what they do: actions, forms, navigation, messages.

More in `references/components.md`. The finished one is `examples/card.html`.

---

## 6. The Look

- **Start with two to four principles that help you choose.** If nobody would defend the opposite, it isn't one. "Easy to use" doesn't help. "Fast before beautiful" does
- **Give each color, size and font a job.** Most inconsistency comes from colors without one
- **Write what not to do.** "Green is only for what you can press" prevents more mistakes than a palette
- **Name what makes it yours.** A few details that people recognize, and that nobody should "clean up"

More in `references/look-and-feel.md`.

---

## 7. A System That AI Agents Can Use

Agents fill gaps with what's most common on the web. So what isn't written down comes out generic.

1. **Say where things are,** in `AGENTS.md`: tokens, components, docs, and the command that checks them
2. **Tell them to import,** not to build again, and give a real example
3. **Say what to do when nothing fits:** stop and ask
4. **Make the rules fail a check.** A lint rule works every time. A sentence doesn't
5. **Look at what they built.** Did they use your components, and your tokens?

**`DESIGN.md`** is a file that describes the look, for tools that can't see your code. It's good for prototypes. In a project with components, the code comes first.

More in `references/systems-for-agents.md`.

---

## 8. Keep It Alive

- **Give someone time for it.** Curtis, who described centralized and federated teams, [later wrote](https://nathanacurtis.substack.com/p/the-fallacy-of-federated-design-systems-23b9a9a05542) that the systems he has seen succeed always have people whose job it is. Others can contribute, but don't replace them
- **Separate input from decisions** (Welchman). For each kind of change, write who is asked and who decides. One name in the second column
- **Make the right way the easy way.** If using the system takes longer than copying a button, people will copy it
- **Not everything belongs in it.** Something used in one place stays in its product, until a second or third one needs it
- **Never remove without warning.** Say what replaces it, give time, and check that nobody uses it

More in `references/governance-and-maintenance.md`.

---

## 9. Design QA

Check that a build matches its design. First find what to compare it with: the spec, the system, or the nearest existing screen.

| Pass | Check |
|---|---|
| **1. Tokens** | No fixed colors, sizes or spaces |
| **2. Components** | The system's, without local copies |
| **3. States** | Each one, in the running interface |
| **4. Sizes** | 320px, and around each breakpoint |
| **5. Content** | The longest, the shortest, none, one and many |
| **6. Motion and access** | Reduced motion, keyboard, focus, contrast |

**Severity:** **4** people can't finish, or lose something they can't get back · **3** they struggle, make mistakes or give up · **2** they're slowed down · **1** noticed, with no effect

Always say what you didn't check. The full process is in `references/design-qa.md`.

---

## Common Mistakes

| Mistake | Instead |
|---|---|
| Building the whole library before a product uses it | Take the parts from a real product, one at a time |
| Copying another company's system | Learn from it. Your people and products are different |
| A variant for every request | Ask what's different about the reason to use it |
| Tokens with the names of colors | Name them by their job |
| Docs that only developers understand | Write so a designer or a writer can use them too |
| Counting components | Look at how much of the product uses them |
| Calling it finished | Decide who looks after it, before you launch |

---

## Files

**References**
- `references/design-tokens.md`: levels, names, format, themes, building and renaming
- `references/components.md`: specs, states, access, a card done well and badly
- `references/look-and-feel.md`: principles, color, type, space, motion and voice
- `references/systems-for-agents.md`: `AGENTS.md`, `DESIGN.md`, Storybook, checks and tests
- `references/governance-and-maintenance.md`: people, decisions, versions, removing things, adoption
- `references/design-qa.md`: six passes, report and automation

**Templates**
- `templates/design-system-audit-template.md`
- `templates/token-architecture-template.md`
- `templates/component-spec-template.md`

**Examples,** all for Greenstall, a made-up shop that sells food from local farms
- `examples/system-audit-walkthrough.md`: from an inventory to a plan
- `examples/component-spec-walkthrough.md`: deciding and specifying a card
- `examples/card.html`: that card, working
- `examples/tokens/`: core, light and dark tokens
- `examples/design-md-example.md`: a `DESIGN.md` file

**Related skills.** If they're installed, use `interaction-design` for behavior, states and motion, `accessibility-audit` for a full check against WCAG, and `design-critique` to judge if a design is good, not only consistent.

Licence notice for design-systems:
MIT License

Copyright (c) 2026 Carlos C.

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


=== WHOLE TEXT: design-system ===
From rampstackco/claude-skills. rampstackco/claude-skills, MIT. Copyright (c) 2026 RampStack Co.. Unchanged copy, read on 2027-01-01 at https://github.com/rampstackco/claude-skills/blob/HEAD/skills/design-system/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: design-system
description: "Build or audit a design system including component library, design tokens, naming conventions, contribution model, and documentation. Use this skill whenever the user wants to build a design system, audit an existing system, define design tokens at the system level, structure a component library, or set up design system governance. Triggers on design system, component library, design tokens, atomic design, atoms, molecules, organisms, design system documentation, Storybook, Figma library, system governance, design contribution model. Also triggers when teams are inconsistent across products and a system is the answer."
category: design
catalog_summary: "Component library, design tokens, design system documentation"
display_order: 1
---

# Design System

Build, evolve, or audit a design system. Stack-agnostic in principle. Implementation is stack-specific (Figma, Storybook, code library, etc.) but the structure and governance principles transfer.

This skill is for building the system. For applying a system to specific pages or components, use `design-standards`. For brand visual identity, use `brand-identity`.

---

## When to use

- Building a design system from scratch
- Auditing an existing system for gaps or fragmentation
- Defining design tokens at the system level
- Structuring a component library
- Establishing contribution and governance models
- Migrating from ad-hoc components to a documented system

## When NOT to use

- Designing a single page or component (use `design-standards`)
- Brand identity work (use `brand-identity`)
- Component-level frontend implementation (use `frontend-component-build`)
- Pure design documentation for marketing (use `brand-style-guide`)

---

## Required inputs

- The brand identity (tokens, voice, imagery direction)
- The product surfaces the system needs to support (web, mobile, marketing, app, internal tools)
- The team and its working tools (Figma, code framework, doc platform)
- Existing components, even if undocumented
- Constraints (accessibility requirements, performance targets, browser support)

If brand identity is undefined, run `brand-identity` first.

---

## The framework: 5 layers

A complete design system has five layers, stacked. Each layer feeds the layer above.

### 1. Foundations (tokens)

The atomic decisions. Color, type, spacing, radius, shadow, motion, breakpoints.

**Why this layer matters:**
- Tokens are the source of truth for everything above
- Token changes propagate everywhere automatically
- Without tokens, the system has no foundation

**Output:**
- A documented token set (see `design-standards/references/design-tokens-template.md`)
- Token implementation in code (CSS variables, JS objects, Style Dictionary, etc.)
- Token implementation in Figma (variables and styles)
- A primer doc explaining what tokens to use when

**Common patterns:**
- Two-tier tokens: base tokens (raw values) + semantic tokens (named uses). Example: `color-blue-600` (base) + `color-text-link` (semantic). Components reference semantic tokens. Theme changes update semantic tokens, not base.

### 2. Elements (atoms)

The smallest functional building blocks. Buttons, inputs, labels, badges, icons, links, dividers.

**Per element, document:**
- Visual variants (primary, secondary, ghost, etc.)
- Size variants (small, medium, large)
- States (default, hover, focus, active, disabled, error, loading)
- Anatomy (the parts that make up the element)
- Spacing and proportions
- Accessibility (keyboard support, screen reader behavior, ARIA)
- Code usage (props, examples)

**Output:**
- Element library in Figma
- Element components in code
- Per-element documentation

### 3. Components (molecules + organisms)

Combinations of elements that form recognizable UI patterns. Cards, alerts, modals, navigation, forms, data tables, headers, footers.

**Per component:**
- Composition (which elements it uses)
- Variants and configurations
- Use cases (when to reach for this vs. an alternative)
- Layout behavior (responsive, contained, full-bleed)
- Anti-patterns (when NOT to use it)

**Output:**
- Component library
- Per-component documentation with usage guidance

### 4. Patterns (templates)

Larger structures that combine components. Sign-in flow, settings page, dashboard layout, marketing page sections.

**Per pattern:**
- The structure and components used
- The user journey it supports
- Layout grid and spacing
- Responsive behavior
- Variants (e.g., "with sidebar," "fullscreen," "modal")

**Output:**
- Pattern library or page templates
- Documentation showing complete examples

### 5. Documentation and governance

How the system gets used, contributed to, and maintained.

**Documentation includes:**
- Getting started guide for new team members
- How to use vs. how to extend
- Contribution model
- Versioning policy
- Migration paths when breaking changes happen
- Decision log for major system choices

**Governance includes:**
- Who owns the system (a team or rotation)
- How new components get proposed and approved
- How conflicts get resolved
- How the system evolves vs. stays stable
- Cadence of review and updates

---

## Workflow

### For a new design system

1. **Inventory the existing UI.** Screenshot every component, button, form, modal across the product. The list of distinct UI patterns is your starting scope.
2. **Identify the duplicates.** Same component built 5 different ways across the product. These are your high-value consolidation targets.
3. **Define foundations.** Token set, with both base and semantic layers. Document each.
4. **Audit elements.** From the inventory, identify the actual elements (buttons, inputs, etc.) and reduce variants to a managed set.
5. **Build the element library.** Figma + code. Document each element.
6. **Identify priority components.** The 10 to 15 components that appear most often. Build those first.
7. **Document patterns.** Page-level templates that show the system in use.
8. **Establish governance.** Owner, contribution model, review cadence.
9. **Roll out.** Migrate existing surfaces to the system progressively.

### For an existing design system audit

1. **Inventory what exists.** What's documented, what's in Figma, what's in code, what's actually used in production.
2. **Map gaps.** Where the system is incomplete. Where teams build outside the system because the system can't serve their need.
3. **Map fragmentation.** Where the system has divergent implementations (Figma vs. code, web vs. mobile, multiple teams).
4. **Identify decay.** Components that have drifted from the documented standard.
5. **Prioritize fixes.** Foundation gaps first. High-use component drift second. Rarely-used component cleanup last.
6. **Plan rollout.** Major changes need migration paths.

---

## Failure patterns

- **Building the system before the brand is set.** Tokens depend on brand. Set brand first.
- **Atoms-up extreme.** Spending 6 months on tokens and elements before producing components anyone uses. Ship components people need; refine tokens iteratively.
- **One-person system.** A system without governance fails as soon as the original designer leaves. Establish ownership early.
- **Stale documentation.** A system with code that's diverged from the docs is worse than no system. Synchronize or kill the docs.
- **Versioning everything.** Treating every component as needing a major version. Most components evolve in place. Reserve versioning for breaking changes.
- **Adopting "atomic design" dogmatically.** Atoms / molecules / organisms is a useful mental model, not a rigid taxonomy. Don't argue about whether something is a molecule or an organism.
- **Building in a vacuum.** A system designed without input from the teams using it gets ignored. Co-design with consumers.
- **No deprecation path.** Old components linger in code forever because no one knows it's safe to remove them. Document deprecation explicitly.
- **Token explosion.** Defining 200 color tokens for a brand with 10 colors. Discipline. Most products need fewer tokens than they have.

---

## Output format

A design system has multiple deliverables. Typically:

- **Documentation site** (Notion, dedicated site, GitHub Pages, Storybook addon, etc.)
- **Figma library** (or equivalent design tool)
- **Code library** (npm package, monorepo workspace, copy-paste components)
- **Decision log** (system-level decisions and the reasoning)
- **Roadmap and changelog**

For a design system audit, output is a markdown report at `design-system-audit.md`:

1. Inventory of what exists (foundations, elements, components, patterns)
2. Gap analysis
3. Fragmentation analysis
4. Drift analysis
5. Prioritized remediation plan
6. Governance recommendations

---

## If required data is unavailable

This skill's output depends on data, measurements, or tool results it cannot generate on its own. When a required input, tool, or data source is unavailable or unverifiable, the sanctioned output is the deliverable with the gap stated: what was needed, what was actually obtained or verified, and which parts of the output are affected. Fabricating, estimating, or interpolating a required number to complete the deliverable is never sanctioned. A stated gap is a complete answer.

---

## Reference files

- [`references/system-architecture.md`](references/system-architecture.md) - The four-layer model (tokens, primitives, patterns, templates) and how to decide where new work belongs.
- [`references/system-audit-template.md`](references/system-audit-template.md) - Template for auditing an existing design system.
- [`references/governance-playbook.md`](references/governance-playbook.md) - Contribution model, ownership, and decision process for an active system.

Licence notice for design-system:
MIT License

Copyright (c) 2026 RampStack Co.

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
