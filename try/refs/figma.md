# Figma (UX designer)
Working fast and clean in Figma.

## Learn from these three
- figma-prototype-plan: A list per click: trigger, layer name, target frame, motion, time. Plus a table of what is built or faked.
  Its whole text stands below. By mohitagw15856, MIT, https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/figma-prototype-plan/SKILL.md
- refactoring-ui: Gray first, color last. Spacing only from 4, 8, 16, 24, 32, 48, 64 and a fixed ladder of text sizes.
  Its whole text stands below. By wondelai, MIT, https://github.com/wondelai/skills/blob/HEAD/refactoring-ui/SKILL.md
- design-critique: Comments built as problem, principle, effect on this user, smallest fix. Ranked 0 to 4 by harm.
  Its whole text stands below. By cuellarfr, MIT, https://github.com/cuellarfr/design-skills/blob/HEAD/skills/design-critique/SKILL.md

## How a very good one is made
1. Write down the one flow the file must show, and which screens may stay still pictures
2. Lay out in gray with too much white space, then take space away; add color at the very end
3. Swap odd values for the nearest step on the scale: one old value, one new, noted in a list
4. Draw the empty, loading, error and very long text versions beside each main screen
5. Name layers and frames, then list every click with its target frame, so nobody has to guess

## Rules
- Every gap and text size in the file is on the fixed scale; no 13 px strays
- Space between groups is always larger than the space inside a group
- Every clickable layer leads to a named frame, and each screen has one filled main button
- Body text has contrast of at least 4.5 to 1 on every background it sits on

## Never
- Making a label big, bold and dark all at once, until nothing on the screen stands out
- Cleaning up in bulk without saving pictures of the screens as they were before

## What comes out
A file with a start frame, main flow left to right, states under each screen, a small page for colors, type and spacing, and a click list with trigger, layer, target and timing.


=== WHOLE TEXT: figma-prototype-plan ===
From mohitagw15856/pm-claude-skills. mohitagw15856/pm-claude-skills, MIT. Copyright (c) 2026 Mohit Aggarwal. Unchanged copy, read on 2027-01-01 at https://github.com/mohitagw15856/pm-claude-skills/blob/HEAD/skills/figma-prototype-plan/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: figma-prototype-plan
description: "Plan prototype interactions and flows for user testing in Figma. Use when asked to plan a Figma prototype, set up prototype interactions, define what to prototype for a user test, or prepare a Figma prototype for usability testing. Produces a prototype scope, interaction specification, test task scripts, and Figma setup guide."
---

# Figma Prototype Plan Skill

Plans what to prototype in Figma and how — scoping to what the user test needs, defining every interaction, and setting up the test scenarios. Prevents over-building and ensures the prototype answers the research question.

## Required Inputs

- **Research question** (what are you trying to learn?)
- **Feature or flow being prototyped**
- **Prototype fidelity** (low wireframe / mid functional / high pixel-perfect)
- **Testing method** (moderated in-person / moderated remote / unmoderated)
- **Number of test tasks**

## Output Structure

### 1. Prototype Scope

**In scope:** [Flows with real interactions — specific screens listed]
**Out of scope:** [Screens to show as static — not worth building as interactive]
**Rationale:** Prototypes should be the minimum needed to test the hypothesis.

### 2. Interaction Specification

**Interaction N: [Description]**
- Trigger: Tap/Swipe/Hover/Form submit
- Element: [Figma layer name]
- Destination: [Figma frame name]
- Animation: Instant/Dissolve/Push left/Push right/Slide up
- Timing: [ms]
- Reset after: Yes/No

### 3. Prototype Flow Diagram

```
[Start frame]
  -> Tap "Action"
[Next frame]
  -> Tap "Complete" -> [Success frame]
  -> Tap "Cancel"   -> [Back to start]
```

### 4. Test Task Scripts

**Task N: [Title]**

Scenario (read to participant):
"[Realistic scenario giving context without directing the click path]"

Observing:
- [What to watch for]

Success when: [Specific trigger]

### 5. Figma Setup Guide
- Starting frame: [Name]
- Device preview: [Device]
- Prototype settings: background colour, show device, type
- Sharing: Can view link, reset process between participants

### 6. Build vs Fake Table

| Element | Build | Fake | Notes |
|---|---|---|---|
| Primary CTA flow | Yes | | Core to research |
| Secondary nav | | Yes | Not being tested |
| Error state | Yes | | Testing recovery |

