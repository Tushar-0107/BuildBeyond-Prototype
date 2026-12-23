# BuildBeyond design system
## Direction
Editorial Blue × Midnight Workshop: a restrained, operational interface for student project continuation, mentor review, cohort oversight and business partnerships.

## Foundations
- **Navigation:** midnight navy, persistent role context, compact labels and one clear workspace entry point per role.
- **Canvas:** warm off-white in Editorial mode; deep slate/navy in Midnight mode.
- **Accent:** denim/editorial blue for primary actions and active navigation; amber for limited emphasis; semantic green/orange/red only for status.
- **Typography:** existing system typography with a consistent heading/body hierarchy. Avoid introducing a second font-loading dependency.
- **Spacing:** 4px base rhythm; compose common gaps from 8, 12, 16, 24 and 32px.
- **Surfaces:** thin cool-grey borders, restrained shadows, mostly 8–14px radii. Avoid blanket pills and gradient decoration.
- **Motion:** short transitions for page entry, hover and feedback. Honor `prefers-reduced-motion`.

## Interaction conventions
- Buttons use `data-action` and are routed through the existing delegated click handler.
- Inputs use semantic labels and stable IDs/data attributes.
- Mutations update the existing in-memory state and are persisted by the existing `save()` call during render.
- Dialogs and detail panels must support Escape/close and retain focus visibility.
- Empty states explain what the user can do next; they must not invent activity.

## Data and trust
- Progress index remains: milestone delivery 40%, evidence quality 25%, user validation 20%, mentor review 10%, weekly check-ins 5%.
- Self-reported evidence remains `reported`; only the mentor review action moves it to `verified`.
- Organizer continuation signals are operational heuristics, not validated predictions.
- Public business discovery requires project opt-in. Confidential materials require explicit team-controlled access.
- Local demo records and session proposals are not shared users, calendar bookings, contracts or payment transactions.

## Astryx compatibility
The current application is static HTML/CSS/JavaScript. Astryx is React 19+ and StyleX-based, so direct component imports are not compatible with this runtime without introducing React, a bundler and a parallel component architecture. This implementation therefore adopts the design direction and documented integration principles without pretending Astryx React components are installed. Reconsider migration only as a separately scoped architecture project.

## Tokens (reference)
| Token | Editorial | Midnight |
|---|---|---|
| Canvas | #F7F5F1 | #101722 |
| Surface | #FFFFFF | #1B2736 |
| Ink | #222B39 | #EDF2F8 |
| Muted | #586779 | #B8C5D5 |
| Accent | #365C91 | #79A5D8 |
| Border | #DFE5EC | #34465D |
| Emphasis | #E8B75A | #E8B75A |
