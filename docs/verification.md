# Verification

Checkpoint 0 checks the coherence of the specification and selected decision models. It does not establish a working Worker, mailbox bridge, MCP server, Codex dispatch, GitHub mutation, release, or moderation service.

## Run the specification checks

From the repository root, install the locked development dependencies without lifecycle scripts. Select separately prepared proof tools matching [toolchain.json](spec/toolchain.json); these are executable paths, not credentials, and the commands do not install or upgrade global tools.

```sh
pnpm install --frozen-lockfile --ignore-scripts
BEND_BIN=/absolute/path/to/bend LEAN_BIN=/absolute/path/to/lean pnpm check
```

`pnpm check` runs formatting without hard-wrapping Markdown prose, TypeScript checks, schema/example and local-link tests, and the Bend/Lean specification gate. The model is compiled from a copied source snapshot in an owned temporary directory that is removed when the check settles.

The schema tests cover every public root definition, unknown fields/versions, typed targets, missing/null distinctions, and meaningful negative inputs. The proof gate checks Bend's kernel verdict, Lean theorem audits, exhaustive correspondence for the selected Boolean decisions, and rejection of a deliberately inverted uncertain-effect guard.

## Required integration evidence

Each scenario names its actual boundary and oracle. A fixture or proof result cannot substitute for a source-producing adapter, and a successful API readback cannot substitute for a successful application request or a running connector where those are relevant to a repository's own acceptance.

| Scenario | Checkpoint and boundary | Required observation |
| --- | --- | --- |
| Complete mailbox round trip | 1; real local filesystem and cloud store | One accepted assignment and result survive restart, with exact acknowledgment. |
| Duplicate delivery or lost acknowledgment | 1; inbox, journal, native adapter | One assignment and at most one native dispatch; replay returns the retained result. |
| Human-owned/busy conversation | 1; actual Codex protocol and TUI | No unsolicited turn, overwritten draft, or implicit driver takeover. |
| Dispatch response lost | 1; native protocol and retained slot | Correlate the exact running/terminal turn, or retain uncertainty without redispatch. |
| Abrupt host termination | 1; filesystem/process boundary | Retained slot and unsynchronized work remain inspectable; no age-based theft. |
| Missing or invalid mandatory capability | 1; handshake | Execution refused; optional wakeup/UI support can disable without altering state. |
| Invalid signature, foreign repository, or oversized body | 2; native Worker ingress | No admitted case or model call; useful refusal with no stored credential values. |
| Multi-byte source/report exceeds byte budget | 2; actual ingress and persistence adapters | Refuse over-budget bytes even when JSON Schema character limits pass. |
| Duplicate/out-of-order webhook | 2; GitHub and durable transaction | Coalesced current case, no repeated expensive work or stale-source regression. |
| Host offline and reconnecting | 2; hosted inbox and local bridge | Accepted work survives, then catches up with persisted page position. |
| Failed delivery/backfill budget exhausted | 2; actual delivery/state APIs | Resume after completed work; report gaps beyond provider history. |
| Inaccessible/disabled security feed | 2; local `gh` | Visible coverage gap distinct from a completed empty query. |
| Secret-scanning payload | 2; projection, logs, storage, prompts | Identifiers/locations retained; secret values excluded from each downstream surface. |
| PR edit/new head during review | 2–3; source reader and report store | Old evidence remains attributable but cannot approve the new source. |
| Dirty workspace and unrelated edits | 3; real Git/worktree | Existing work preserved; no reset, accidental inclusion, or implicit branch switch. |
| Install-script/workflow/native-binary change | 3; intake and execution | Escalate before execution under the selected review policy. |
| Resource shortage or long repository checks | 3; host admission and runner | Useful wait/refusal, retained progress, no global purge or duplicate build. |
| Each independent effect allowance | 4; actual policy and Git/`gh` adapters | Edit, commit, push, merge, prepare, and publish do not grant each other. |
| Policy/enrollment revocation | 4; authority and in-flight effect | New effects stop; running/unknown work is reconciled rather than declared undone. |
| Remote success, then local write failure | 4; provider plus journal | Original intent recovered by exact target readback, without duplicate creation. |
| Changed remote ref or PR base/head | 4; native Git/GitHub | Refuse stale candidate; no implicit force push or branch-level green substitution. |
| Exact release candidate and artifacts | 4; real release adapter | Published commit/tag/assets match the verified candidate and separate allowance. |
| Reviewed spam/phishing rule | 5; fresh read and GraphQL | Correct supported comment collapsed, result read back, no public reply. |
| Human restoration and later redelivery | 5; moderation journal | Do not repeatedly recollapse the same rule/source edition. |
| Comment edit race | 5; real provider semantics | Document the acknowledged limit, preserve evidence, and reconcile ambiguous results. |
| Pause, transfer, capacity, and retention | 5; joined operating workflow | No new work after pause, explicit owner handoff, no age-pruning of unresolved obligations. |
| Schema upgrade and rollback | 5; actual persisted records | Compatible readers/writers preserve unknown outcomes and supporting policy identities. |

## Evidence interpretation

The checkpoint-0 bootstrap was checked with Node 26, pnpm 12, Bend 2.0.40, and Lean 4.34.0. Formatting and TypeScript checks pass; the contract suite covers 22 public root definitions, and the proof gate checks 11 Bend laws, 9 Lean theorem audits, 280 corresponding decision vectors, and rejection of an inverted replay guard.

An initial strict schema compilation exposed conditional required fields that were not declared in their own subschema. Those declarations were corrected without relaxing validation; the remaining integration scenarios above are future acceptance work, not skipped successful tests.

Formatting, types, schema fixtures, and model proofs are separate observations. Keep the tested source identities, commands, tool versions, failed checks, corrections, and execution limits with the current task evidence; do not turn a count or confidence score into acceptance.

The public first-use path is reconstructed from README through vision, checkpoints, architecture, and the owning contracts. It is a source-informed editorial assessment, not a blind user study or an executed setup journey.

Future implementation acceptance needs risk-based unit coverage, real-boundary integration tests, and complete user/operator workflows, including pause, edits, revocation, restart, deletion, upgrade, rollback, and retirement. Existing check results remain attributable to the snapshot and scope they exercised.
