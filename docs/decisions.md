# Decisions and sources

These are selected design decisions and their evidence, not a record of a deployed service. Provider behavior must be rechecked at the named implementation boundary before activation.

## Keep the personal-host model

Use local `gh`, SSH, filesystem access, and the existing ChatGPT-authenticated Codex runtime. Ordinary repository webhooks supply offline intake without a GitHub App, while a small private synchronization credential connects the host to its durable inbox.

This trades unattended cloud execution for simpler custody and lower operational overhead. Analysis and moderation wait while all hosts are offline, and same-account YOLO execution is explicitly not containment.

## Separate delivery, ownership, and effects

Borrow Moment's distinction between durable messages, acknowledgment, adoption, native execution, and authority. Retain one conversation driver and exact uncertain dispatch state rather than assuming that a mailbox message, timer, or reconnect can seize a thread.

Borrow re:desktop's pure Bend coordinator with thin I/O adapters, plus explicit laws and proof limits. Its cooperative desktop access, heartbeat values, UI, and lease behavior do not become Hermes policy.

Mod-workflow verification supplies a useful pattern for Bend/Lean decision correspondence and a deliberately failing guard mutation. Keep that evidence tied to the checked decisions instead of describing a whole GitHub workflow as mathematically verified.

## Preserve publication and recovery meaning

cfgate.io separates observed metadata, selected immutable inputs, built candidates, and actual publication. Hermes applies the same distinction to a PR head, a tested candidate, release allowance, and the exact published result; it does not reuse website deployment credentials or its production coordinator.

The inherent.design runner keeps accepted cloud work independent from an optional host and retains uncertain completion. Its document execution trust, enterprise identity stack, client grants, signing, and billing machinery are outside this personal maintenance service.

The prose and journey references inform short contextual paragraphs, effect-named actions, retained partial outcomes, and one authoritative home per contract. Playground's commit conventions are a reference for scoped commits, not a quota for this repository.

## Source references

- [Moment integration](https://github.com/inherent-design/moment/blob/main/docs/reference/integration.md) and [storage](https://github.com/inherent-design/moment/blob/main/docs/reference/storage.md): retained messages, adoption, and persistence boundaries.
- [re:desktop development](https://github.com/inherent-design/re-desktop/blob/main/docs/development.md): compiled Bend ownership and distinct host/proof checks.
- [Mod-workflow source](https://github.com/inherent-design/mc-mod-workflows): inspect the selected source revision before copying any helper or relying on a proof-tool pin.
- [cfgate.io architecture](https://github.com/cfgate/cfgate.io/blob/main/docs/architecture.md): guarded publication and deployment identity.
- [inherent.design](https://github.com/inherent-design/inherent.design): optional-host execution and operating practices; private source availability is not assumed for a reader.
- [GitHub repository hooks](https://docs.github.com/en/rest/repos/webhooks): ordinary hooks and separate webhook administration access.
- [GitHub failed deliveries](https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries): no automatic redelivery guarantee.
- [GitHub Dependabot alerts](https://docs.github.com/en/rest/dependabot/alerts): feed-specific access and results.
- [GitHub disruptive comments](https://docs.github.com/en/communities/moderating-comments-and-conversations/managing-disruptive-comments) and [GraphQL mutations](https://docs.github.com/en/graphql/reference/mutations#minimizecomment): collapse semantics and lack of a content-version precondition.
- [Codex authentication](https://developers.openai.com/codex/auth) and [app-server](https://developers.openai.com/codex/app-server): subscription authentication and native thread/turn integration.
- [SQLite-backed Durable Objects](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/) and [alarms](https://developers.cloudflare.com/durable-objects/api/alarms/): transactional durable storage and idempotent wakeup work.
- [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) and [Wrangler](https://developers.cloudflare.com/workers/wrangler/): selected development boundaries, not evidence of a configured deployment.
- [Bend](https://github.com/bendlang/bend) and [Lean](https://github.com/leanprover/lean4): compiler and proof-system sources; see the exact qualification pins in the toolchain manifest.

No sibling source code, credentials, runtime state, private handoff, or existing defect report is incorporated into this repository. Local source identities and private task provenance remain in Moment; the public contracts stand on their own.
