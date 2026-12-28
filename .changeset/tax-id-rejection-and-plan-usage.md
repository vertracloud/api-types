---
"@vertracloud/api-types": patch
---

`APIBillingDetails` gains `tax_id_rejection` (`APIBillingTaxIdRejection`): the CPF or CNPJ refused by the tax authority, when it has to be corrected by and whether the applications and databases were stopped; `null` otherwise. New error codes `BILLING_TAX_ID_REJECTED` (400 on orders, 403 on applications and databases, `APIBillingTaxIdRejectedDetails`) and `PLAN_BELOW_USAGE` (400 on orders, `APIPlanBelowUsageDetails`).
