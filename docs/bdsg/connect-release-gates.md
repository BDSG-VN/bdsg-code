# BDSG Code — Connect release readiness (draft, not policy)

The BDSG fork is independent of T3 Tools. Preserve the MIT license, notices, and factual upstream attribution. The production domains, native bundle/package IDs, and deployment-specific account configuration must be BDSG-owned and separately verified. Do not embed upstream production credentials, connect to upstream hosted accounts as BDSG, or distribute upstream release binaries as BDSG.

## Current beta boundary
- Static web client connects directly to explicitly paired user-managed environments.
- No BDSG-provided host execution, shared server session, or live account registration.
- No remote telemetry exporter in the beta; default device telemetry is off. The user-managed host and provider choices remain separate.
- Native BDSG downloads are not listed until built, tested, signed, and actually available.

## Faithful Connect architecture
Retain the upstream MIT relay runtime and contracts (infra/relay and packages/contracts). First test with migrated in-memory PGlite and synthetic identity boundaries. For a live private dev deployment only, configure a separate BDSG identity tenant, verified JWT issuer/audience/template and OAuth PKCE client/redirect origins; BDSG Cloudflare Worker/queues/managed endpoint zone; dedicated PlanetScale PostgreSQL (development-sized, reviewed budget), Hyperdrive with cache disabled, retained encrypted deployment state with own AWS KMS key; APNs/FCM credentials only once native IDs and capability are verified. No production account or payment without authorization.

## Acceptance tests before public cloud release
1. Account A enrolls a disposable desktop host with a verified explicit approval. Web and mobile signed into A discover only that account's device.
2. Separate synthetic account B has zero devices until its own approval; no visibility of A's host, project, threads, tokens, or network routes. Invalid issuer/audience/expired or replayed proof fails.
3. A revokes a device; its subsequent requests and reconnect fail. B stays unaffected; A's local repository is unchanged. No cross-user/provider fallback.
4. A can reauthenticate and intentionally delete its account via a readily discoverable in-app action or direct website completion flow. Google Play must also have a working independent web deletion resource. Verify identity deletion, link/device/push records, active sessions and provisioned managed endpoint credentials; retries and the account-deletion webhook must be idempotent. Any legally required retention requires a separately reviewed disclosure and limit. No local project deletion as an implicit effect of cloud account deletion.
5. Provide exact privacy disclosures and user-facing account deletion information reviewed before account registration. No placeholder account or deletion button. If Sign in with Apple is used, confirm applicable Apple token revocation handling.
6. Test HTTPS, local network permissions, offline host and origin changes in real browser/device clients; ensure clear errors, no hidden fallback, actual native signing/distribution and app-specific policy declarations.

References: upstream v0.1.18 docs/operations/02_connect-setup.md, docs/internals/05_remote.md, docs/internals/06_t3-connect.md, infra/relay/README.md, SECURITY.md, TRADEMARK.md. Apple: https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/. Google Play: https://support.google.com/googleplay/android-developer/answer/13327111.
