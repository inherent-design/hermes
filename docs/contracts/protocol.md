# Protocol

This contract defines intended application boundaries, not installed endpoints. Serialized records use [the schema](hermes.schema.json), while [persistence](persistence.md) defines cross-record checks that a JSON parser cannot establish.

## Request handling

Accept only bounded UTF-8 JSON with `schemaVersion: 1`, reject unknown fields and unsupported versions, and validate before interpreting IDs or constructing API paths. IDs and timestamps use the schema's shared definitions; missing, explicit `null`, and empty strings are not interchangeable.

Use TLS for remote host access, a private bearer header for host synchronization, and constant-time HMAC verification over the original webhook bytes. Never put credentials in URLs, logs, prompts, diagnostics, or mailbox records, and never follow a redirect with credentials.

| Surface | Caller and request | Result and effect |
| --- | --- | --- |
| `POST /hooks/github` | Signed GitHub bytes; enrolled repository/event | `202` only after durable receipt/work insertion, `204` for explicitly ignored input. |
| `GET /v1/sync?after=<cursor>&limit=<n>` | Authenticated host; opaque cursor, 1–100 rows | `SyncPage`; a stable page with records and a continuation cursor. |
| `GET /v1/connect` | Authenticated host; WebSocket upgrade | Wakeup hints only; reconnect always reads `/v1/sync`. |
| `POST /v1/hello` | `Hello` | Capability admission before claims; missing mandatory support refuses execution. |
| `GET /v1/cases/:id` | Authenticated host; enrolled case ID | `Case` metadata; source bodies are hydrated by the host. |
| `POST /v1/cases/:id/source` | Adapter-produced `SourceUpdate` | Source-bound case revision after current GitHub hydration; no agent inference needed. |
| `POST /v1/assignments/claim` | `ClaimRequest` | `Assignment`; exact retry returns the original claim snapshot. |
| `POST /v1/assignments/:id/ack` | `AckRequest` | Updated assignment; delivery/adoption evidence, not effect permission. |
| `POST /v1/assignments/:id/report` | `Report` | Retained report receipt; source and assignment identity checked. |
| `POST /v1/effects` | `EffectIntent` | Retained intent and admission receipt; no provider call in this request. |
| `POST /v1/effects/:id/outcome` | `EffectOutcome` | Retained result after target/intent matching. |
| `POST /v1/policy` | Operator-selected `PolicyUpdate` | Compare-and-swap policy update; invalidate pending old-policy effects. |
| `POST /v1/pause` | `PauseRequest` | Close/open admission for the selected workspace or repository. |
| `POST /v1/driver/transfer` | Operator-selected `DriverTransfer` | Transfer the paused workspace's driver after verified settlement. |

The initial private credential represents one operator and one registered host, not a new role hierarchy. Manual policy and driver changes use the operator interface; agent MCP tools do not expose them, though same-account YOLO access is not a hard security boundary.

Mutation requests carry a stable command ID and expected revision. An exact retry returns the original recorded response without reapplying a transition; reusing the command ID with different canonical input returns `IDENTITY_CONFLICT`.

An original response is historical acknowledgment, not a fresh authorization snapshot. Refresh current source, policy, and ownership before adopting work or entering an effect, even when the original claim response is successfully replayed.

Expected revisions name the addressed case, assignment, policy, pause control, or effect aggregate, not a guessed timestamp. Creation uses the documented zero baseline where allowed; subsequent writes require the observed revision, and a stale outcome cannot overwrite a confirmed effect.

URL assignment/effect IDs must match the body, and the current repository policy must admit the target. The server does not accept arbitrary download URLs, commands, paths, recipient addresses, or model-selected effect types.

## Webhook projection

Verify `X-Hub-Signature-256`, validate the selected event/action and payload repository ID, then project an `Event`. `X-GitHub-Delivery` identifies transport delivery but is not itself signed, so semantic work also deduplicates by repository, object, source observation, task, and policy.

Persist delivery ID plus payload digest, source reference, and pending work atomically before acknowledgment. A duplicate delivery with different bytes is a conflict; an oversized or full-queue refusal is visible and is not reported as accepted.

Subscribe to selected issue/PR/comment and available security events only. Raw payloads, attachments, repository archives, credential values, and arbitrary linked content do not enter the durable queue; security-field projection occurs before any persistence or model input.

## Mailbox and native driver

The local mailbox uses `MailboxEntry`, with a complete assignment and a delivery ID. Private local routes map its route ID to a known worktree and conversation; cloud records never choose a process or filesystem location.

Publish a complete record with a temporary file, flush it, atomically rename within the same filesystem, and flush the parent where supported. Serialize writers and refuse symlink/path escape; atomic replacement is not a no-clobber ownership claim, so claims require exclusive creation and exact retained owner identity.

The bridge persists a `NativeSlot` before starting or resuming work. It is the sole driver for the selected thread, records the exact dispatch request identity and returned turn ID, and retains `outcome-unknown` if native completion cannot be established.

Qualify `initialize`, selected-thread read/resume, turn start, streamed terminal observations, and interruption against the installed app-server protocol. A missing turn-correlation or recovery capability prevents dispatch; do not start another app-server, share a writable authentication database, or silently substitute a second client for the selected route.

MCP and TUI handoffs do not automatically adopt the work. Human drafts, active turns, and paused conversations remain untouched; reconnecting or requesting cancellation does not establish that a previous turn stopped.

## MCP surface

The initial tools are `hermes_inbox` for a private bounded page, `hermes_read` for one case, `hermes_adopt` for an explicit claim, and `hermes_report` for a result. Their schemas derive from `SyncPage`, `ReadRequest`/`ReadResponse`, `ClaimRequest`, and `Report`; tool descriptions explain whether an operation merely reads, claims, or saves.

`hermes_read` hydrates current source through local `gh` and returns a bounded `SourceCapture` only when its source binding is established. Cloud case metadata is not the body or diff itself; unavailable source stays unavailable, and edited or deleted material received while the host was offline cannot be reconstructed from a receipt.

The host submits a `SourceUpdate` before a claim can be admitted. A case without hydrated source is `awaiting-source`; identical digest/head/base/update/coverage observations preserve the existing source identity, while a changed edition advances the case and supersedes old work.

MCP exposes no arbitrary shell runner, policy editor, or generic provider mutation. Tools consume the same state and diagnostics as the host CLI, keep JSON stdout clean, and do not independently start a model turn or seize another conversation.

## Errors and compatibility

Errors return `Problem`, with a stable code, request ID, useful message, retry guidance, and known effect state. Expected refusals retain structured facts; a human-readable message never controls replay.

Use `INVALID_INPUT` for shape/domain errors, `UNAUTHENTICATED` for missing/invalid connection credentials, `NOT_ENROLLED` for unavailable repository scope, and `REVISION_CONFLICT` for stale state. `SOURCE_CHANGED`, `POLICY_CHANGED`, `DRIVER_BUSY`, `CAPACITY_EXCEEDED`, `ACCESS_UNAVAILABLE`, `UNSUPPORTED_CAPABILITY`, and `OUTCOME_UNKNOWN` preserve their distinct next actions.

Use HTTP 400, 401, 403, 409, 413, 429, and 503 as appropriate, with `Retry-After` only when a retry time is known. An uncertain write returns inspection guidance, not an automatic new-key retry; inaccessible or private GitHub `404` is not proof that the source was deleted.

Handshake records include supported schema versions and mandatory native capabilities. Optional notification/UI integration may disable when unavailable; missing ownership, source binding, journal, or recovery capability prevents execution.
