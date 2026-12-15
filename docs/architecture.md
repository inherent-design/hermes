# Architecture

Hermes connects a durable cloud inbox to an optional execution host. The cloud accepts selected events and retains work; the host uses existing GitHub and Codex access to inspect it and carry out allowed tasks.

## Components and ownership

The Worker verifies bounded webhook input and authenticates host requests. One SQLite-backed Durable Object coordinates one operator workspace, including its enrolled repositories, cases, assignments, policy, and effect journal; it is not one global object for unrelated operators or an object per comment.

The host bridge opens an outbound connection and synchronizes complete records to a private filesystem mailbox. It owns native-protocol transport, local routes, processes, Git, `gh`, and unsynchronized outcomes; it does not discover another agent's conversation and assume control.

Bend owns normalized domain transitions, eligibility, supersession, driver ownership, and effect plans. The same source is intended to compile to JavaScript for both Worker and host, while adapters supply observations and perform the explicitly returned I/O requests.

Lean checks selected laws and a correspondence model. Neither proof system establishes that a signature was verified, a filesystem write became durable, a provider request ran, or an agent followed instructions; those claims require adapter and integration evidence.

## Selected tooling

Use pnpm for dependency and script ownership, TypeScript for I/O adapters, and Wrangler for local Worker development, binding types, packaging, and eventual deployment. A Vite-based private interface may consume the same records later; the first useful loop needs an inbox and readable reports, not a new dashboard.

MCP is an optional local adapter over the mailbox and report contracts, not another queue or a substitute for Codex's conversation protocol. The native app-server remains the conversation boundary, using the existing ChatGPT login; no per-event SDK process, new model API key, or implicit paid fallback is selected.

Lockfiles pin reproducible builds. Runtime admission should normally accept tested compatible patches/minors within the selected API family, with a capability handshake; mandatory safety capabilities fail closed, and optional presentation integrations may disable gracefully.

Proof compilers are exact qualification inputs because their syntax, emitted ABI, and proof behavior matter. Existing verified tools can be selected through `BEND_BIN` and `LEAN_BIN`; the repository never installs or upgrades them as a side effect of an ordinary check.

## Event and execution flow

```mermaid
flowchart TB
    G[GitHub repository event] --> W[Worker verifies signature and enrollment]
    W --> D[Durable inbox: receipt, case, assignment]
    D --> N[Wakeup notice over outbound host connection]
    N --> M[Local filesystem mailbox]
    M --> C[One owning maintenance conversation]
    C --> R[Private report and exact candidate]
    R --> D
    R --> E[Current policy and durable effect intent]
    E --> A[Local Git or gh adapter]
    A --> O[Observed outcome or explicit uncertainty]
    O --> D
```

Webhooks carry signals and untrusted content, not action permission. The local reader hydrates selected current GitHub objects, refuses redirects and arbitrary linked downloads, and binds its report to the observed source and PR head.

## Durability and availability

The cloud is authoritative for accepted cases, current policy, assignment ownership, and synchronized effects/results. Local journals own unsynchronized execution evidence; a socket, in-memory promise, or unread message is not the authoritative queue.

While the host is offline, intake continues within configured capacity. During a cloud outage, already admitted local inspection or tests may finish and their results remain queued, but new claims and new effects wait for reconnection and current policy.

Do not create a second persistence system in Moment. Use its admitted interfaces to retain selected findings or handoffs with references, while Hermes owns its operational queue and the native runtime owns actual threads, turns, and goals.

The [persistence contract](contracts/persistence.md) owns transaction and recovery details. [Operations](operations.md) owns the operator's procedure; preview isolation, credential custody, and activation remain explicit implementation gates.
