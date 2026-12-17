My component:
Ticket Lifecycle, Deployment, and Repository Setup

What it does:
My part handles the core flow of a maintenance ticket from the moment a fault is reported through to status updates and closure. I also set up the initial Node.js server skeleton, the `/health` check endpoint, the Render deployment pipeline, and the GitHub branch protection rules on `main`.

Requirements it satisfies:
- Allows students and staff to report campus faults with clear validation on inputs.
- Tracks ticket status from open to in progress to resolved.
- Exposes a live `/health` endpoint returning `OK` and the current version so we can verify uptime after every deploy.
- Enforces automated testing through CI on pull requests before anything merges to `main`.

Classes and modules involved:
- `src/server.js` (Express server entry point and `/health` route)
- `TicketModel` (holds ticket fields like id, title, priority, and status)
- `TicketValidator` (checks incoming fault report data before saving)
- `TicketWorkflow` (manages priority scoring and allowed status transitions)
- `tests/health.test.js` (automated Jest check for the health endpoint)

Interfaces I offer to other members:
- `GET /health` returning `{ status: "OK", version: "1.0.0" }` for deployment and uptime checks.
- Validation and workflow helper functions that other modules can call when creating or updating tickets.
- Shared repository workflow (CI checks and PR rules on `main`) that keeps everyone's code working together.

Interfaces I rely on from other members:
- Route/controller handlers and frontend forms sending clean ticket payloads into my validation and workflow logic.
- Data storage or repository modules from teammates to persist tickets once validated.
- Peer code reviews on my pull requests before merging into `main`.

Design decisions I made, and what they cost:
- Keeping the backend in a single Node.js service with Express and Jest made local setup and Render deployment fast and simple for everyone, though it means we will need to organize routes and services cleanly as more features are added.
- Strict status transition rules prevent invalid updates like jumping straight to closed or skipping states, at the cost of a little extra logic when handling edge cases or reopening tickets.
- Enforcing branch protection and CI checks on `main` protects the live deployment from breaking, even though it slows down quick edits since every change needs a branch and pull request.
