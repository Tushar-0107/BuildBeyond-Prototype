# BuildBeyond workspace inventory and delivery notes
## Existing architecture
- Static HTML shell: `index.html`.
- Main application and business logic: `app.js` (single-page renderer, delegated actions, modal forms, seeded demo state).
- Base visual system: `styles.css`.
- Progressive enhancement layer: `enhancements.js` and `enhancements.css`.
- Browser persistence: localStorage key `buildbeyond_product_v18`.
- Current data model includes projects, milestones, mentor requests, feedback, pitch eligibility, business briefs, saved projects, pilot/sponsorship proposals, handovers, security events and activity records.

## Existing workspace routes
### Student
Overview, Workspace Centre, Project lifecycle, Privacy & access, Business opportunities, Roadmap, Lifeline assistant, Evidence & progress, Pitch Room, Mentors and Project details/passport.
### Mentor
Workspace Centre, Mentor desk, Student requests, Evidence & pitch review, Evidence review queue and My services.
### Organizer
Workspace Centre, Cohort overview, Intervention queue, Impact & validation, Final eligibility, Project statuses, Pitch & sale desk, Mentor access and Revenue & reports.
### Business
Workspace Centre, Discover projects, Saved projects, Smart matching, Post requirements and Interests & meetings.

## Added in this branch
- Student Project Control Centre: task owner assignments, milestone discussion notes, deadline overview, evidence description version history and links to settings/consent/pitch readiness.
- Mentor Review Studio: evidence review queue, local session proposals and review history.
- Organizer Cohort Command Centre: cohort-level operational indicators, local announcements, project comparison and CSV export shortcut.
- Business Partnership Discovery Studio: up-to-three public project comparison, saved shortlist and partnership pipeline overview.
- Evidence submission descriptions now append a local version-history record; mentor verification appends a distinct review-history record.
- Design documentation for Editorial Blue × Midnight Workshop.
- Schema-safe additive defaults: new workspace data is initialized only when missing; existing localStorage projects and records are retained.

## Existing capabilities preserved
- Role preview switching, project switching, progress calculation, milestones, evidence submission and mentor verification, mentor requests, project passport/privacy, business discovery and filters, saved projects, business briefs, pilot and sponsorship proposals, Pitch Room gating, organizer endorsement, intervention prompts, activity, CSV export and browser-local persistence.

## Prototype-only limitations
- Role switching is a demo preview, not authentication or server-side authorization.
- All new assignments, discussions, review history, announcements, session proposals and comparison selections are local to one browser.
- No real shared calendar, external invitations, real-time messaging, push/email notifications, secure persistent file storage, payment processing, OAuth or authenticated multi-user access.
- Evidence attachment preview is session-only in the current application; the added history stores text/version metadata, not file bytes.
- Existing seeded people, project records and sample evidence are synthetic. Do not present them as verified real-world participants or outcomes.
- Existing GitHub repository lookup is conditional on the Next.js API route; the static demo cannot promise live sync.

## Production architecture roadmap
1. **Identity and access:** server-side authentication, organization membership, role/permission model, audit events and tenant isolation.
2. **Data:** relational database for users, teams, projects, milestones, evidence metadata, review decisions, cohort programmes and partnership records.
3. **Evidence storage:** private object storage, signed upload/download URLs, malware scanning, retention and access logs.
4. **Collaboration:** server-backed comments, notifications, invitation lifecycle and real-time updates.
5. **Calendar:** OAuth-backed calendar availability and confirmed event creation, with explicit time-zone handling.
6. **GitHub:** OAuth App/GitHub App, scoped repository permissions, webhook or scheduled sync, rate-limit handling and clear attribution.
7. **Business partnerships:** consent/authorization workflow, confidential document rooms, due-diligence access logs and legal review.
8. **Payments:** provider-hosted checkout, server-side webhook verification, refunds/tax/accounting controls; never store card details in the client.
9. **Observability and operations:** structured logs, error monitoring, backups, incident response, privacy policy, data export/deletion and accessibility testing.

## Verification status
- Source-level wiring and route checks are performed for the new additions.
- A CI workflow runs JavaScript syntax checks and checks required static asset references.
- Full browser visual QA, mobile device testing and end-to-end regression remain required before describing this release as production-ready.
