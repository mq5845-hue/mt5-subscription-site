# Offline Capsule Entitlements Phase 1

Additive Supabase entitlement model for enterprise Owner/Admin/Member roles, subscription seat limits, opaque offline installations, seven-day signed authorization leases, and append-only revocations.

The public site stores entitlement metadata only: no source code, prompts, private LLM keys, conversion output, or logs. BTCCE remains local Docker, backtest-only, with no broker, account, order, webhook, or realtime-data integration. Lease signing is server-side; private signing keys never enter Supabase.

RLS permits active tenant members to read their tenant metadata and Owner/Admin to manage it. Live Supabase and native Docker validation remain separate evidence from local static and site checks.
