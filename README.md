# Onuros Explorer — Experimental Read-Only Web Suite

> **SECURITY STATUS: INFORMATIONAL ONLY — NOT AN INDEPENDENT LIGHT CLIENT OR PRODUCTION WALLET.**

This repository contains the browser explorer UI, a legacy web-wallet interface, and WebAssembly source components. The bundled WASM verifier binary has been removed because the previous binary did not implement genuine checkpoint or innocence-proof verification. The browser miner is disabled until a validated block-template and proof-verification pipeline exists.

## Current status

- Explorer pages display data obtained from the configured node/API. They do not independently establish consensus finality.
- Checkpoint verification is disabled until a sound recursive STARK/FRI verifier exists and is independently reviewed.
- Innocence/privacy-pool proof verification is disabled; no complete production relation or verifier is available.
- Browser mining is disabled; no production template protocol or secure reward-submission path is available.
- The web wallet is experimental and must not be used to secure real funds.
- The source WASM crate is not sufficient by itself: a reproducible, reviewed binary must be built and verified before it can be served.
- BIP157/158-style privacy claims are not established by the current code and must not be advertised as implemented.

## Build

The source crate can be built for review with:

```bash
cargo fmt --all -- --check
cargo test --workspace --locked
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo build --target wasm32-unknown-unknown --release -p onuros-wasm
```

Do not copy or deploy a newly built WASM binary until its source, verifier semantics, public inputs, and build provenance have been independently reviewed. The UI intentionally refuses to load an unverified binary.

## Release gates

1. Complete transaction-validity and checkpoint proof relations.
2. Independent proof verification, including recursive child-proof verification.
3. Canonical consensus and validated block admission.
4. Privacy-preserving wallet scanning with client-side verification.
5. Signed, reproducible WASM build and deployment hash verification.
6. XSS/CSP review and independent web security testing.

## License

Dual-licensed under MIT or Apache-2.0.
