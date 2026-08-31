# BTCCE Engine Integration Boundary

## Boundary

- `tools/btcc-engine` is a Git submodule pinned to a reviewed BTCCE commit.
- The subscription site does not compile, execute, or expose the Rust engine through a web route.
- All converter verification remains offline, local-memory, and backtest-only.

## Layout

- Engine source: `tools/btcc-engine` at `57a7c2487fb77e776728b71e5b585a377139a84c`.

## Offline operator workflow

1. Initialize the reviewed engine source.
2. Run only local validation commands from the engine directory:

```powershell
git submodule update --init --recursive
cargo test --offline --workspace
cargo check --offline --workspace
```

3. Treat generated files as local backtest artifacts. Do not upload source, credentials, orders, alerts, or platform connections.

## Prohibited integration paths

- No Next.js API route may spawn the Rust CLI.
- No browser bundle may contain or call the converter.
- No broker, platform, account, webhook, network, alert, or order-routing capability may be added.

## Update procedure

1. Complete and verify the engine change in its own repository.
2. Verify the exact remote engine SHA before changing this submodule pointer.
3. Update the submodule pointer in a dedicated MT5 integration branch.
4. Re-run the engine offline gates and the site lint/build gates before publishing.

## Repeatable offline regression gate

After the reviewed submodule is already present locally, run:

```powershell
.\scripts\verify-offline-regression.ps1
```

The gate verifies the exact engine pin, performs only offline Cargo checks, and runs the site's local lint and production Webpack build. It never fetches Git history, installs dependencies, starts a server, uses credentials, or contacts a broker, platform, account, webhook, or order-routing service.

## Backout
