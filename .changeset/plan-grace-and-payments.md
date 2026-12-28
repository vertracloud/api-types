---
"@vertracloud/api-types": patch
---

Plan with a grace period, payment errors and session codes. `APIUserPlan` gains `status` (`UserPlanStatus`: `"active"` or `"grace"`) and `grace_until`; writes refused during the grace period answer 403 `PLAN_IN_GRACE` (`APIPlanInGraceDetails`). New error codes `PAYMENT_PROVIDER_UNAVAILABLE` (503, `APIPaymentProviderUnavailableDetails`), `SESSION_TOKEN_STALE` and `SESSION_REVOKED` (401, dashboard sessions only). `APIOrderQuote` gains the optional `blob_overage`, already included in `total`. `CARD_NOT_ALLOWED_FOR_PLAN` was removed: the API no longer answers it. The errors each billing route can answer are documented.
