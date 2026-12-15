# Documentation

Hermes specifications describe the intended system. They are implementation inputs, not evidence that a service has been deployed or that an external effect has occurred.

## Purpose and use

- [Vision](vision.md): who the system serves, its useful outcomes, and its limits.
- [Checkpoints](checkpoints.md): the delivery sequence and acceptance boundaries.
- [Operating model](operations.md): enrollment, normal work, pause, recovery, and credential responsibilities.

## Developer contracts

- [Architecture](architecture.md): component boundaries, stack, and source ownership.
- [Protocol](contracts/protocol.md): HTTP, host delivery, mailbox, MCP, and diagnostics.
- [Persistence and effects](contracts/persistence.md): identities, state transitions, transactions, and uncertain writes.
- [Schemas](contracts/schema.md): serialized contracts and structural versus semantic validation.
- [Domain and proof](contracts/domain.md): Bend decisions, Lean laws, and adapter obligations.

## Evidence and readiness

- [Verification](verification.md): required scenarios, executed checks, and remaining limits.
- [Decisions and sources](decisions.md): selected tradeoffs, related projects, and upstream evidence.

Personal task continuation belongs in Moment. The repository owns maintained behavior and verification contracts, rather than another copy of the private task queue.
