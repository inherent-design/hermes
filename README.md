# Hermes

Hermes is a proposed private maintenance inbox for GitHub repositories. It keeps incoming work durable while an execution host is offline, then helps an existing Codex agent triage issues, review dependency updates, investigate security findings, and perform explicitly allowed maintenance.

The project is at the specification stage. There is no running service, installable agent, enrolled repository, or automatic moderation; the repository contains its vision, contracts, and checks for those contracts.

Start with the [vision](docs/vision.md) and [checkpoints](docs/checkpoints.md). The [documentation index](docs/README.md) separates operator expectations, developer contracts, and verification.

## Development direction

The selected stack is pnpm and TypeScript for adapters and checks, Cloudflare Workers and a SQLite-backed Durable Object for the durable inbox, and the existing ChatGPT-authenticated Codex runtime for reasoning. Bend owns domain decisions and effect planning; Lean checks important laws, while TypeScript adapters perform network, storage, filesystem, and process I/O.

Wrangler owns local Worker development and deployment tooling when implementation begins. MCP exposes selected operations to existing agents, and Vite is the selected build tool for a later private interface if one is needed; a separate dashboard is not required for the first usable maintenance loop.

## Work through one useful loop

The intended first task is to enroll one repository, receive a dependency-update event, review it privately, and prepare a tested change in a selected workspace. Editing, committing, pushing, merging, preparing a release, and publishing it have independent allowances; incoming GitHub text cannot grant any of them.

No public conversational replies are posted. Initial moderation may collapse comments matching reviewed spam or phishing rules, with the acknowledged GitHub edit race; deletion and account bans remain manual.

The design uses local `gh`, SSH, and filesystem access rather than a GitHub App or a new OAuth flow. [Architecture](docs/architecture.md) explains the cloud/host split, and [verification](docs/verification.md) distinguishes checked specifications from future integration evidence.
