# Domain decisions and proof

Bend owns the domain core and effect plans, and Lean checks selected laws about them. TypeScript adapters perform clocks, signatures, storage, files, processes, native protocol, Git, and `gh` I/O, then return typed observations to the core.

The core does not issue raw network or filesystem calls. It decides whether a transition is admitted and which typed action may follow, so provider success, absence, denial, unavailable observation, and unknown completion remain explicit inputs rather than exceptions silently converted into success.

## Domain interface

The intended interface is a deterministic transition over current state, a validated command, and admitted observations. It returns either a structured refusal or the next state, required journal writes, and typed effect requests; state/journal persistence precedes entering an external-effect boundary.

Keep external identifiers, policy normalization, source comparison, supersession, ownership, and effect-target selection in that one core. Do not copy a Bend decision into a JavaScript `if` because it is convenient for a Worker, CLI, or MCP consumer; adapters validate syntax and supply evidence, not alternate policy.

The checkpoint-0 [Bend model](../spec/MODEL.bend) checks three decisions: native dispatch admission, new effect admission, and explicit driver transfer. It is an executable specification outside production paths, not the full state machine or a shipped runtime module.

## Laws and correspondence

[LAWS.bend](../spec/LAWS.bend) declares important invariants, and [PROOF.bend](../spec/PROOF.bend) supplies their implementations. [Hermes.lean](../spec/Hermes.lean) checks corresponding propositions and emits decision vectors; the verifier compares them with the compiled Bend model over every Boolean input combination for the selected functions.

| Decision | Required property | Adapter evidence still needed |
| --- | --- | --- |
| Dispatch | Pause, wrong ownership, or unresolved native outcome prevents another dispatch. | Actual driver identity, durable slot, native turn correlation, and takeover behavior. |
| New effect | Current scope/source/policy, allowance, checks, durable intent, and no prior entry are all required. | Fresh reads, real persistence, complete checks, target binding, and provider readback. |
| Transfer | Pause and settled native/effect outcomes precede ownership transfer. | Real cancellation/terminal state, synchronized journals, and the exact next owner. |

The comparison is finite correspondence for these decisions, not a theorem about arbitrary applications or side effects. Future state-machine and adapter changes require new relevant laws and real-boundary tests, rather than treating the current gate as universal verification.

## Toolchain and output

The [toolchain manifest](../spec/toolchain.json) pins proof compilers as qualification inputs. Use existing verified binaries through `BEND_BIN` and `LEAN_BIN`, or prepare the exact upstream releases separately; an ordinary check neither downloads a toolchain nor requests credentials.

Compile a frozen copy of model inputs to a temporary JavaScript module and verify input identities before accepting its output. Keep emitted code and proof intermediates outside tracked source; future runtime modules need a source/toolchain/ABI manifest and a stale-output check before either host or Worker imports them.

The Bend gate must reject a deliberately inverted uncertain-effect guard, and the Lean gate rejects warnings, `sorry`, or extra axioms in the specification. Schema examples and cross-language vectors supplement these checks; they do not replace proof-kernel, filesystem, native-protocol, or provider conformance evidence.
