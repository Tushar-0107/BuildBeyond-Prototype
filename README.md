# BuildBeyond
BuildBeyond is a post-hackathon project continuation platform connecting student teams, mentors, organizers and potential business partners.

## Run locally
This repository is a static HTML/CSS/JavaScript prototype. Open `index.html` in a browser or serve the folder with any static file server. No React build step is required.

## Workspaces
- **Student:** project overview, workspace centre, lifecycle, privacy, opportunities, roadmap, Lifeline, evidence, Pitch Room, mentors, passport and the Project Control Centre.
- **Mentor:** mentor desk, requests, evidence and pitch reviews, review queue, services and Mentor Review Studio.
- **Organizer:** cohort overview, interventions, impact, eligibility, project statuses, pitch/sale desk, mentor access, reports and Cohort Command Centre.
- **Business:** project discovery, saved projects, matching, requirements, interests/meetings and Partnership Discovery Studio.

## Product and design documentation
- [Design system](DESIGN_SYSTEM.md)
- [Workspace inventory and production roadmap](WORKSPACE_INVENTORY.md)
- [Deployment notes](DEPLOY_STEPS.txt)

## Prototype boundaries
The current demo persists state in browser localStorage. Role switching is a preview, not authentication. New discussion notes, task assignments, session proposals, announcements and evidence version metadata are local to the browser. It does not provide shared multi-user state, external calendar events, real messaging, persistent secure file uploads, payments or authenticated GitHub access.

Sample projects, mentor profiles and evidence are illustrative. Mentor verification and organizer endorsement remain separate decisions. Project progress is a transparent weighted index, not a prediction of startup success.

## Checks
GitHub Actions runs JavaScript syntax checks and verifies static asset wiring and key workspace routes. Browser, accessibility and mobile regression testing are still required before production use.
