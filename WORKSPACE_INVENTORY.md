# BuildBeyond workspace inventory and delivery notes

## Architecture audit
- Static HTML shell: `index.html`.
- Main application and product logic: `app.js` (single-page renderer, 133 named functions at audit time, seeded demo state and delegated interactions).
- Base visual system: `styles.css`.
- Progressive enhancement: `enhancements.js` and `enhancements.css`.
- Last-loaded product refinement layer: `workspace-polish.css`.
- Browser product data: localStorage key `buildbeyond_product_v18`.
- Theme preference: separate localStorage key `buildbeyond-theme-v2`.
- No `package.json`, React runtime, component bundler or shared backend is present. Vercel serves static files from the repository root.

## Existing routes

### Student
Project Control Centre, Privacy & access, Workspace Centre, Project lifecycle, Overview, Business opportunities, Roadmap, Lifeline + Assistant, Evidence & progress, Pitch Room, Mentors and Project details/passport.

### Mentor
Review Studio, Workspace Centre, Mentor desk, Student requests, Evidence & pitch review, Evidence review queue and My services.

### Organizer
Cohort Command Centre, Workspace Centre, Cohort overview, Intervention queue, Impact & validation, Final eligibility, Project statuses, Pitch & sale desk, Mentor access and Revenue & reports.

### Business
Partnership Studio, Workspace Centre, Discover projects, Saved projects, Smart matching, Post requirements and Interests & meetings.

## Existing product capabilities retained
Role preview, project switching, milestone planning, evidence submission and mentor verification, mentor requests, passport/privacy controls, opt-in business discovery, saved projects, business briefs, pilot and sponsorship proposals, Pitch Room consent and access gating, organizer endorsement, intervention prompts, activity history and CSV export.

## Changes in this implementation branch
- Added a Student milestone Kanban board with Planned, Awaiting mentor review and Mentor verified columns.
- Added native drag-and-drop between editable states and an equivalent labelled select + Move action for keyboard/touch users.
- Student cannot move a milestone into Mentor verified; that column is locked. Moving into Awaiting mentor review requires a non-empty evidence description. Existing mentor verification workflow remains authoritative.
- Added local notification read/unread presentation and a Mark all read action. Header count now reflects unread local activity rather than total activity.
- Added project filtering to the Mentor review queue/Review Studio and signal filters to the Organizer intervention queue.
- Added Ctrl/Cmd+K to open the existing command/search overlay and Escape handling for the active overlay.
- Added responsive Kanban styling, dark-mode states, disabled-control contrast and reduced-motion handling.
- Expanded design-system and architecture audit documentation.

## Architecture and interaction findings
- Route selection is a role-specific route map rendered through `main()`; all workspaces share the same app shell and sidebar.
- Most actions use one delegated `data-action` click handler. Input and change events are delegated separately; search, notification and detail overlays are additional app-level states.
- The existing global search is an overlay, not a persistent search bar. The keyboard shortcut now exposes it without adding header clutter.
- Several UI layers have accumulated over time. `workspace-polish.css` is intentionally last in the stylesheet order; new styles should use its token layer rather than adding further legacy overrides.
- Notification history, task assignments, discussions and workspace additions are local browser state, not server-side collaboration.

## Prototype-only limitations
- Role switching is a demo preview, not authentication or server-side authorization.
- All new assignments, discussions, review history, announcements, session proposals, comparison selections and notification read states are local to one browser.
- No real shared calendar, external invitations, real-time messaging, push/email notifications, secure persistent file storage, payment processing, OAuth or authenticated multi-user access.
- Evidence attachment preview is session-only; evidence history stores text/version metadata, not file bytes.
- Existing seeded people, project records and sample evidence are synthetic. Do not present them as verified real-world participants or outcomes.
- GitHub lookup is conditional on the Next.js API route; the static demo cannot promise live sync.

## Production architecture roadmap
1. **Identity and access:** server-side authentication, organization membership, role/permission model, audit events and tenant isolation.
2. **Data:** relational database for users, teams, projects, milestones, evidence metadata, review decisions, cohort programmes and partnership records.
3. **Evidence storage:** private object storage, signed upload/download URLs, malware scanning, retention and access logs.
4. **Collaboration:** server-backed comments, notifications, invitation lifecycle and real-time updates.
5. **Calendar:** OAuth-backed calendar availability and confirmed event creation, with explicit time-zone handling.
6. **GitHub:** OAuth App/GitHub App, scoped repository permissions, webhook or scheduled sync, rate-limit handling and attribution.
7. **Business partnerships:** consent/authorization workflow, confidential document rooms, due-diligence access logs and legal review.
8. **Payments:** provider-hosted checkout, server-side webhook verification, refunds/tax/accounting controls; never store card details in the client.
9. **Observability and operations:** structured logs, error monitoring, backups, incident response, privacy policy, data export/deletion and accessibility testing.

## Verification status
- Source wiring and JavaScript syntax are covered by GitHub Actions.
- The milestone board and notification controls have static wiring assertions.
- Browser visual QA, automated interaction regression, screen-reader testing and physical mobile/tablet testing remain required before production use.


## Multi-workspace product redesign pass — December 2026
- Student overview now presents the actual project stage and a concise Project Lifeline journey, one next action, evidence-state summary and relevant open milestones.
- Mentor home is review-first. The review dialog exposes project context, evidence, milestone acceptance criteria, attachments and previous review history.
- Mentor review supports a recorded Request changes decision. Evidence stays unverified and the student receives the feedback in the milestone view; a later resubmission clears the previous request state.
- Mentor recommendations show matched expertise reasons rather than an opaque numeric fit score.
- Organizer home shows human follow-up prompts, overdue milestones, pending evidence, unassigned mentor signals and pitch-readiness count. Paused status remains team-declared.
- Business home follows the project-to-partnership sequence and foregrounds public discovery, saved shortlist, requirements and conversations.
- Sidebar navigation was simplified per role while retaining secondary route handlers for contextual navigation.
- All new interactions continue to use the existing delegated action system and browser-local demo state.
- Production authentication, shared multi-user storage, secure persistent uploads, real notifications and external calendar/message integrations remain unimplemented.