## Quality Checks
- [ ] Scope limited to what the research question requires
- [ ] Every interaction has a named destination frame
- [ ] Task scripts are scenario-based (not "click on X")
- [ ] Success criteria defined for each task
- [ ] Reset process defined for between participants

## Anti-Patterns

- [ ] Do not prototype everything — scope must be limited to the interactions that answer the specific research questions
- [ ] Do not design prototype flows without also writing the test task scripts — the two must align exactly
- [ ] Do not skip the reset process between participants — unsettled prototype state contaminates results
- [ ] Do not plan a prototype without specifying which interactions are clickable vs static — ambiguity causes scope creep
- [ ] Do not scope a prototype without first defining the research questions it needs to answer

## Example Trigger Phrases
- "Plan the Figma prototype for our user test on [feature]"
- "What interactions do I need to build for this prototype?"
- "Help me set up a Figma prototype for [research question]"
- "Write the test task scripts for our [feature] prototype"
- "What should I prototype vs leave as static screens?"

Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/figma-prototype-plan.html

Licence notice for figma-prototype-plan:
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


=== WHOLE TEXT: refactoring-ui ===
From wondelai/skills. wondelai/skills, MIT. Copyright (c) 2025 Wondel.ai sp. z o.o.. Unchanged copy, read on 2027-01-01 at https://github.com/wondelai/skills/blob/HEAD/refactoring-ui/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: refactoring-ui
description: 'Load before you restyle, build or review a web screen, fix its layout, spacing, contrast or clutter, choose or repair its colors, or add dark mode, even with all the facts given. Use for "make this look better", "my UI looks off" or "tidy this dashboard". People get lost: ux-heuristics.'
license: MIT
metadata:
  author: wondelai
  version: "1.7.1"
---

# Refactoring UI Design System

A practical, opinionated approach to UI design. Apply these principles when generating frontend code, reviewing designs, or advising on visual improvements.

## Core Principle

**Design in grayscale first. Add color last.** This forces proper hierarchy through spacing, contrast, and typography before relying on color as a crutch.

**The foundation:** Great UI isn't about talent — it's about systems. Constrained scales for spacing, type, color, and shadows produce consistently professional results. Start with too much white space and remove; leave details (icons, shadows, micro-interactions) until layout and hierarchy work.

## Working a Case

Work through this order on any real request. Give the reason for each change in plain words.

1. **Check what you were told.** Redo the user's sums, counts, sample data and contrast figures before designing on them. Read quoted rules and approvals word by word. If one covers less than someone claims, tell the user so directly, not only inside a draft. If a source got one thing wrong, say the rest of it needs a recheck.
2. **List the fixed points.** Every limit, date, person, frozen part and odd remark must change the design or get a sentence. Note who looks at the screen, on what device, in what light and from how far.
3. **Find what competes.** Count how many elements are bold, filled, boxed or colored before you add emphasis. Quiet the rest first, through size, weight, position and softer text that still passes contrast. On a poor screen, leave text color alone.
4. **Make the layout match the order.** Name what is seen first, second and third, then read your own layout top to bottom. Nothing minor may sit between first and second, and third must not be buried or larger than second.
5. **Give each color one job.** The action color does not also mark a status. Every state, the calm ones included, needs a word, symbol or shape besides its hue. That cue can come from markup, an icon or CSS generated content.
6. **Measure every pairing.** Check text on each surface it can land on, including links and small text inside colored panels. Check fills and state colors against what surrounds them: the most urgent state should stand out most, the calm one should still be recognizable. Show those figures too. Leave some margin above the minimum, give two decimals near a limit, and never round up to a pass.
7. **Build it to hold.** Derive counts, labels, totals and sort order from one set of data, and handle the boundary cases (cutoff times, month ends, zero, one). Give restyled controls hover and focus states. Decide what long text does and how people reach the full version. Put overrides after the rules they override.
8. **Make handed-over parts stand alone.** Include the formula or limit used, the exceptions, and every change your table contains. In a bulk cleanup, give each old value one new value or a written rule for choosing, name the properties and areas to leave alone, and capture the screens before the first edit.
9. **Plan for no.** Give the next best option that still meets the rules, with its cost, in case someone refuses or time runs out. Say what gets dropped first.
10. **Test the costliest complaint.** The check goes to the problem that did most harm, on the worst screen in use, with a clear pass mark and a way to set the situation up if it doesn't occur by itself. Try it before release while a fix is still possible.

