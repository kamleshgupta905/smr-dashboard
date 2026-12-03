# Review status — 2026-12-03

Prepared locally; no production write, deployment, schema migration or live deletion was executed. The saved Git bundle is a code backup, not a fresh production data backup. Hostinger database connection previously failed, and Hostinger browser sign-in was unavailable to the user.

Implemented: vendor checkbox and delete UI errors, user permissions variable scope, complete vendor pagination with non-overlapping background refresh, dashboard analytics refresh, HTTP 200 error-payload rejection, failed project/client/vendor mutation reporting, stale survey metadata, removal of fabricated inventory-sync success and link-generation fallback, removal of automatic Google Sheet writes on login, transactional vendor delete with traffic/payment-history protection and InnoDB prerequisite, verified TLS in Zamplia requests, and TNB configuration preset and setup guide.

Validation: frontend build; AST scan (0 undefined globals); offline API failure regression checks; PHP 8.3 syntax parser. No PHP runtime/MySQL integration verification was available. The database schema and storage engines must be checked against a restored current backup before deployment. Legacy vendor records identified only by numeric row ID are intentionally not deletable through the new delete endpoint.

Outstanding and blocking production deployment: fresh database/files backup and restore verification; reconcile the deployed frontend with this repository; replace shared-token authentication with per-user expiring sessions and enforce server-side permissions; callback signature protocol and atomic repeat-delivery protection; remove fabricated analytics series; TNB adapter using ob-partner-access-key and TNB-confirmed respondent-ID/signing contract. Existing custom client profiles alone cannot activate TNB ingestion. Other legacy helpers still contain fallback responses and require follow-up verification.

The change is a partial remediation for review, not an all-issues-resolved release. Do not merge into main until the production prerequisites and outstanding security work are complete.
