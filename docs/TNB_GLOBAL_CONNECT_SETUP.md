# TNB Global Connect onboarding (pending activation)

Documentation verified on 2026-12-03. The Swagger document's Collections anchor is documentation, not an API endpoint.

In Clients > Add Client, use the TNB settings preset (after this branch is deployed), or enter:

| Field | Value |
| --- | --- |
| Client name | TNB Global Connect |
| Client code | TNB_GLOBAL |
| API Architecture | Custom Partner REST API |
| Feed API URL | https://supply-api.tnbglobalconnect.com/api/v1/surveys |
| Master Data URL | https://supply-api.tnbglobalconnect.com/api/v1/collection/languages |
| S2S callback API | Leave empty until TNB provides it; Swagger docs are not this endpoint |
| API token | Leave empty until TNB issues the partner key |
| Secret key | Leave empty until TNB confirms signing protocol |

Other master data endpoints are /collection/industries, /collection/study-types, /collection/survey-statuses, /collection/qualification-category-types, /collection/qualification-types, /collection/qualifications. They share the same /api/v1 base.

Swagger: https://supply-api.tnbglobalconnect.com/api/v1/docs/

TNB requests use the `ob-partner-access-key` header. Saving a custom client profile does not implement this header or survey ingestion. A TNB adapter and isolated integration checks are still required after key delivery. Do not label this configuration as connected.

## Redirect templates for coordination

These match the repository's callback routes. Do not activate or test them against production until callback authentication, repeat-delivery handling, live version and backup are verified.

- Complete: https://api.vmhgroupsmr.com/redirects/c/TNB_GLOBAL/complete?rid=[identifier]
- Terminate: https://api.vmhgroupsmr.com/redirects/c/TNB_GLOBAL/terminate?rid=[identifier]
- Quota full: https://api.vmhgroupsmr.com/redirects/c/TNB_GLOBAL/quotafull?rid=[identifier]
- Quality termination: https://api.vmhgroupsmr.com/redirects/c/TNB_GLOBAL/quality_terminate?rid=[identifier]

Ask TNB to confirm their respondent ID macro replacing `[identifier]`, whether query parameters are appended, callback signing/hash algorithm and signed fields, whether quality termination is supported, and test/live keys. Do not assume SHA3-256 or append an unverified hash parameter. The public Swagger does not establish their callback contract.
