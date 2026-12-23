# BuildBeyond
BuildBeyond is a project continuation and commercialization platform connecting student teams, mentors, organizers and potential business partners.

## Run locally
This repository is a static HTML/CSS/JavaScript prototype. Open `index.html` in a browser or serve the folder with any static file server. No React build step is required.

## Workspaces
- **Student:** overview, project lifecycle, privacy, opportunities, roadmap, Lifeline, evidence, Pitch Room, mentors, passport and Project Control Centre with a milestone board.
- **Mentor:** mentor desk, requests, evidence and pitch reviews, review queue, services and Mentor Review Studio.
- **Organizer:** cohort overview, interventions, impact, eligibility, project statuses, pitch/sale desk, mentor access, reports and Cohort Command Centre.
- **Business:** project discovery, saved projects, matching, requirements, interests/meetings and Partnership Discovery Studio.

## Current product experience

- Student home is centered on Project Lifeline, a primary next action and mentor-verified evidence status.
- Mentor home prioritizes evidence decisions and student requests, with explicit Verify / Request changes review outcomes.
- Organizer home surfaces human follow-up prompts, mentor allocation gaps, overdue work and pitch-readiness status.
- Business home follows Discover → Evaluate → Connect → Pilot → Partnership.
- Sidebar navigation is simplified by role; secondary routes remain available through contextual links.

## Product and design documentation
- [Design system](DESIGN_SYSTEM.md)
- [Workspace inventory and production roadmap](WORKSPACE_INVENTORY.md)
- [Architecture audit](AUDIT_REPORT.md)
- [Deployment notes](DEPLOY_STEPS.txt)

## Prototype boundaries
The demo persists product data in browser localStorage. Role switching is a preview, not authentication. New task-stage changes, discussions, task assignments, session proposals, announcements, notification read states and evidence version metadata are local to the browser. It does not provide shared multi-user state, external calendar events, real messaging, persistent secure file uploads, payments or authenticated GitHub access.

Sample projects, mentor profiles and evidence are illustrative. Mentor verification and organizer endorsement remain separate decisions. Project progress is a transparent weighted index, not a prediction of startup success.

## Checks
GitHub Actions checks JavaScript syntax, static asset wiring, workspace routes and the Student board/notification interaction hooks. Browser, accessibility and mobile regression testing are still required before production use.
