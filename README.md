# Onuros Blockchain Explorer & Web Suite (`onuros-explorer`)

> **Next-Generation Zero-Knowledge L1 Blockchain Explorer, In-Browser Shielded Web Wallet & WebAssembly Engine**

[![License](https://img.shields.io/badge/license-MIT%2FApache--2.0-blue.svg)](LICENSE)
[![Live Explorer](https://img.shields.io/badge/live-explorer.onuros.com-cyan.svg)](https://explorer.onuros.com)
[![WebAssembly](https://img.shields.io/badge/engine-WASM%20BLAKE3-brightgreen.svg)]()

---

## Directory Structure

```
onuros-explorer/
├── crates/
│   ├── mayo-core        # Post-quantum MAYO-3 signatures
│   ├── onuros-protocol  # Notes, nullifiers & BIP 157 compact filters
│   └── onuros-wasm      # WebAssembly compute engine (BLAKE3 & MAYO-3 in browser)
├── web/
│   ├── index.html       # Single-page web explorer, wallet, downloads & API docs
│   ├── miner-worker.js  # Dedicated background WebWorker mining thread
│   └── wormhole_wasm.wasm # Compiled WebAssembly binary (324 KB)
```

---

## Features

* **Real-Time WebSocket Feed:** Displays live 5-second blocks, STARK proof verification status, and transaction throughput.
* **Non-Custodial Shielded Web Wallet:** Complete client-side wallet running in WebAssembly. Generates post-quantum MAYO-3 addresses (`ONRS_...`) and encrypts vaults with AES-256-GCM via the Web Crypto API.
* **One-Click In-Browser PoW Miner:** Mine directly in the browser tab using WebAssembly BLAKE3 compute and earn 50 ONRS block rewards.
* **Oblivious Filter Balance Sync:** Tests 32-byte BIP 157/158 compact filters locally with zero query leakage to nodes.
* **Official Downloads Center:** Direct 1-click downloads for Desktop Wallet, CLI Miner, and Node Daemons.
* **Developer & Exchange Integration Guide:** Complete JSON-RPC reference and deposit workflow documentation.

---

## Building the WebAssembly Engine

```bash
cargo build --target wasm32-unknown-unknown --release -p onuros-wasm
cp target/wasm32-unknown-unknown/release/onuros_wasm.wasm web/wormhole_wasm.wasm
```

---

## Running Locally

You can serve the `web/` directory with any static file server:

```bash
# Python 3
cd web
python -m http.server 8080
```

Visit `http://localhost:8080` in your web browser.

---

## License

Dual-licensed under MIT or Apache-2.0.
