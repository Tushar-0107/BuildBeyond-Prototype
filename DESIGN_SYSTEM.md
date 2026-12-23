# BuildBeyond design system

## Product direction
**Editorial Blue × Midnight Workshop** is a calm, editorial interface for project continuation, mentor review, cohort oversight and commercial discovery. Student, Mentor, Organizer and Business each retain distinct workflows while sharing the same visual grammar.

## Foundations
- **Navigation:** midnight navy rail, compact labels, clear active state and role context. No persistent global search field.
- **Canvas:** warm off-white in Editorial mode; deep slate/navy in Midnight mode.
- **Accent:** restrained denim blue for primary actions and active navigation; amber for focus and limited emphasis; semantic colors reserved for state.
- **Typography:** existing DM Sans / Manrope stack; heading/body hierarchy is consistent and data uses tabular numerals.
- **Spacing:** 4px base rhythm; common gaps use 8, 12, 16, 24 and 32px.
- **Surfaces:** thin cool-grey borders, restrained shadows and 8–14px radii. Avoid blanket pills, glass effects and decorative gradients.
- **Motion:** short transitions for hover, navigation and feedback. Every motion rule must honor `prefers-reduced-motion`.

## Tokens
| Token | Editorial | Midnight |
|---|---|---|
| Canvas | #F7F5F1 | #101722 |
| Surface | #FFFFFF | #1B2736 |
| Raised surface | #FFFFFF | #223247 |
| Ink | #222B39 | #F1F5FA |
| Muted | #586779 | #C0CCDA |
| Subtle | #718094 | #AAB9CB |
| Accent | #365C91 | #8DB5E6 |
| Accent soft | #EAF0F8 | #293D55 |
| Border | #DFE5EC | #3B4E64 |
| Focus | #E8B75A | #F0C56E |

The live CSS token source is `workspace-polish.css`; legacy selectors in `styles.css` and `enhancements.css` remain for backward compatibility. New UI should use the `--ui-*` tokens and avoid adding another override layer.

## Component and interaction conventions
- Use semantic HTML primitives that follow Astryx patterns: Card, Clickable Card, Badge, Progress Bar, Status Dot, Empty State, Table, Stepper, Tabs, Drawer/Dialog, Toast and Command Palette.
- In this vanilla app, reusable patterns are native HTML/CSS and the existing delegated `data-action` event system. Do not import React components into this runtime.
- Buttons use `data-action` and are routed through the delegated click handler; change/input events are delegated separately.
- Inputs have semantic labels and stable IDs/data attributes. Every visible control must change state, navigate, submit or clearly explain why it is disabled.
- Mutations update the existing in-memory state and persist through the existing `save()` call during render.
- Dialogs and overlays support Escape and explicit close controls. Keyboard focus must remain visible.
- Empty states explain the next action; skeletons and sample data must not imply real activity.

## Data integrity
- Progress index remains: milestone delivery 40%, evidence quality 25%, user validation 20%, mentor review 10%, weekly check-ins 5%.
- Student evidence remains `reported` until a mentor verification action records a decision. The Student milestone board cannot move work into the mentor-verified column.
- Organizer continuation signals are operational heuristics, not validated predictions.
- Public business discovery requires project opt-in. Confidential materials require explicit team-controlled access.
- Local demo records, notifications, discussions and session proposals are not shared users, calendar bookings, contracts or payment transactions.

## Theme and accessibility
- Theme preference is persisted separately from product data in `buildbeyond-theme-v2`.
- Dark-mode foregrounds, muted labels, tables, status pills, inputs, placeholders, progress bars, disabled states and overlays must be checked together.
- Focus-visible uses a high-contrast amber outline. Form controls inherit the theme's color scheme.
- Layouts must avoid horizontal overflow at mobile widths; Kanban collapses to a vertical stack below tablet width.
- Reduced-motion preferences disable non-essential transitions.

## Astryx compatibility
Astryx's official documentation specifies React 19+ and StyleX. This repository is a static HTML/CSS/JavaScript SPA with no React dependency or package manifest. Direct component imports are therefore not compatible without introducing React, a bundler and a parallel component architecture. This branch adopts documented Astryx patterns natively and does not claim Astryx components are installed.

Official references:
- [Astryx component catalogue](https://astryx.atmeta.com/components)
- [Astryx Getting Started](https://astryx.atmeta.com/docs/getting-started)
- [Astryx CLI](https://astryx.atmeta.com/docs/cli)
- [Astryx theming](https://astryx.atmeta.com/docs/theme)

Before any future React migration, verify component names, imports, props and variants with the installed CLI:
```bash
npx @astryxdesign/cli search <query>
npx @astryxdesign/cli component <Name> --detail full
npx @astryxdesign/cli docs tokens
npx @astryxdesign/cli theme list
```
