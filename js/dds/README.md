# DDS: the double-dummy solver

`dds_web_wasm.js` and `dds_web_wasm_bin.js` are the official WebAssembly build of DDS, the
double-dummy solver by Bo Haglund and Soren Hein, copied unchanged from its browser demo at
https://dds-bridge.github.io/dds/ (source: https://github.com/dds-bridge/dds, branch `develop`,
commit b845e19, 2026-12-18).

DDS is licensed under the Apache License 2.0; see `LICENSE` in this folder.

The build uses WebAssembly threads, so the page must be cross-origin isolated: `vercel.json`
sends the `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` headers. The app loads
these files only when the Hand Analyzer is used (`js/dds.js`).
