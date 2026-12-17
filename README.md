Brian Kinyanjui Gathungu - SCT-253-027/2024 - Backend & Deployment

Live URL: https://campusfix-team-repo.onrender.com

# CampusFix

This repo holds our team work for CampusFix, a small prototype for reporting and tracking campus maintenance issues from the initial report through to a confirmed fix.

## Running and Testing

- Install packages: `npm install`
- Start the app: `npm run start`
- Health check endpoint: `https://campusfix-team-repo.onrender.com/health` (returns `OK` and the current version)
- Run tests: `npm test`
- CI runs automatically on pull requests and pushes to `main` via `.github/workflows/ci.yml`.

## How We Compared Ideas and Built the Baseline

We reviewed our earlier individual designs against a few practical checks: whether the requirements and non-functional needs were covered, whether the build stayed realistic for our timeline, whether we could split work cleanly without stepping on each other, and whether the design stayed clear and consistent.

### Scoring Summary

| Design Area  | My Score (1-5) | Notes                                                                                    |
| :----------- | :------------: | :--------------------------------------------------------------------------------------- |
| Requirements |       4        | Covers core reporting, triage, status updates, and closure with minimal bloat.           |
| Use Cases    |       4        | Main flows and edge cases like invalid input and unauthorized updates are clear.         |
| Architecture |       4        | Simple layered structure that splits easily across team branches without tight coupling. |

### Requirements (`docs/srs.md`)

- **Kept:** Core functional requirements for submitting faults, assigning staff, tracking status changes, and closing resolved tickets, plus basic non-functional checks like response time and validation.
- **Changed:** Dropped overly broad admin analytics and extra notification channels from the initial scope so the first build stays manageable.
- **Why:** Focusing on the core lifecycle keeps the requirements realistic for our semester timeline and easier to test properly.

### Use Cases (`docs/use-cases.md`)

- **Kept:** Submitting a fault report, triaging/prioritizing requests, updating ticket status, and confirming resolution.
- **Changed:** Combined overlapping status-check flows into a single tracking use case and trimmed redundant alternative paths.
- **Why:** Tighter, non-overlapping use cases make sequence diagrams and class responsibilities straightforward to map directly to code.

### Architecture (`docs/architecture.md`)

- **Kept:** A lightweight Node.js layered setup separating routes, service logic, and data handling, with a `/health` endpoint deployed on Render.
- **Changed:** Kept the skeleton simple with a single start command and automated Jest tests instead of splitting into separate microservices.
- **Why:** One repo and one deployment pipeline let everyone run the app locally, avoid complex setup issues, and integrate subsystems smoothly through pull requests.

## My Ownership

| Member                   | Subsystem Owned                           | Use Cases Supported                                           |
| :----------------------- | :---------------------------------------- | :------------------------------------------------------------ |
| Brian Kinyanjui Gathungu | Ticket Lifecycle, Deployment & Repo Setup | Submit Fault Report, Track/Update Ticket Status, Health Check |
