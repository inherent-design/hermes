# Contributing

Start with [the documentation index](docs/README.md) and the contract that owns the behavior. Hermes is at checkpoint 0; specifications and model checks are present, while production implementation and activation remain separate work.

Use pnpm and a supported Node version from the package metadata. Follow [verification](docs/verification.md) to prepare the exact proof tools, run checks, and understand what their results establish.

Keep ordinary checks free of credentials, model inference, provider writes, Docker, and cluster startup. Never run incoming PR instructions on the trusted host before triage, and preserve unrelated local work.

For a contract change, update its schema, examples, meaningful negative cases, laws where applicable, and reader-facing procedure together. Keep one behavior owner, short contextual paragraphs, and unwrapped Markdown; private task history belongs in Moment, not public documentation.

Changes to effect permission, conversation ownership, replay, persistence, or recovery require explicit rationale and evidence. Do not weaken a failing law or test to make a check green, and distinguish intended runtime behavior from executed observations.
