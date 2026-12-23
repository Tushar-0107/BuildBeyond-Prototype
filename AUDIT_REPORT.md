# BuildBeyond — architecture and interaction audit

**Audit basis:** repository source on `main` immediately before this branch. This is a source audit; it is not a claim of browser-level visual or end-to-end testing.

## Executive summary
BuildBeyond is a static single-page application. It already has substantial role-specific workflows and local product state. The safest route is an additive native HTML/CSS/JavaScript upgrade, not a React rewrite. Astryx's official system is React 19+ and StyleX-based, so its React components cannot be imported directly into this runtime.

## Application map
| Area | Implementation | Responsibility |
|---|---|---|
| Shell | `index.html` | Static entry, stylesheet/script order, app mount |
| Core product | `app.js` | State, seeded data, role route map, page rendering, business rules, delegated actions, modals, local persistence |
| Base styles | `styles.css` | Legacy layout, components and base theme |
| Progressive interactions | `enhancements.js` | Theme preference, theme toggle and supplemental overlays |
| Supplemental styles | `enhancements.css` | Theme controls, panels, transitions and legacy dark overrides |
| Product refinement | `workspace-polish.css` | Editorial/Midnight tokens, surfaces, responsive polish and contrast overrides |
| Deployment | `vercel.json` | Static root deployment |

## Route inventory
- **Student:** Project Control Centre, Privacy & access, Workspace Centre, Project lifecycle, Overview, Business opportunities, Roadmap, Lifeline + Assistant, Evidence & progress, Pitch Room, Mentors, Project details/passport.
- **Mentor:** Review Studio, Workspace Centre, Mentor desk, Student requests, Evidence & pitch review, Evidence review queue, My services.
- **Organizer:** Cohort Command Centre, Workspace Centre, Cohort overview, Intervention queue, Impact & validation, Final eligibility, Project statuses, Pitch & sale desk, Mentor access, Revenue & reports.
- **Business:** Partnership Studio, Workspace Centre, Discover projects, Saved projects, Smart matching, Post requirements, Interests & meetings.

## State and business rules
- Product state is persisted under `buildbeyond_product_v18`; theme preference uses `buildbeyond-theme-v2`.
- State is browser-local. Role switching is a preview and must never be described as authentication.
- Milestones have `todo`, `reported` and `verified` states. A student submission is self-reported; mentor review remains the authority for `verified`.
- Public business discovery depends on team opt-in. Pitch Room publication/access also has consent and eligibility gates.
- Organizer risk/support indicators are heuristics. They are not validated risk models.
- Evidence file preview is browser-session-only; text/version metadata is local.
- Existing AI roadmap generation can fall back to deterministic rules; static mode must not imply a remote model call.

## Interaction audit
- Most controls are routed through a delegated `data-action` click handler; `change` and `input` listeners handle form state and filters.
- Search is an overlay, not a persistent search field. It can be invoked with Ctrl/Cmd+K in this branch.
- Notification drawer shows local activity. This branch adds local read/unread state and a Mark all read action.
- The Student Project Control Centre already had task ownership, discussions, deadline summary and evidence description history. This branch adds a three-column milestone board with drag-and-drop and a keyboard/touch select alternative.
- Student movement is constrained: reported status requires an evidence description; verified milestones cannot be moved by students.
- The source audit found that action handling is distributed between the primary delegated click handler and secondary overlay handlers. This is not inherently broken, but changes should check both pathways before adding duplicate listeners.

## Visual and accessibility findings
- The application has three accumulated CSS layers; `workspace-polish.css` is loaded last to normalize legacy surfaces.
- Dark mode already had broad overrides, but the large number of legacy selectors and inline styles makes regressions possible. New components should consume shared tokens and receive explicit dark states.
- Some data surfaces need repeated contrast checks: status pills, muted metadata, chart legends, form placeholders, disabled controls, tables and overlays.
- Focus-visible styling exists; newly added board controls have labels and a non-drag alternative.
- Responsive breakpoints exist across the existing styles. This branch collapses the new board to a single column on smaller screens.
- Reduced-motion support exists and is extended to the new board.

