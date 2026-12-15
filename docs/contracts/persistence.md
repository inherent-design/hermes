# Persistence and effects

Hermes retains accepted work and enough evidence to resume it without guessing what ran. Cloud transactions, local filesystem durability, native turns, and GitHub mutations are separate boundaries; no cross-system transaction or provider fencing is claimed.

## Identity and authority

Repository IDs are positive decimal strings, object IDs retain their provider type, and assignment/effect/command IDs are opaque UUIDs. Source observations bind normalized content digests, update metadata, and PR base/head commits where relevant; timestamps do not determine ownership or order.

A trusted operator admits repository policy and local routes. Incoming content and model reports cannot enroll repositories, change policy, choose executables, or grant a push/release allowance, even if the webhook signature or bot identity is valid.

Canonical digests use SHA-256 over the specified UTF-8 bytes. JSON command identity uses RFC 8785 canonicalization, rejects unsupported/non-finite values, and excludes transport timestamps; source digests identify the normalized source envelope, not an arbitrary excerpt claimed to be a complete diff.

Hash the RFC 8785 form of `SourceCapture` after excluding `sourceObservationId`, which is its assigned observation identity rather than content. Preserve provider text exactly after JSON decoding, normalize an absent/null GitHub body to an empty string only in the body field, order PR files by their decoded path, and sort security identifiers/locations; head/base identities and coverage are checked alongside that digest, not inferred from it.

Source captures are host-local task data, not retained raw webhook bodies. They bind repository/object identity and typed conversation, PR, or allowlisted security fields; missing patches, omitted files, truncation, or unreadable pages make coverage partial, and file paths are validated before any local file access.

## Storage and transactions

One workspace Durable Object stores policy, delivery receipts, cases/source observations, assignments/reports, effects/outcomes, and repair cursors. Use unique constraints for delivery ID, command ID, and semantic assignment key, plus optimistic record revisions; relational constraints are required in addition to JSON validation.

Receipt insertion, capacity reservation, case revision, pending work, and desired wakeup state commit together. Network/model I/O occurs outside the transaction, and its result is accepted only against the relevant current revision; a scheduled repair checks retained wakeup state after an interrupted alarm update.

Local journals retain complete mail, ownership, dispatch, and effect records before the next action. Never erase the cloud case when deleting an acknowledged local delivery; local-only results are synchronized before their spool entry is retired.

## Work lifecycle

Cases retain current source and reports; assignments track one attempt to inspect or act on that source. Source or policy changes supersede pending assignments, while confirmed historical results remain attributable and unknown effects remain unresolved obligations.

An initial event creates an `awaiting-source` case rather than inventing a digest for content it did not retain. Host hydration supplies a validated `SourceUpdate`; current equal observations coalesce, changed observations advance identity, and a case awaiting refresh admits no new effect even when an older source is retained for evidence.

| Transition | Required guard | Retained result |
| --- | --- | --- |
| Awaiting source → pending case | Current adapter observation and matching case revision | Selected source identity and explicit completeness. |
| Pending case → claimed assignment | Enrolled scope, current source/policy, active host/route, capacity | Stable claim and exclusive execution owner. |
| Claimed → adopted | Matching mailbox delivery and exact driver | Adoption acknowledgment, without implying a native turn ran. |
| Adopted → dispatching | Durable native slot and request identity; no existing unresolved turn | Dispatch intent before native I/O. |
| Dispatching → running | Exact returned/inspected native turn | Thread and turn receipt. |
| Dispatching/running → outcome-unknown | Completion cannot be established | Retained slot; no automatic redispatch. |
| Running → completed | Terminal native result plus source-bound report | Report and exact tested candidate, where present. |
| Pending/claimed/adopted → superseded | Source, route, policy, or enrollment invalidated | Old evidence retained, new work considered separately. |

Cancellation closes new work and requests native cancellation where supported. It is not a transition to completed, not proof of rollback, and not permission to release a slot whose turn is still uncertain.

## Effect ordering

Domain logic returns an effect plan only when current policy, exact source, driver ownership, checks, and durable intent are established. The plan contains a typed target; the adapter cannot replace it with a free-text shell command or silently reinterpret a refused operation.

Before an effect, persist its `EffectIntent` in cloud and the local journal, including command ID, assignment, source/policy, expected target state, and exact candidate. Recheck admission immediately before I/O; inability to reach the authority pauses new effects, while readback of an existing uncertain action remains permitted for recovery.

After I/O, retain a confirmed, failed-before-effect, or unknown `EffectOutcome`. A timeout, process crash, lost response, or inability to persist a returned result is unknown until target readback establishes otherwise; never repeat creation because a local completion marker is missing.

Outcomes are attributable observations on the retained effect, guarded by its observed revision. Unknown may become confirmed through readback, but an old unknown/failure cannot replace confirmed evidence; contradictory observations require inspection instead of last-write-wins settlement.

Pushes bind the exact commit/ref and expected remote state, with no implicit force push. Merges bind the current PR head/base and required checks; release publication binds an immutable verified candidate and exact artifacts, and neither tag movement nor branch success substitutes for those bindings.

Require provider/native compare-and-swap where the selected operation supports it and refuse non-fast-forward replacement. Other administrators can still race unversioned checks or alter remote state; readback records a mismatch or uncertainty instead of claiming that an application-side lock fenced GitHub.

Comment collapsing binds the current comment, body digest, rule, and classifier, with a fresh read and subsequent readback. GitHub provides no content-version precondition for that mutation, so the acknowledged edit race remains; a confirmed human restoration suppresses automatic recollapse for that rule/source observation.

## Capacity and retention

The schema requires explicit limits, so example values are reviewable starting policy rather than supported-capacity claims. Initial examples allow one job, a 1 MiB webhook body, 2 MiB source read, 64 KiB report, 1,000 pending cases, and an 8 GiB host free-space floor; task-specific admission also reserves estimated scratch and recovery space before installs or builds.

Bound response pages, files, subprocess output, attempts, elapsed work, and stored bytes. Persist pagination/repair position so an exhausted budget resumes after completed work rather than repeatedly paying for page one, and prioritize security without starving outstanding effects or stop controls.

Delivery receipts and resolved routine reports may expire under explicit retention policy, but compact replay tombstones outlive the provider replay window. Pending work, unknown effects, local unsynchronized results, policy identities supporting retained actions, and manual-restoration suppressions are not age-pruned; capacity pressure pauses/refuses work rather than discarding them.

## Recovery and compatibility

A restarted host inspects retained native slots and unsynchronized effects before accepting more work. PID liveness, process age, a disconnected socket, or lease expiry alone does not establish that an external request or model turn failed.

Only one host is active initially. Transfer requires an explicit pause and ownership handoff, with unresolved work reconciled or carried as a hold; split-brain hosts cannot both claim an assignment, and cooperative ownership does not fence arbitrary same-account GitHub commands.

`DriverTransfer` binds the observed driver revision, old/new host IDs, and a settlement digest over the inspected native/effect journal. The receiver checks pause and actual settlement before replacing ownership; a caller-supplied digest, expired credential, or absent host is not by itself that evidence.

Schema readers reject unknown versions without resetting state. Deploy compatible readers before activating new writers, retain schema/policy identity with old records, and block rollback that would discard or reinterpret outstanding obligations.
