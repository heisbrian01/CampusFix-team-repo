Brian Kinyanjui Gathungu - SCT-253-027/2024 - Facilities management and maintenance workflow
Jacob Chomba - Project integration and request management
Stanley Hervertz - Request lifecycle and documentation
Lynn - Application structure and reporting

Live URL: https://campusfix-team-repo.onrender.com

# CampusFix

This repo holds our team work for CampusFix, a prototype for reporting and tracking campus maintenance issues from the initial report through to a confirmed fix.

## Team Members
| Member | Responsibility |
| :--- | :--- |
| Jacob Chomba | Project integration and request management |
| Stanley Hervertz | Request lifecycle and documentation |
| Lynn | Application structure and reporting |
| Brian Gathungu | Facilities management and maintenance workflow |

## Running and Testing
- Install packages: `npm install`
- Start the app: `npm run start`
- Health check endpoint: `https://campusfix-team-repo.onrender.com/health` (returns `OK` and the current version)
- Run tests: `npm test`
- CI runs automatically on pull requests and pushes to `main` via `.github/workflows/ci.yml`.

## How We Compared Ideas and Built the Baseline
We reviewed our earlier individual designs against a few practical checks: whether the requirements and non-functional needs were covered, whether the build stayed realistic for our timeline, whether we could split work cleanly without stepping on each other, and whether the design stayed clear and consistent.

### Scoring Summary
| Member | Requirements (1-5) | Use Cases (1-5) | Architecture (1-5) | Notes |
| :--- | :---: | :---: | :---: | :--- |
| Brian Gathungu | 4 | 4 | 4 | Clear workflow and deployment setup; minimal bloat. |
| Jacob Chomba | 4 | 4 | 4 | Strong integration flow across request modules. |
| Stanley Hervertz | 4 | 4 | 4 | Well-documented lifecycle states and edge cases. |
| Lynn | 4 | 4 | 4 | Clean application layout and reporting structure. |

### Requirements (`docs/srs.md`)
- **Kept:** Core functional requirements for submitting faults, assigning staff, tracking status changes, and closing resolved tickets, plus basic non-functional checks like response time and validation.
- **Changed:** Dropped overly broad admin analytics and extra notification channels from the initial scope so the first build stays manageable.
- **Why:** Focusing on the core lifecycle keeps the requirements realistic for our semester timeline and easier to test properly.

### Use Cases (`docs/use-cases.md`)
- **Kept:** Submitting a fault report, triaging/prioritizing requests, updating ticket status, confirming resolution, and viewing maintenance reports.
- **Changed:** Combined overlapping status-check flows into a single tracking use case and trimmed redundant alternative paths.
- **Why:** Tighter, non-overlapping use cases make sequence diagrams and class responsibilities straightforward to map directly to code.

### Architecture (`docs/architecture.md`)
- **Kept:** A lightweight Node.js layered setup separating routes, service logic, and data handling, with a `/health` endpoint deployed on Render.
- **Changed:** Kept the skeleton simple with a single start command and automated Jest tests instead of splitting into separate microservices.
- **Why:** One repo and one deployment pipeline let everyone run the app locally, avoid complex setup issues, and integrate subsystems smoothly through pull requests.

## Subsystem Ownership
| Member | Subsystem Owned | Use Cases Supported |
| :--- | :--- | :--- |
| Jacob Chomba | Project integration and request management | Create Request, Integrate Subsystems |
| Stanley Hervertz | Request lifecycle and documentation | Update Request Status, Close Request |
| Lynn | Application structure and reporting | View Fault Reports, Generate Summary |
| Brian Gathungu | Facilities management and maintenance workflow | Submit Fault Report, Triage & Assign Maintenance, Health Check |
