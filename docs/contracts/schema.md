# Serialized contracts

[hermes.schema.json](hermes.schema.json) is the authoritative JSON Schema 2020-12 definition of proposed records and requests. Its `$defs` are shared by fixtures, HTTP/mailbox validation, and future generated TypeScript/MCP types; handwritten parallel public shapes are not another authority.

Each record has `schemaVersion: 1` and a discriminating `kind`. Unknown fields and versions are rejected, repository IDs stay decimal strings, UUIDs remain opaque, SHA-256 digests use lowercase `sha256:` encoding, Git commits use full lowercase SHA identities, and timestamps are RFC 3339 UTC.

## Record responsibilities

`Policy` contains explicit enrollment, route ID, task/event selection, independent effect modes, push destinations, rules, and limits. It contains no credentials or local route paths, and an operator policy update is separate from editing an incoming branch.

`Event` is a projected receipt, and `Case` holds the selected current source. `Assignment` binds a case revision, source observation, policy, host, route, and task; `NativeSlot` and `MailboxEntry` retain local execution ownership and delivery without becoming new cloud authorities.

`SourceCapture` contains the host's normalized conversation, PR, or allowlisted security input. `ReadResponse` pairs it with case metadata when available; the source digest and coverage checks prevent a bodyless cloud receipt or incomplete diff from becoming an apparently complete review.

`Report` retains findings, completeness, evidence, check results, and an optional exact candidate. `EffectIntent` binds a typed target before I/O, and `EffectOutcome` retains the original intent digest with confirmed, failed-before-effect, or unknown state.

Request definitions cover claim, acknowledgment, policy update, pause, read, and handshake. `Receipt`, `SyncPage`, and `Problem` supply shared machine/human facts; diagnostics are structured independently of their display wording.

`DriverTransfer` records an explicit operator handoff after settlement. It carries no new credential or native access grant, and the receiver validates its evidence against current ownership before accepting it.

`SourceUpdate` supplies an adapter observation before adoption. An `awaiting-source` case may omit source entirely; other case states require it, and the transition layer refuses claims/effects on stale or missing source rather than manufacturing an observation from the webhook payload hash.

## Presence and limits

Optional fields are omitted rather than represented as empty strings. Explicit `null` is allowed only for an absent remote branch baseline and an exhausted continuation cursor; it is not a general fallback for unknown state.

Schema lengths count characters. Boundary adapters additionally enforce UTF-8 byte limits, record/report limits, pagination limits, and available capacity before parsing or storing data; a large multi-byte string must not bypass byte admission.

Check names, media types, tags, and Git refs are data passed through fixed adapters, never shell fragments. Git references additionally require native `git check-ref-format`; the schema's lexical prefix does not prove full Git validity.

## Semantic validation

JSON validation establishes shape, not truth or authority. The transition layer must check current enrollment, expected revisions, admitted host/route, exact source/policy, selected task, command identity, target correspondence, and independent effect allowance.

- Claim request fields must match the current case and trusted local route.
- A report belongs to the named assignment/source/policy; partial or unavailable coverage cannot justify an unqualified safe-to-publish conclusion.
- A running native slot requires a turn ID, but a turn ID alone does not establish sole ownership or terminal completion.
- A push target must match the permitted ref and exact candidate; release allowance never follows automatically from push allowance.
- A collapse target must be a supported comment with a selected reviewed rule and fresh source read.
- An outcome must name the retained intent and its exact target; confirmed state needs actual readback evidence.

The schema intentionally cannot inspect `gh`, a native turn, a filesystem, or a GitHub policy. [Verification](../verification.md) maps those obligations to their actual execution layer.

## Compatibility and generated outputs

Readers refuse unknown schema versions and preserve stored bytes for inspection. Introduce compatible readers before enabling a changed writer, and never drop an unresolved effect because a deployment uses older code.

Types and MCP definitions should be generated or mechanically checked against these definitions when their real adapters exist. Checkpoint 0 validates representative records and negative mutations; it does not ship generated client bindings or a pretend running API.
