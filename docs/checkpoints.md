# Checkpoints

Each checkpoint has a usable outcome and an explicit evidence boundary. An implementation dependency supplies a named contract or capability; integration names the components that must work together, and acceptance identifies the observation needed to claim the result.

## Checkpoint 0: specify the system

Review checkpoints 1–5 as one coherent maintenance loop. Define the smallest consistent records, schemas, commands, state transitions, authority, retention, effect ordering, and recovery procedures that make them implementable.

- Inputs: the agreed vision, current upstream APIs, and relevant existing project patterns.
- Output: maintained specifications, validated examples, Bend/Lean decision models, and a scenario-to-boundary acceptance map.
- Gate: no unresolved nominal safety or correctness contradiction; structural checks and selected model/proof checks pass, with runtime unknowns named as later conformance gates.

Repository creation and publication of these specifications do not activate a service. Deployment, credentials, real repository enrollment, native agent dispatch, and external moderation remain outside checkpoint 0.

## Checkpoint 1: mailbox and ownership

Implement a synthetic cloud-to-host-to-result round trip using the agreed record formats and a dedicated conversation route. Establish one driver, atomic mailbox delivery, deduplication, and recovery without GitHub mutations or repository execution.

Integrate the inbox, host bridge, filesystem journal, and native protocol adapter. Prove duplicate delivery, restart, lost acknowledgment, an ambiguous dispatch, and a busy or human-owned conversation; a synthetic acknowledgment is not native dispatch qualification.

## Checkpoint 2: read-only intake

Enroll one repository and add ordinary GitHub hooks, local `gh` hydration, selected security feeds, and useful private reports. Confirm current source identities and visible access gaps before routing a case.

Integrate GitHub, the durable inbox, the host reader, and the report consumer. Prove offline collection, reconnect catch-up, source edits, pagination progress, redelivery recovery, and secret-field exclusion without executing incoming code.

## Checkpoint 3: one real maintenance cycle

Adopt a selected dependency update, prepare changes in the approved workspace, and run the repository's appropriate checks within host resource limits. Return an exact candidate and useful evidence without automatic publication.

Integrate the selected repository, the owning agent, the workspace, and its real test workflow. Prove preservation of dirty work, changed-head refusal, installation-script escalation, meaningful negative cases, and a useful owner handoff when a change cannot safely progress.

## Checkpoint 4: configured effects

Enable the selected commit, push, merge, release-candidate, and publication allowances independently. Bind every effect to its policy, source, exact target, and durable intent rather than trusting a free-text report or an old green branch run.

Integrate local Git, `gh`, repository requirements, and the action journal. Prove current-head checks, policy revocation, partial success, response loss, and readback before retrying an uncertain effect; release acceptance must observe the published candidate and artifacts.

## Checkpoint 5: moderation and routine operation

Activate only reviewed collapse rules for supported comment kinds and exercise normal operating procedures. Preserve the accepted content-edit race, manual deletion/bans, and the prohibition on public conversational replies.

Integrate fresh comment reads, persisted action intent, GraphQL mutation/readback, and private operator reporting. Prove pause, human restoration, deduplication, retention, capacity refusal, host transfer, and recovery; verify that an offline executor leaves moderation queued rather than claiming completion.

## Ordering and selection

Checkpoint 0 supplies the common contracts. Checkpoint 1 supplies delivery and ownership for checkpoint 2; checkpoint 3 uses that read-only intake, and checkpoint 4 adds separately allowed effects.

Moderation shares intake and effect recovery, so checkpoint 5 depends on the relevant parts of 2 and 4, not on completing every possible release adapter. A later private interface can consume the same facts without becoming a prerequisite for the first useful loop.
