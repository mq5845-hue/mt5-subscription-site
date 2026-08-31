[CmdletBinding()]
param()

$ErrorActionPreference = "Stop"

$siteRoot = Split-Path -Parent $PSScriptRoot
$engineRoot = Join-Path $siteRoot "tools\btcc-engine"
$expectedEngineSha = "57a7c2487fb77e776728b71e5b585a377139a84c"

function Assert-ExternalSuccess {
    param([string]$Step)

    if ($LASTEXITCODE -ne 0) {
        throw "Offline regression gate failed at: $Step (exit code $LASTEXITCODE)"
    }
}

function Invoke-GateStep {
    param(
        [string]$Name,
        [scriptblock]$Command
    )

    Write-Host "[offline-gate] $Name"
    & $Command
    Assert-ExternalSuccess $Name
}

if (-not (Test-Path -LiteralPath $engineRoot)) {
    throw "BTCCE submodule is unavailable at $engineRoot. Initialize the reviewed submodule before running this offline gate."
}

$submoduleStatus = (& git -C $siteRoot submodule status -- tools/btcc-engine).TrimStart()
Assert-ExternalSuccess "read BTCCE submodule status"
if (-not $submoduleStatus.StartsWith($expectedEngineSha)) {
    throw "BTCCE submodule pin mismatch. Expected $expectedEngineSha, got: $submoduleStatus"
}

$engineSha = (& git -C $engineRoot rev-parse HEAD).Trim()
Assert-ExternalSuccess "read BTCCE HEAD"
if ($engineSha -ne $expectedEngineSha) {
    throw "BTCCE checkout mismatch. Expected $expectedEngineSha, got $engineSha"
}

Invoke-GateStep "MT5 diff check" { git -C $siteRoot diff --check }
Invoke-GateStep "BTCCE diff check" { git -C $engineRoot diff --check }
Invoke-GateStep "BTCCE format check" { cargo fmt --manifest-path (Join-Path $engineRoot "Cargo.toml") --all -- --check }
Invoke-GateStep "BTCCE offline workspace tests" { cargo test --manifest-path (Join-Path $engineRoot "Cargo.toml") --offline --workspace }
Invoke-GateStep "BTCCE offline workspace check" { cargo check --manifest-path (Join-Path $engineRoot "Cargo.toml") --offline --workspace }

$eslint = Join-Path $siteRoot "node_modules\.bin\eslint.cmd"
$next = Join-Path $siteRoot "node_modules\next\dist\bin\next"
if (-not (Test-Path -LiteralPath $eslint)) {
    throw "Missing local ESLint executable: $eslint"
}
if (-not (Test-Path -LiteralPath $next)) {
    throw "Missing local Next.js executable: $next"
}

Invoke-GateStep "MT5 lint" { & $eslint $siteRoot }
Invoke-GateStep "MT5 production Webpack build" { node.exe $next build --webpack }

Write-Host "[offline-gate] PASS: pinned engine, offline Rust checks, and MT5 production checks succeeded."
