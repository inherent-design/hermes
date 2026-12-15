# Operating model

The intended operator experience is to enroll a repository, select allowed work, and receive useful private outcomes. These procedures specify future behavior; checkpoint 0 supplies no enrollment, daemon, deployment, or moderation command.

## Prepare one host

Use an existing authenticated `gh`, working SSH access for selected remotes, and the existing ChatGPT-authenticated Codex runtime. Keep one dedicated maintenance conversation and one active bridge driver; a project TUI can accept a referenced handoff without surrendering its current work.

Select a trusted local route that maps a route ID to the repository/worktree and native conversation. Incoming records may name an admitted route ID, but may not supply a filesystem path, executable, app-server address, or shell command.

## Enroll a repository

An explicit operator action resolves the repository's immutable GitHub ID and verifies current local access. It saves the selected event classes, security feeds, route, effect allowances, and resource limits, then creates or updates only the webhook recorded as owned by this Hermes workspace.

Hook administration and security-feed access are separate capabilities. Missing scope, a disabled feature, and an empty successful query produce distinct results; enrollment must not widen a token automatically or alter existing release/documentation hooks.

No GitHub App is required. The cloud retains a webhook verification secret and a private host-sync credential; the host retains `gh`, SSH, and Codex authentication, without copying those credentials into Worker storage.

Use the established mise/SOPS process where private custody is required. Because this repository is public, keep activation ciphertext and recovery material in an explicitly private owner store, document consumers and rotation, and never copy a sibling's application or deployment keys; provider login, runtime tokens, and MCP authentication are separate connections.

## Review normal work

An incoming event creates or updates a case, and the host reads its current GitHub source before adoption. Routine repeated events coalesce; a new PR head supersedes an unfinished review rather than inheriting its green result.

For a dependency update, inspect provenance, the full available diff, lockfiles, patches/overrides, installation behavior, and release notes. Registry changes, install scripts, native binaries, workflows, credential handling, and incomplete source are reasons for a narrower review or an owner decision before execution.

For a security finding, establish affected runtime/build/dev usage, exploit prerequisites, credible exploitation, and a feasible fix or mitigation. Record why the case is fixed, prepared, deferred upstream, not affected, accepted as risk, or awaiting evidence; do not dismiss a GitHub alert merely to quiet the local inbox.

An agent may recommend accepting risk, but a report does not constitute the owner's acceptance or expand release permission. Preserve the supporting owner decision where acceptance matters, or return the case for review with a concrete revisit trigger.

Secret-scanning feeds can contain credential values. Project only identifiers, categories, locations, and useful status before persistence or prompting, and keep security reports private; collapsing a comment is not secret redaction.

## Apply allowed changes

Use the selected worktree and preserve unrelated edits. Resource admission precedes installs and builds, and an agent may finish only the effects allowed by the current repository policy.

Commit, push, merge, release preparation, and publication are independent allowances. A release candidate binds exact commits, artifacts, check results, and required source observations; changing any of those requires fresh acceptance rather than reusing a branch-level green status.

The effect journal is written before a provider or Git mutation. If its result is uncertain, inspect the actual target and reconcile the original action; do not generate a new action ID and repeat it to obtain a clean success.

## Pause and take over

Pausing closes new assignment and effect admission. It does not prove a running process stopped, revoke credentials, undo a confirmed effect, or settle an uncertain native turn.

To take over, pause the bridge, inspect its exact thread/turn and active effects, and settle or retain their uncertainty before changing the driver. An idle timer or disconnected socket does not transfer ownership, and only an explicit handoff changes the active execution host.

## Moderate narrowly

Initial activation may collapse supported comments matching reviewed spam/phishing rules. It posts no conversational reply, never deletes content or bans accounts, and preserves the owner's acknowledged race between the final source read and GitHub's unversioned mutation.

Reread before mutation, record the rule and content evidence, then read back the result. Record a human restoration as a suppression for that rule/source edition; avoid repeatedly undoing an owner's moderation decision.

## Recover and retire

On reconnect, synchronize retained outcomes before claiming new work, inspect unknown native/provider effects, and continue persisted pagination. Reconcile selected repository state and available failed webhook deliveries; do not assume GitHub automatically retries or promises indefinite delivery history.

To retire the host, pause it, reconcile running/unknown work, synchronize results, and explicitly release its driver assignment before revoking its sync credential. To remove a repository, disable its intake/effects, settle or retain cleanup obligations, and remove only its recorded Hermes hook; recovery evidence outlives removal.

Worker code rollback does not roll back Durable Object data. Use compatible readers/writers and an explicit schema upgrade plan, preserving unknown outcomes and archived policy identities; inability to read current state blocks effects rather than silently resetting it.