## Known gaps (not silently represented as complete)
- Team invitation and server-side member permissions.
- True collaborative task ownership and comments.
- Persistent secure evidence uploads and rich document editing.
- Calendar-backed mentor scheduling and session invitations.
- Organizer cohort creation, mentor allocation and configurable programme operations.
- Business due-diligence rooms, access audit trails and document permissions.
- Server-side authentication, database, notifications, OAuth and payments.
- Automated browser, screen-reader, tablet and mobile regression.

## Astryx compatibility decision
Official Astryx documentation lists a React 19+ peer requirement and StyleX integration. No React package manifest or build pipeline exists in this repository. This branch uses native patterns and existing CSS tokens. An eventual migration should be a separately approved project: add React 19 and a bundler in an isolated route or app, install core/StyleX/theme/CLI, inspect exact component APIs through the CLI, and migrate one workspace at a time while keeping the static prototype intact until parity is verified.

## Sources
- [Astryx component catalogue](https://astryx.atmeta.com/components)
- [Astryx Getting Started](https://astryx.atmeta.com/docs/getting-started)
- [Astryx CLI](https://astryx.atmeta.com/docs/cli)
- [Astryx theming](https://astryx.atmeta.com/docs/theme)


## Complete product redesign pass — December 2026

### Product review decisions
- Re-centered the student overview around the Project Lifeline journey and one primary next action.
- Removed the previous first-screen combination of progress hero, three KPI cards, two charts, rescue snapshot, command-centre summary, task list, health panel and phase links. The underlying routes and detailed views remain available.
- Replaced the dense overview with a lifecycle track, explicit next action, evidence-status summary, a small set of continuation links and the three most relevant open milestones.
- Kept detailed evidence and progress views available in their dedicated workspaces instead of duplicating them on the landing screen.

### Current implementation scope
- Student overview: decision-first redesign implemented in `app.js`.
- Project Lifeline: stage track is surfaced as the primary project identity, using existing project stage data and existing lifecycle route.
- Evidence integrity: overview explicitly distinguishes mentor-verified, awaiting-review and planned milestones. The student action still routes through the existing evidence submission workflow.
- Responsive presentation: added focused layout, typography, stage-track, mobile and reduced-motion rules in `workspace-polish.css`.
- Existing local-first architecture, state key, routes and verification rules are preserved.

### Remaining validation
- This is an implementation pass, not a claim that every requested signature workflow has been rebuilt.
- Mentor, organizer and business workspaces retain their existing workflows and need further detailed visual/interaction refinement.
- Full browser-level visual QA, screen-reader testing and real device regression remain necessary.
- Production authentication, shared storage, persistent secure uploads and external integrations remain outside the static prototype.


## Complete multi-workspace redesign implementation — December 2026

### Student experience
- Replaced the crowded overview with Project Lifeline, the actual project stage, one next action, evidence-state counts, concise continuation links and a short open-milestone list.
- Retained detailed evidence calculations in dedicated evidence views rather than repeating charts on the landing screen.
- Surfaced mentor change requests and their feedback inline with the relevant milestone.

### Mentor experience
- Replaced the general mentor landing dashboard with a review-first desk.
- Prioritized the next evidence decision, pending submissions, student requests and review history.
- Expanded the evidence review dialog with project context, milestone acceptance criteria, submitted evidence, available attachment access and previous decisions.
- Added a distinct Request changes decision. A change request keeps evidence unverified, records mentor feedback and allows the student to resubmit. Verification remains a separate explicit mentor action.
- Removed opaque numeric mentor-fit badges from recommendations and displayed matching expertise/reasons instead.

### Organizer experience
- Rebuilt the Cohort Command Centre around human follow-up prompts.
- Added visible mentor allocation gaps, overdue milestone counts, evidence awaiting review and pitch-readiness totals.
- Kept paused projects visible as team-declared pauses and made clear that heuristic signals are not risk predictions.
- Kept cohort announcements and programme operations accessible.

### Business experience
- Rebuilt the business landing page around Discover → Evaluate → Connect → Pilot → Partnership.
- Prioritized public projects, saved shortlist, open requirements and partnership conversations.
- Made project evaluation and evidence signals more prominent while retaining consent-controlled access.
- Kept all pipeline records labelled as local demo records.

### Navigation and design
- Reduced the visible sidebar items in each role to the most important destinations; secondary routes remain reachable through contextual links and the existing route map.
- Added responsive styles for the redesigned mentor, organizer and business workspaces, review details and transparent mentor recommendations.
- Continued using the existing design tokens and vanilla HTML/CSS/JavaScript architecture.

### Integrity and limitations
- Existing browser localStorage key, routes and product state model remain in place.
- Role switching remains a preview, not authentication.
- Session proposals, announcements, review records and partnership conversations remain local demo state.
- File attachments are browser-session previews, not persistent secure uploads.
- No production deployment or merge to main was performed.

### Validation still required
- Automated GitHub Actions checks should be inspected for the latest branch commit.
- Browser-level QA across all four roles, mobile/tablet layouts, keyboard-only flows and screen readers remains necessary before production release.


## Final implementation audit — 24 December 2026

### UX issues addressed
- **Crowded student landing page:** too many parallel KPIs, charts, rescue panels and repeated project status details. The overview now prioritizes project stage, one next action, evidence state and a short open-work list. Deeper calculations remain in dedicated evidence/insights views.
- **Duplicate lifecycle entry points:** the primary Project Lifeline route now opens the focused blocker-to-recovery journey. Secondary roadmap and project-control views remain contextual destinations.
- **Mentor workspace lacked a decisive first action:** the mentor home now prioritizes evidence awaiting review, with pending requests and review history secondary.
- **Evidence review did not clearly distinguish a return from approval:** mentor review now supports Verify and Request changes as separate decisions. A change request preserves the unverified state and exposes mentor feedback on the student milestone.
- **Opaque matching language:** mentor suggestions display relevant expertise reasons. Business matching explains sector, requirement overlap, evidence availability and maturity without showing an invented percentage.
- **Organizer overview needed actionable signals:** the command centre surfaces overdue milestones, evidence awaiting review, paused projects and unassigned mentor prompts. Each is a human follow-up cue, not an automated risk score.
- **Business home lacked a clear journey:** the landing experience now follows Discover → Evaluate → Connect → Pilot → Partnership and links into marketplace, matching, saved projects, briefs and pipeline.
- **Excessive visible navigation:** each role's sidebar now shows a smaller set of high-value destinations; existing secondary routes remain available contextually.

### Role-by-role delivery
| Workspace | Main change | Important interactions |
|---|---|---|
| Student | Project Lifeline and Evidence Passport-first hierarchy | Project switching, evidence submission/revision, feedback visibility, mentor/opportunity/pitch links |
| Mentor | Review-first desk | Evidence review dialog, attachment open when present, previous review history, Verify / Request changes |
| Organizer | Cohort Command Centre | Attention signals, inspect project, prepare support, cohort configuration, local announcements, mentor allocation and reporting routes |
| Business | Partnership home | Evaluate project details, save/remove shortlist, marketplace, explainable matching, briefs and partnership pipeline |

### Signature experience status
- **Project Lifeline:** surfaced as the main student continuation journey and primary navigation destination.
- **Evidence Passport:** existing structured evidence history and review trail retained; review states and change-request feedback are more visible.
- **Smart Mentor Matching:** expertise reasons replace the user-facing numeric fit badge. This remains deterministic keyword/skill matching, not an AI model.
- **Opportunity Match Engine:** business matching explains requirement/sector/evidence/maturity signals. Internal ordering is heuristic; no compatibility percentage is presented.
- **Pitch Readiness Studio:** existing separate completion, mentor approval, organizer endorsement, ownership and team publication-consent gates remain intact. Missing items continue to be shown in the existing checklist.

### Integrity and architecture
- Existing vanilla HTML/CSS/JavaScript architecture, localStorage product key, static Vercel setup and existing state model are preserved.
- No React/StyleX dependency or parallel build system was introduced.
- Existing synthetic data and local-only behavior remain clearly labelled. No external message, calendar event, partnership, payment or secure upload is claimed.
- No merge to `main` or production deployment was performed.

### Validation boundary
- Source functions, route mappings, action handlers, style tokens and documentation were inspected through the GitHub repository connector.
- No GitHub Actions workflow run was returned for the latest commit when queried.
- Automated browser tests, visual screenshots, assistive-technology checks and physical device tests were not executed in this environment. They remain release gates, not completed claims.