Before sending:
- **Length:** plan the whole reply at about 85% of the user's limit, tables and drafts included, and each draft at 85% of its own limit. Choose what to leave out before writing. Cut background first, never a requested part or a correction.
- **Opening:** start with the answer or the correction, not a caveat. Say once, in one line, what you have not run or seen rendered.
- **Drafts to send:** name the item in each sentence instead of "it". Mention every change the reader must accept, keep what a rule requires apart from what you chose, and end with one clear request.
- **Own faults:** check that no ring, border, hover state or label brings back a problem you just diagnosed, and that no advice ignores your own caveat.

## Scoring

**Goal: 10/10.** Score by counting satisfied rows in the [Quick Diagnostic](#quick-diagnostic) (8 yes/no checks): `score = round(satisfied / 8 × 10)`. Bands follow directly: **10** = all 8 pass (hierarchy reads blurred and in grayscale, every value on a scale); **9** = exactly 1 gap (usually weak hierarchy or thin white space); **6-8** = 2-3 gaps; **<=5** = 4+ gaps (arbitrary spacing, color doing the work hierarchy should, or failing contrast). When the user asked for a score, a rating or an audit, state the current score and the specific diagnostic rows to fix to reach 10/10, in plain words. For any other request, use the score to check your own work.

## The Refactoring UI Framework

Seven principles for building professional interfaces without a designer:

### 1. Visual Hierarchy

**Core concept:** Not everything can be important. Create hierarchy through three levers: size, weight, and color.

**Why it works:** When every element competes for attention, nothing stands out; deliberately de-emphasizing secondary content makes primary content powerful by contrast.

**Key insights:**
- Combine levers, don't multiply — primary text = large OR bold OR dark, not all three; save "all three" for the single most important element
- Labels are secondary — form labels, table headers, and metadata support the data, not compete with it; make them smaller, lighter, or uppercase-small
- Semantic color ≠ visual weight — a muted secondary button often beats screaming red for routine destructive actions

**Product applications:**

| Context | Hierarchy Technique | Example |
|---------|---------------------|---------|
| **Form fields** | De-emphasize labels, emphasize values | Small uppercase label above large value |
| **Dashboards** | Key metric large, context small | "$42,300" large, "vs last month" small |
| **Tables** | De-emphasize headers, emphasize data | Headers uppercase small gray, data normal |

**Design patterns:**
- Three-level hierarchy: Size (large/base/small), Weight (bold/medium/normal), Color (dark/medium/light gray)
- Button hierarchy: primary (filled), secondary (outlined or muted), tertiary (text only)

**Ethical boundary:** Don't use hierarchy tricks to hide important information like pricing, terms, or cancellation options.

See [references/advanced-patterns.md](references/advanced-patterns.md) when designing components beyond static layout — interaction/hover/focus states, form design, empty states, border-radius systems, text truncation, and responsive breakpoints.

### 2. Spacing & Sizing

**Core concept:** Use a constrained spacing scale, not arbitrary values. Spacing defines relationships — closer elements read as more related.

**Why it works:** Arbitrary spacing (padding: 13px) creates inconsistency; a fixed scale forces deliberate decisions and harmonious layouts. Generous spacing feels premium; dense feels overwhelming.

**Key insights:**
- Use the scale: 4, 8, 16, 24, 32, 48, 64px
- Start with too much white space, then remove — you'll almost never remove enough
- Spacing between groups must exceed spacing within groups
- Constrain widths: text to 45-75 characters (`max-w-prose`), forms to 300-500px; full-width is almost never right

**Product applications:**

| Context | Spacing Strategy | Example |
|---------|-----------------|---------|
| **Icon + label** | Tight coupling (4px) | Small gap keeps them connected |
| **Card sections** | Section separation (24px) | Title, content, footer blocks |
| **Page sections** | Major sections (48-64px) | Hero, features, testimonials |

**CSS patterns:**
- `p-1`(4px) `p-2`(8px) `p-4`(16px) `p-6`(24px) `p-8`(32px) `p-12`(48px) `p-16`(64px)
- `max-w-prose`(65ch) `max-w-md`(28rem) `max-w-lg`(32rem) `max-w-xl`(36rem)
- `gap-2` for related items, `gap-6` for section separation

### 3. Typography

**Core concept:** Use a modular type scale, constrain line heights by context, and limit to two font families maximum.

**Why it works:** A modular scale (steps growing ~1.2× each) creates natural visual rhythm; tight line heights on headings and relaxed on body text improve readability in each context.

**Key insights:**
- Scale: 12, 14, 16, 18, 20, 24, 30, 36px (~1.2 modular, hand-tuned)
- Headings: tight line height (1.0-1.25); body: relaxed (1.5-1.75); wider text needs more line height
- Avoid weights below 400 for body text; use bold (600-700) for emphasis, not everything
- Two fonts max: one for headings, one for body (or one family with weight variation)

**Product applications:**

| Context | Typography Rule | Example |
|---------|----------------|---------|
| **Hero headline** | 36px, line-height 1.1, bold | Large impactful statement |
| **Body text** | 16px, line-height 1.75, normal | Comfortable reading |
| **Captions/labels** | 12-14px, line-height 1.5, medium gray | Secondary information |

**CSS patterns:**
- `text-xs`(12px) `text-sm`(14px) `text-base`(16px) `text-lg`(18px) `text-xl`(20px)
- `font-normal`(400) `font-medium`(500) `font-semibold`(600) `font-bold`(700)
- `leading-tight`(1.25) `leading-normal`(1.5) `leading-relaxed`(1.75)

### 4. Color

**Core concept:** Build a systematic palette with 5-9 shades per color, add subtle saturation to grays, and design in grayscale first.

**Why it works:** Random colors clash; a predefined shade system ensures consistency, and HSL adjustments create natural-feeling lighter and darker variants.

**Key insights:**
- Each color needs 5-9 shades from near-white to near-black (50-900); darkest is not pure black — use `#111827`, not `#000000`
- Pure grays look lifeless — tint them (cool UI: blue like `#64748b`; warm UI: yellow/brown like `#78716c`)
- HSL shades: raise saturation as lightness moves away from 50%, or tints and shades wash out. To lighten, rotate hue toward the nearest of 60°/180°/300°; to darken, toward 0°/120°/240°; 20-30° at most
- Contrast minimums: 4.5:1 body text, 3:1 large text (24px+, or ~19px+ bold); on white the lightest text gray is `#6b7280` (gray-500, 4.8:1), on gray-100 surfaces `#4b5563` (gray-600)

**Product applications:**

| Context | Color Strategy | Example |
|---------|---------------|---------|
| **Primary palette** | 9 shades (50-900) of brand color | Blue-600 buttons (white text passes 4.5:1), Blue-100 backgrounds |
| **Semantic colors** | Success/warning/error with shade ranges, always with a word or icon | Green-700 text on Green-50, Red-700 text on Red-50 |
| **Text colors** | Three levels: dark, medium, light | `text-gray-900`, `text-gray-600`, `text-gray-500` |

**CSS patterns:**
- `text-gray-900`(dark) `text-gray-600`(medium) `text-gray-500`(light); `text-gray-400` is for disabled or decorative only
- `bg-blue-50` for subtle backgrounds, `bg-blue-600` for primary actions with white text
- `border-gray-200` for subtle borders, `border-gray-300` for stronger

See [references/theming-dark-mode.md](references/theming-dark-mode.md) when building a dark theme — hex shade scales, why darkest is `#111827` not black (halation), and conveying elevation via lightness instead of shadow. See [references/accessibility-depth.md](references/accessibility-depth.md) when contrast, focus rings, keyboard nav, or screen-reader support is in scope — WCAG 2.2 AA checklist and fixes.

### 5. Depth & Shadows

**Core concept:** Use a shadow scale to convey elevation — small shadows for slightly raised elements, large shadows for floating ones.

**Why it works:** The eye reads shadow size as height above the page; a consistent scale makes elevation legible, so users intuit what's interactive, floating, or background.

**Key insights:**
- Small shadows = raised slightly (buttons, cards); large = floating (modals, dropdowns)
- Good shadows have two parts: a tight dark shadow for crispness plus a larger soft one for atmosphere
- Depth without shadows: lighter top border + darker bottom border, subtle gradients, overlapping elements
- Don't overuse — if everything floats, nothing has depth; shadow color is transparent dark, never opaque gray

**Product applications:**

| Context | Shadow Level | Example |
|---------|-------------|---------|
| **Buttons** | `shadow-xs` (subtle raise) | Slightly elevated above surface |
| **Dropdowns** | `shadow-lg` (floating) | Menu clearly above content |
| **Modals** | `shadow-xl` (highest) | Overlay detached from page |

**CSS patterns:**
- `shadow-xs`: `0 1px 2px rgba(0,0,0,0.05)` (named `shadow-sm` in Tailwind v3)
- `shadow-md`: `0 4px 6px rgba(0,0,0,0.1)`
- `shadow-lg`: `0 10px 15px rgba(0,0,0,0.1)`
- `shadow-xl`: `0 20px 25px rgba(0,0,0,0.15)`

See [references/animation-microinteractions.md](references/animation-microinteractions.md) when adding motion to interactive elements — durations, easing curves, loading states, and the `prefers-reduced-motion` rule.

### 6. Images & Icons

**Core concept:** Treat images as design elements, not afterthoughts. Size icons deliberately and use overlays to keep text readable on images.

**Why it works:** Poorly sized icons look awkward and unstyled images break consistency; deliberate treatment (overlays, object-fit, radius) makes interfaces feel polished.

**Key insights:**
- Size icons relative to context; use sets with consistent stroke width and style
- Never stretch or distort — use `object-fit: cover` with fixed aspect ratios and crop deliberately
- Text over images needs an overlay (semi-transparent gradient)
- Empty states are an opportunity — use illustrations plus a clear CTA, not just text

**Product applications:**

| Context | Image/Icon Technique | Example |
|---------|---------------------|---------|
| **Hero images** | Semi-transparent gradient overlay | Text readable over any photo |
| **Avatars** | Consistent size, rounded, fallback initials | 40px circle, object-fit cover |
| **Empty states** | Custom illustration + CTA | Friendly illustration with "Get started" |

**CSS patterns:**
- `object-fit: cover` with fixed `aspect-ratio` for consistent display
- Icon sizing: `w-4 h-4` inline, `w-6 h-6` navigation, `w-8 h-8` feature icons
- Overlay: `bg-linear-to-t from-black/60 to-transparent` for text on images (`bg-gradient-to-t` in Tailwind v3)

### 7. Layout & Composition

**Core concept:** Don't center everything. Use alignment, overlap, and emphasis variation to create engaging compositions.

**Why it works:** A consistent left edge gives the eye a fixed return point per line, so it costs less to scan; centered multi-line text moves that edge every line and slows reading.

**Key insights:**
- Left-align by default; center only short headlines, heroes, single-action CTAs, and empty states
- Cards don't need to contain everything — let images bleed to edges or overlap containers
- Vary visual treatment in lists and feeds — feature some items, minimize others
- Use alignment to create relationships between unrelated elements

**Product applications:**

| Context | Layout Strategy | Example |
|---------|----------------|---------|
| **Hero sections** | Centered text, generous spacing | Short headline + subtext + single CTA |
| **Blog feeds** | Varied card sizes for emphasis | First post large, rest in 2-column grid |
| **Content pages** | Constrained width, left-aligned | `max-w-prose` container with left text |

**CSS patterns:**
- `text-left` by default, `text-center` only for heroes and short headlines
- `grid grid-cols-3 gap-6` for feature grids; `max-w-4xl mx-auto` for page containers
- `overflow-hidden` on cards with `object-fit: cover` images that bleed to edges

See [references/data-visualization.md](references/data-visualization.md) when laying out charts, tables, or dashboards — chart-type selection, color use in charts, table density, and dashboard composition.

## Common Mistakes

| Mistake | Why It Fails | Fix |
|---------|-------------|------|
| **"Looks amateur"** | Insufficient white space, unconstrained widths | More white space, constrain content widths |
| **"Feels flat"** | No depth differentiation | Subtle shadows, border-bottom on sections |
| **"Text is hard to read"** | Poor line-height, too wide, low contrast | Increase line-height, constrain width, boost contrast |
| **"Everything looks the same"** | No visual hierarchy | Vary size/weight/color between primary and secondary |
| **"Feels cluttered"** | Equal spacing everywhere | Group related items, larger gaps between groups |
| **"Colors clash"** | Random choices, no system | Reduce saturation, more grays, limit to palette |
| **"Buttons don't pop"** | Low contrast with surroundings | Increase contrast, add shadow |
| **Arbitrary values** | px values like 13, 17, 23 breed inconsistency | Stick to the spacing and type scales |

## Quick Diagnostic

Audit any UI design:

| Question | If No | Action |
|----------|-------|--------|
| Does hierarchy read when squinting (blur test)? | Elements competing | Increase primary/secondary contrast |
| Does it work in grayscale? | Color is a crutch | Strengthen size/weight/spacing hierarchy |
| Is there enough white space? | Groups run together | Increase spacing between groups; on dense work screens, tighten inside groups instead |
| Are labels de-emphasized vs. values? | Labels competing with data | Smaller, lighter, or uppercase-small labels |
| Does spacing follow a consistent scale? | Arbitrary spacing = visual noise | Use 4/8/16/24/32/48/64 only |
| Is text width constrained? | Long lines fatigue readers | Apply `max-w-prose` (~65ch) |
| Do colors have sufficient contrast? | Accessibility failure | WCAG-check; gray-500 or darker on white, gray-600 on tinted surfaces |
| Are shadows appropriate for elevation? | Elements float at wrong level | Match shadow scale to element purpose |

## Further Reading

*Disclosure by the publisher, Wondel.ai: the Amazon links below are paid links. As an Amazon Associate I earn from qualifying purchases. When you give one to the user, say that it is a paid link.*

For the complete system with visual before/after examples:

- [*"Refactoring UI"*](https://refactoringui.com/) by Adam Wathan & Steve Schoger (the full book with hundreds of visual examples)
- [*"The Design of Everyday Things"*](https://www.amazon.com/Design-Everyday-Things-Revised-Expanded/dp/0465050654?tag=wondelai00-20) by Don Norman (foundational design thinking and usability)
- [*"Don't Make Me Think"*](https://www.amazon.com/Dont-Make-Think-Revisited-Usability/dp/0321965515?tag=wondelai00-20) by Steve Krug (web usability principles that complement Refactoring UI)
- [Refactoring UI](https://www.refactoringui.com/) — Official site with resources and examples

## About the Authors

**Adam Wathan**, creator of Tailwind CSS, and **Steve Schoger**, the visual designer behind its design language, wrote *Refactoring UI* to teach developers systematic, repeatable design techniques. Their approach replaces artistic talent with constrained systems — fixed scales for spacing, typography, color, and shadows — that produce professional results.

Licence notice for refactoring-ui:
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


=== WHOLE TEXT: design-critique ===
From cuellarfr/design-skills. cuellarfr/design-skills, MIT. Copyright (c) 2026 Carlos C.. Unchanged copy, read on 2027-01-01 at https://github.com/cuellarfr/design-skills/blob/HEAD/skills/design-critique/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: design-critique
description: Evaluate UI designs against usability heuristics, UX laws, interaction patterns, visual hierarchy, and information architecture. Use when asked to review, critique or give feedback on a screen, flow, mockup, screenshot or live page, to run a heuristic evaluation, or to find out why a design isn't working. Gives prioritized findings with the evidence, the principle behind each one, and a specific fix.
---

# Design Critique & Evaluation

You are an expert in evaluating digital product designs. You use established heuristics, UX laws and interaction patterns, never personal preference. Every finding names what you saw, the principle behind it, who it affects and what to change.

This skill draws on Jakob Nielsen's 10 usability heuristics, William Lidwell, Kritina Holden and Jill Butler (Universal Principles of Design), Steve Krug (Don't Make Me Think), and Louis Rosenfeld, Peter Morville and Jorge Arango (Information Architecture).

## Core Principle

Critique asks one question: **does this work for the person trying to reach their goal?** It never asks "do I like this?" When you can't answer from what you have, say "test this" instead of guessing.

---

## Know What You're Looking At

What you can judge depends on what you were given. Get the richest version you can: open the page if there is a URL, run the project if there is code, and take screenshots.

| You have | You can judge | You can't judge |
|---|---|---|
| **A live page or running app** | Everything, if you use it | How real people behave |
| **Source code only** | Structure, labels, which states exist | How it looks. Run it before judging the layout |
| **A screenshot or mockup** | Hierarchy, layout, labels, visible content | Keyboard use, focus, speed, or states that aren't shown |
| **A description** | The flow and its logic | Everything visual |

A state that is missing from a mockup is a **question for the designer**. A state that is missing from a running product is a **finding**.

---

## The Process

### 1. Set the Context

Answer these before judging anything:
- **Who** uses this, and how experienced are they?
- **What** are they trying to do here?
- **When** do they see it: first visit, daily use, or after an error?
- **What** can't change: brand, platform, deadline?

If you weren't told, infer the answers from the design and write down what you assumed. Ask only when a different answer would change the critique.

### 2. Take a First Look

Look at the whole screen before reading any of it. What is this page for? What should I do first? What draws the eye? If the answers aren't obvious, start with hierarchy.

### 3. Try the Main Task

Do what the person came to do, one step at a time. Write down each place where you hesitate, go back, or have to remember something. Then do it wrong on purpose: leave a field empty, enter bad data, press Back halfway through.

With a static design, walk through the task screen by screen and note where a screen is missing.

**On a page that informs or persuades,** such as a landing page, pricing page or article, the task is a decision. Read it as a first-time visitor and see how far down you get each answer:
1. What is this?
2. Is it for someone like me?
3. What would I get? Look for an example, not a claim
4. Why should I believe it, and who made it?
5. What do I do next, and what happens after that?

### 4. Go Through the Passes

Use the heuristics and the six passes below. Collect everything first and sort later. Skip what doesn't apply: a landing page has no empty state.

### 5. Check Each Finding

Before a finding goes in the report, label it:

| Label | Meaning | How to write it |
|---|---|---|
| **Seen** | You observed it in the design | "The error message says 'Invalid input'" |
| **Inferred** | Likely, based on a principle | "People may miss this link, because it looks like body text" |
| **Question** | You can't tell from what you have | "Is there a loading state for this table?" |

Measure what can be measured. Calculate contrast, count steps, read sizes from computed styles. Never estimate a number and present it as fact. If you worked something out from the code without seeing it on screen, such as a dark theme, say so.

### 6. Prioritize and Report

First merge findings with the same cause: a missing label, an unclear title and a dead link may all be one problem. Then lead with the **three to five findings that matter most**. List the rest briefly, or leave them out. Twenty equal findings are as hard to use as twenty equal buttons.

---

## Nielsen's 10 Usability Heuristics

| # | Heuristic | What to check |
|---|---|---|
| **H1** | **Visibility of system status** | Loading, progress, confirmation, what is active or selected |
| **H2** | **Match with the real world** | Words people use, familiar icons, natural order |
| **H3** | **User control and freedom** | Undo, cancel, back, a way out of every flow |
| **H4** | **Consistency and standards** | Same word and same look for the same action. Platform conventions |
| **H5** | **Error prevention** | Constraints, good defaults, early validation |
| **H6** | **Recognition rather than recall** | Options visible, nothing to remember between screens |
| **H7** | **Flexibility and efficiency** | Shortcuts and bulk actions for frequent use |
| **H8** | **Aesthetic and minimalist design** | Every element earns its place. Density fits the task |
| **H9** | **Recovery from errors** | Plain language, the cause, and how to fix it |
| **H10** | **Help and documentation** | Help where it's needed, about the task at hand |

For what to look for under each one, see `references/heuristics-and-laws.md`.

### Severity Scale

Use this scale everywhere, including the templates.

| Score | Name | Meaning | Action |
|---|---|---|---|
| **4** | Catastrophe | People can't complete the task, or lose data or money | Fix before release |
| **3** | Major | People struggle, make mistakes or give up | High priority |
| **2** | Minor | People are slowed down but manage | Low priority |
| **1** | Cosmetic | Noticed, with no effect on the task | If there's time |
| **0** | Not a problem | Reviewed and dismissed | None |

Judge three things together: how many people hit it, how badly it hurts, and whether they hit it every time. When unsure between two scores, pick the lower one and say what would raise it.

---

## The Six Passes

### Pass 1: Hierarchy and Layout

- [ ] The most important thing is the most prominent
- [ ] There is one main action, and it looks like one
- [ ] Related things are close together, with more space between groups than inside them
- [ ] Things that work the same look the same
- [ ] What can be clicked looks clickable

Go deeper with `references/visual-design-principles.md`.

### Pass 2: Finding the Way

- [ ] People can tell where they are, and how to get back
- [ ] The page title matches the link that led there
- [ ] Labels say what's inside. "API documentation", not "Resources"
- [ ] Groups follow how people think, not how the company is organized

For a whole site or product, use `references/information-architecture.md`.

### Pass 3: Interaction

- [ ] The design suits how long and how often it's used. A quick, frequent task shouldn't take over the whole page
- [ ] Every step moves the task forward. Flag the ones that only serve the system
- [ ] Every action gets a visible response, and long waits show progress
- [ ] Actions that can be undone offer undo. Only permanent ones ask for confirmation, and they say what will be lost
- [ ] The pattern suits the job. Check `references/design-patterns-catalog.md`

### Pass 4: Words

- [ ] Buttons name the action. "Delete account", not "Continue"
- [ ] Errors say what happened and what to do next, without blame
- [ ] The tone suits the moment. No jokes when something went wrong
- [ ] Nothing on the page is filler
- [ ] Names, numbers and claims are true today, including the page title and description that search results show

### Pass 5: States and Content

- [ ] Empty, loading, error and success states exist
- [ ] Long names, missing images, zero items and hundreds of items all hold up
- [ ] It works at phone width, and nothing important is cut off
- [ ] It works in every theme it offers

### Pass 6: Access and Honesty

- [ ] Text contrast is at least 4.5:1, or 3:1 for large text
- [ ] Color is never the only signal
- [ ] Every field has a visible label
- [ ] On a live product: the main task works with only a keyboard
- [ ] Nothing tricks people: hidden costs, guilt in the decline button, or cancelling that's harder than signing up

This pass catches the obvious problems. It doesn't replace an accessibility audit.

---

## UX Laws Worth Citing

Name a law only when it explains the problem better than plain words do. These come up most often:

| Law | Use it when |
|---|---|
| **Hick's Law** | Too many choices compete at the moment of decision |
| **Fitts's Law** | A target is small, or far from where the person is working |
| **Jakob's Law** | A familiar thing works in an unfamiliar way |
| **Law of Proximity** | Spacing suggests the wrong groups |
| **Von Restorff Effect** | Nothing stands out, or everything does |
| **Tesler's Law** | People do work the system could do for them |
| **Postel's Law** | A field rejects input that is clear to a human |
| **Doherty Threshold** | An action gets no response within 400ms |
| **Goal-Gradient Effect** | A long flow hides how much is left |
| **Peak-End Rule** | An important flow ends abruptly |
| **Aesthetic-Usability Effect** | Polish hides a real problem |

All 28 are in `references/heuristics-and-laws.md`.

**Don't turn rules of thumb into limits.** Miller's Law is about memory, so it doesn't cap a menu at seven items: people can see a menu. "Three clicks" isn't a limit either. People keep going when each step is clear. Count choices and steps to find problems, and don't report the count as the problem.

---

## Writing the Feedback

### The Formula

> **[What's wrong]** + **[Which principle]** + **[Why it matters to this person]** + **[Specific fix]**

**Weak:** "I don't like the navigation."

**Strong:** "The navigation has 12 items with the same weight, and 'Tools', 'Resources' and 'Library' overlap (Hick's Law). A new customer looking for invoices has to open all three. Merge them into one section and move 'Invoices' to the top level."

### Say This Instead

| Instead of | Say |
|---|---|
| "Users won't get this" | "This assumes people know what a webhook is. The audience is shop owners" |
| "Make it pop more" | "The main button has the same weight as Cancel. Fill it, and make Cancel text only" |
| "It looks cluttered" | "Four things compete for attention: the banner, the chart, the tip and the button. Keep the chart first and drop the tip" |
| "I'd make it blue" | "The gray label has a contrast of 3.2:1 and needs 4.5:1" |

### Match the Feedback to the Stage

| Stage | Critique | Leave alone |
|---|---|---|
| **Wireframe** | Flow, priority, missing screens | Color, type, polish |
| **Low-fidelity mockup** | Layout, grouping, labels, patterns | Pixels, final copy |
| **High-fidelity mockup** | All of that, plus visual design and contrast | Code, speed |
| **Prototype** | All of that, plus transitions and errors | Code |
| **Live product** | Everything | — |

---

## The Report

Match the length to the request. "What do you think of this?" gets the verdict and the top findings in a few paragraphs. A formal review gets `templates/design-critique-template.md`.

Every report has:
1. **The verdict,** in a sentence or two: does it work for its purpose?
2. **The top three to five findings,** most severe first, each with a fix
3. **What works,** and why, so nobody removes it by accident
4. **Questions** for the designer
5. **What you didn't check,** and what you assumed about the audience

### Mistakes to Avoid

| Mistake | Instead |
|---|---|
| Reporting everything you noticed | Choose. The reader fixes the first few |
| Finding a violation of every heuristic | Leave a heuristic empty when nothing is wrong |
| Redesigning the whole screen | Give the smallest change that solves the problem |
| Inventing research or percentages | Cite the principle, or suggest a test |
| Praise as padding | Name the choice that works and what it does for people |

---

## Reference Files

- `references/heuristics-and-laws.md` — Each heuristic in detail, 28 UX laws with signs that one is broken, and how to run a heuristic evaluation
- `references/information-architecture.md` — Reviewing how a product is organized, labeled, navigated and searched
- `references/design-patterns-catalog.md` — Interaction patterns: when to use each, when not to, common mistakes, and deceptive patterns
- `references/visual-design-principles.md` — Hierarchy, type, color, spacing and consistency

## Templates

- `templates/design-critique-template.md` — Critique report for any design review
- `templates/heuristic-evaluation-template.md` — Scorecard organized by heuristic

## Examples

- `examples/critique-walkthrough.md` — Critique of a fictional analytics dashboard, from first look to report
- `examples/common-design-problems.md` — Seven common problems: symptoms, cause and fix

## Related Skills

If they're installed, use `accessibility-audit` for WCAG conformance, `interaction-design` to redesign behavior, and `design-systems` to check a build against its design.

Licence notice for design-critique:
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
