# BuildBeyond workspace inventory and delivery notes

## Architecture

- Static HTML shell: `index.html`.
- Main application and product logic: `app.js` (single-page renderer, seeded demo state, role route map, business rules, modal and delegated interactions).
- Base visual system: `styles.css`.
- Progressive enhancement: `enhancements.js` and `enhancements.css`.
- Product refinement and responsive role-workspace styles: `workspace-polish.css`.
- Browser product data: `buildbeyond_product_v18`.
- Theme preference: `buildbeyond-theme-v2`.
- No React runtime, package manifest, bundler or shared backend. Vercel serves static files from the repository root.

## Primary navigation after redesign

### Student
Overview, Project Lifeline, Evidence Passport, Find mentors, Business opportunities and Pitch Readiness.

### Mentor
Review desk, Student requests, Review history and My services.

### Organizer
Cohort command, Interventions, Project register, Final eligibility, Mentor allocation and Reports.

### Business
Partnership home, Discover projects, Opportunity matching, Saved shortlist, Business requirements and Partnership pipeline.

Contextual links preserve secondary routes for project details, roadmap, privacy, team ownership, pilot planning, validation, project control, pitch access and other existing workflows.

## Product capabilities retained

Role preview, project switching, milestone planning, evidence submission, mentor verification, mentor requests, passport/privacy controls, opt-in business discovery, saved projects, business briefs, pilot and sponsorship proposals, Pitch Room consent/access gates, organizer endorsement, intervention prompts, activity history and CSV export.

## Changes on this branch

- Student overview foregrounds the project journey, current status, one next action, evidence-state summary and a concise open-milestone list.
- Student lifecycle navigation now opens Project Lifeline rather than a duplicate lifecycle dashboard.
- Evidence Passport surfaces review states and mentor change requests with feedback beside the relevant milestone.
- Mentor landing is a focused review desk with evidence awaiting review, student requests and local review history.
- Mentor review dialog includes project context, milestone objective, submitted evidence, available session attachment, previous decisions, a review note and separate Verify / Request changes decisions.
- Request changes keeps the milestone unverified, records mentor feedback and displays it to the student. Resubmitting evidence clears the prior request state.
- Mentor recommendations show expertise overlap and reasons rather than opaque numeric fit scores.
- Organizer Cohort Command Centre prioritizes operational follow-up, overdue milestones, pending evidence, paused projects and missing mentor allocation. Signals are explicitly human-reviewed prompts, not predictive risk scores.
- Business home follows Discover → Evaluate → Connect → Pilot → Partnership and foregrounds opt-in projects, saved shortlist, open briefs and conversations.
- Business project details and shortlist controls are connected to the existing modal and local saved-project state.
- Business matching displays transparent sector, requirement-overlap, evidence and maturity signals; synthetic fit percentages are removed from the user-facing experience.
- Role navigation is reduced to the highest-value destinations; secondary routes remain reachable from contextual actions.
- Added responsive styles for redesigned workspaces, review details, match explanations and accessible focus states.

## Interaction model

- Main route selection is role-specific and rendered through `main()`.
- Most actions use a delegated `data-action` click handler; form state uses delegated change/input handlers.
- Search and notification overlays remain available, including the existing keyboard shortcut and Escape behavior.
- Mutations remain within the existing local state and persistence flow. New controls do not claim external messaging, shared state or real scheduling.

## Prototype-only limitations

- Role switching is a demo preview, not authentication or server-side authorization.
- Announcements, review decisions, assignments, discussions, notifications and partnership records are local to one browser.
- Evidence attachments are session-only; text/version metadata is local.
- No real shared calendar, external invitations, real-time messaging, push/email notifications, secure persistent file storage, payment processing, OAuth or authenticated multi-user access.
- Seeded projects, mentor profiles and evidence are synthetic.
- GitHub lookup is conditional on the Next.js API route; the static demo cannot promise live sync.

## Production architecture roadmap

1. Server-side authentication, organization membership, role/permission model, audit events and tenant isolation.
2. Relational database for users, teams, projects, milestones, evidence metadata, review decisions, cohorts and partnership records.
3. Private object storage, signed upload/download URLs, malware scanning, retention and access logs.
4. Server-backed comments, notifications, invitation lifecycle and real-time updates.
5. OAuth-backed calendar availability and confirmed event creation with time-zone handling.
6. GitHub App/OAuth integration with scoped repository permissions, webhooks and rate-limit handling.
7. Consent-based business document rooms, due-diligence access logs and legal review.
8. Payment provider integration with server-side webhook verification and accounting controls.
9. Structured logs, error monitoring, backups, incident response, privacy controls and accessibility regression.

## Verification status

The source and route/action wiring were inspected through the connected GitHub repository. No workflow run was returned for the latest commit SHA. This is not browser QA: full role-by-role visual, interaction, keyboard, screen-reader and physical-device testing is still required.
