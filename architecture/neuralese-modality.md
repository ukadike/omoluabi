# Neuralese as an Omoluabi communication modality (v0.1)

**Status:** working, controlled browser experiment; device and production integration planned.

Omoluabi is a communication instrument for independent reporters and content creators. Its field modes are intended to make documentation easier without switching between separate tools. Neuralese adds an experimental machine-signal mode next to text, photographs, audio, video and sensor observations. This is independent of the [ongoing Neuralese investigation](../neuralese/).

Here, Neuralese is a working research term for learned numeric representations exchanged between compatible, instrumented software agents. It is not a claim that every AI model speaks a single natural or secret language. The distinction between a raw signal and an evidence-supported interpretation is central.

## Communication contract

| Function | First release | Planned integration |
|---|---|---|
| Receive | Two local toy agents exchange a learned two-number vector. | Explicit authorized adapters for compatible models; shape, encoding, model/version and session metadata. No interception or assumed access to hidden states. |
| Preserve | A private, inspectable JSON record with raw values, seed, provenance and tests. | Immutable source artifact, checksum, capture timestamp and confidence, local encrypted storage, consent and risk. |
| Interpret | Receiver classification compared with known synthetic input; intact, removed and swapped-vector controls. | Model-specific interpretation hypotheses, reproducible controls, independent validation, explicit unknowns. |
| Make accessible | Text equivalents, keyboard-operated native controls, labeled tables and status messages. | Nonvisual and motor-accessible field navigation, optional audio/haptic summaries; human evaluation. |
| Release | Explicit approval of exact synthetic record, local JSON export only. | Separate consent and editorial approval; authorized compatible destination, audited transmission, withdrawal/retention policy. Never autonomous publication. |

The existing observation pipeline still governs real evidence: assign observation ID, source, consent, risk, accessible metadata, then human review. A machine signal is an artifact, not inherently a claim. Consent to capture is not consent to forward or publish. The [companion experimental schema](../schemas/machine-signal.schema.json) is separate from the stable universal media schema until compatibility is validated.

## The first test

A sender sees one of four synthetic observation classes. Its trainable encoder maps each category into a bounded two-dimensional numerical vector. A trainable receiver takes that vector, not the category, and estimates a class using a softmax classifier. Both are optimized together using cross-entropy and gradient descent. The test checks the known training classes only; it is not independent or held-out evaluation. Removing all values should reduce classification to the same guess; substituting the next class's vector should change the receiver's predicted class. All outcomes are preserved even when the model fails. Scores are model scores, not verified meanings or source credibility.

Run with `node neuralese/module/test.mjs` from the repository root. [Open the browser laboratory](../neuralese/module/). The demo uses no real source data, external model, dependencies, credentials or runtime network calls. It does not persist records without download. Serve over HTTP for browser ES modules (for example, `python3 -m http.server` at the repository root).

## Field implementation sequence

1. Define adapter contracts for a versioned compatible agent pair and record provenance; explicitly authorize access.
2. Prototype on the web engine before measuring memory, compute, energy and latency on the actual device. Keep ordinary capture usable without this experimental mode.
3. Attach machine signals as linked private evidence, with review and accessibility controls. No automatic interpretation, source disclosure or public transmission.
4. Test with independent reporters and disabled users, held-out tasks, model-version changes, perturbations and failure cases. Evaluate usefulness, not just classification accuracy.
5. Only release through separately reviewed destinations after consent, risk, accessibility, and human editorial gates are enforced.

## Research context

- [Translating Neuralese (2017)](https://aclanthology.org/P17-1022/): research on interpretation of learned neural-agent communication.
- [Omoluabi Neuralese investigation](../neuralese/): ongoing evidence review, visual encoding explorations, and teaching work.

The term and the underlying research predate this project; Omoluabi's design contribution is the proposed integration into a governed, accessible field communication instrument.
