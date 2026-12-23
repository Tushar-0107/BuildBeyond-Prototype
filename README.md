# BuildBeyond

BuildBeyond helps student teams continue promising hackathon projects into validated prototypes, pilots and partnerships. It connects students, mentors, organizers and businesses through evidence-led workflows.

## Run locally

This repository is a static HTML/CSS/JavaScript prototype. Open `index.html` in a browser or serve the repository folder with a static file server. There is no React build step.

## Role workspaces

- **Student:** Project Lifeline overview, Evidence Passport, mentor discovery, business opportunities and Pitch Readiness.
- **Mentor:** review desk, student requests, evidence decisions, review history and mentor services.
- **Organizer:** Cohort Command Centre, intervention prompts, project register, final eligibility, mentor allocation and reporting.
- **Business:** partnership home, project marketplace, explainable matching, saved shortlist, requirements and partnership pipeline.

Secondary project, privacy, roadmap, lifecycle, research, pilot, ownership and access-management routes remain available through contextual actions and existing route handlers.

## Product principles

- **Project Lifeline:** make the current stage, blocker and next useful action clear.
- **Evidence Passport:** distinguish student-submitted evidence from mentor-verified outcomes.
- **Mentor matching:** show expertise reasons instead of opaque match percentages.
- **Opportunity matching:** explain sector and requirement signals; do not present a fabricated compatibility score.
- **Pitch Readiness:** keep student completion, mentor technical approval, organizer endorsement and team publication consent as separate gates.

## Product and design documentation

- [Design system](DESIGN_SYSTEM.md)
- [Workspace inventory and production roadmap](WORKSPACE_INVENTORY.md)
- [Architecture and UX audit](AUDIT_REPORT.md)
- [Deployment notes](DEPLOY_STEPS.txt)

## Prototype boundaries

The demo persists product state in browser localStorage using `buildbeyond_product_v18`; theme preference uses `buildbeyond-theme-v2`. Role switching is a preview, not authentication. Local review history, announcements, partnership conversations and notification states are not shared multi-user data. Evidence attachments are browser-session previews, not persistent secure uploads. No real calendar events, external messages, payments or authenticated GitHub sync are created by the static demo.

Sample projects, mentor profiles and evidence are illustrative. A mentor verification and organizer endorsement are separate human decisions. The weighted progress index is a transparent activity indicator, not a prediction of project success.

## Verification

The branch was source-reviewed and the changed UI wiring was checked against the existing route map and delegated action handlers. Automated GitHub Actions runs were not returned for the latest commits. Browser visual QA, end-to-end role journeys, keyboard-only testing, screen-reader testing and real mobile/tablet regression remain required before production use.
