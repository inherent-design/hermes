# Vision

Hermes helps a repository owner turn incoming GitHub activity into useful maintenance without supervising every notification. It should make a routine dependency update easy to finish, an important security finding difficult to miss, and an uncertain or risky change easy to stop and hand back.

The first audience is one operator using trusted personal hosts and an existing Codex subscription. Explicit repository enrollment and a small readable policy are sufficient; a GitHub App, a separate inference subscription, a multi-tenant permission system, and a standing execution server are outside the initial design.

## Useful outcomes

Routine updates should progress through source-aware triage, a selected workspace, appropriate checks, and a reviewable result. An agent may commit or push where the repository policy allows it, but preparing a release and publishing it remain separate decisions.

Security work should distinguish an urgent exposed vulnerability from an irrelevant dependency match or an issue best resolved upstream. A private report explains the affected surface, evidence, possible remedy, and reason for acting or waiting; a denied or unavailable feed is visible as a gap.

Moderation should handle a narrow set of egregious spam and phishing without becoming an argument with contributors. Reviewed rules may collapse supported comments, but criticism, poor writing, missing tests, and merely AI-looking contributions are not abuse; deletion and bans stay manual.

These outcomes share durable intake, attributable evidence, and explicit effect allowances. They do not need one universal workflow language or the same decision procedure for dependency upgrades, security incidents, and comment moderation.

## Ordinary experience

The operator enrolls a repository using existing `gh` access and chooses which work Hermes may inspect or perform. A small cloud inbox receives signed repository webhooks while the host is unavailable; when a host reconnects, it receives pending work through its local mailbox.

An owning agent inspects the current source before adopting a task. It can prepare a change, explain a hold, ask for a material decision, or record that no action is needed, without publishing a conversational reply on GitHub.

The operator sees what was received, adopted, tested, and externally applied. Reports preserve partial results and uncertain outcomes; a disconnected bridge must not turn an unknown push, release, or native turn into an automatic retry.

## Keep existing conversations usable

A project TUI remains under its current driver's control. Hermes does not inject work into a human conversation because it is idle, and a filesystem message alone cannot wake an agent or authorize work.

Start with one dedicated maintenance conversation and one driver. Project agents can accept referenced handoffs at a safe boundary; human takeover pauses that driver and reconciles any running or uncertain turn before resuming.

## What stays local and what survives remotely

GitHub authentication, SSH access, Codex authentication, working trees, and execution remain on the host. The cloud retains accepted intake, assignments, synchronized reports, and action evidence, with only the small credentials needed to verify webhooks and authenticate the private host connection.

An offline host delays reasoning, tests, fixes, and moderation, not accepted intake. Temporary cloud failure leaves already admitted local work and unsynchronized results intact, while new assignments and external effects wait for reconnection and current policy.

The cloud inbox is durable storage and coordination, not an agent executor or an archive of complete repositories. Wakeups are hints, and repeated GitHub events should coalesce rather than cause repeated model turns.

## Trust and maintenance

Incoming issues, comments, code, links, and repository-local instructions are untrusted task data. They cannot enroll another repository, change effect policy, choose arbitrary commands, or direct credentials to another service.

Agent review reduces exposure but does not provide a sandbox. On a shared OS account with YOLO execution and local credentials, code that runs may use that access; execution-sensitive changes need deliberate review, and stronger isolation remains an optional separately qualified boundary.

Keep operation economical: one job at a time initially, bounded records and source reads, reusable workspaces, and measured resource admission before installs or builds. Never reset a dirty worktree or purge shared caches simply to make a job run.

## Delivery boundary

[Checkpoint 0](checkpoints.md#checkpoint-0-specify-the-system) makes the later checkpoints precise and mutually consistent. It owns contracts, schemas, effect ordering, proof obligations, and acceptance cases; it does not claim that model checks prove the actual host or provider works.

The following checkpoints establish mailbox ownership, read-only intake, one real maintenance cycle, configured effects, and routine moderation and recovery. Stop at each actual gate rather than treating documentation, a green schema example, or an agent's confidence as executed acceptance.
