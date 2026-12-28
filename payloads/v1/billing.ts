import type { ISODateString } from "../../v1";

/** Postal address used for billing. `country` is a two-letter ISO code (`"BR"`). */
export interface APIBillingAddress {
	/** Street name. */
	line1: string;
	/** Street number; `"S/N"` when there is none. Required in Brazil. */
	number: string | null;
	/** Complement, for example `"Apt 2"`. */
	line2: string | null;
	/** Neighborhood (bairro). Required in Brazil. */
	district: string | null;
	city: string;
	/** Seven-digit IBGE city code. Required in Brazil. */
	city_code: string | null;
	/** Two-letter state code in Brazil (`"CE"`); free text elsewhere. */
	state: string | null;
	postal_code: string | null;
	country: string;
}

/** Brazilian tax document kind. */
export type BillingTaxIdType = "cpf" | "cnpj";
export const BillingTaxIdType = {
	CPF: "cpf",
	CNPJ: "cnpj",
} as const;

/** Tax document as returned by the API: never the full number. */
export interface APIBillingTaxId {
	type: BillingTaxIdType;
	/** Masked, for example `"CPF ••• 47"`. */
	masked: string;
}

/**
 * Billing details of the logged-in account, used on receipts, invoices and fraud checks.
 * An order needs them complete (`complete: true`), otherwise `POST /v1/orders` fails with `BILLING_DETAILS_INCOMPLETE`.
 */
export interface APIBillingDetails {
	name: string | null;
	address: APIBillingAddress | null;
	/** Optional. E.164, for example `"+5585999990000"`. */
	phone: string | null;
	tax_id: APIBillingTaxId | null;
	/** `true` when every field required to issue the service invoice is filled (in Brazil, including the tax document). */
	complete: boolean;
	/** Present while the tax authority refuses the CPF or CNPJ of a service invoice of the account; `null` otherwise. */
	tax_id_rejection: APIBillingTaxIdRejection | null;
}

/**
 * The tax authority did not find the CPF or CNPJ of the account, so the service invoice of a payment could not be issued.
 * Saving a valid document with `PUT /v1/users/me/billing` issues the invoice. Until then the account is read-only: new orders, renewals and changes to applications and databases fail with `BILLING_TAX_ID_REJECTED`.
 */
export interface APIBillingTaxIdRejection {
	rejected_at: ISODateString;
	/** After this moment the applications and databases are stopped until the document is corrected. Nothing is deleted. */
	resolve_by: ISODateString;
	/** `true` once the applications and databases were stopped. */
	resources_stopped: boolean;
}

/** The `details` of the `BILLING_TAX_ID_REJECTED` error. */
export type APIBillingTaxIdRejectedDetails = Pick<APIBillingTaxIdRejection, "resolve_by">;

/** Saved card of the logged-in account. Dashboard session only. */
export interface APIBillingCard {
	id: string;
	/** Card brand as reported by the card network, for example `"visa"` or `"mastercard"`. */
	brand: string;
	last4: string;
	exp_month: number;
	exp_year: number;
	/** The plan renews automatically on the default card. */
	is_default: boolean;
	created_at: ISODateString;
}

/** Automatic renewal of the paid plan on the default card. Dashboard session only. */
export interface APIBillingRenewal {
	/** Preference of the account. `false` means the plan simply expires on its date; the saved cards are kept. */
	auto_renew: boolean;
	/** Plan expiry date, or `null` when the plan has none. */
	renews_at: ISODateString | null;
	/** Default card the renewal would charge, or `null` without one. */
	card: { brand: string; last4: string } | null;
	/** `true` when the current plan can renew on a card (paid plan, not Economy) and a default card exists. `false` while the plan is in grace (`APIUserPlan.status`): there is no automatic charge then; pay the renewal order instead. */
	eligible: boolean;
}

/** Which card attempt limit refused the request (the `scope` of `APICardAttemptsLockedDetails`). */
export type CardAttemptsLockScope = "account" | "ip" | "daily";
export const CardAttemptsLockScope = {
	/** Too many declined card attempts on the account. */
	Account: "account",
	/** Too many declined card attempts from the network the request came from. */
	Ip: "ip",
	/** Too many new cards started by the account in the last 24 hours. */
	Daily: "daily",
} as const;

/** The `details` of the `CARD_ATTEMPTS_LOCKED` error (HTTP 429). */
export interface APICardAttemptsLockedDetails {
	/** Seconds until a new attempt is accepted. */
	retry_after: number;
	scope: CardAttemptsLockScope;
}

/**
 * The `details` of the `PAYMENT_PROVIDER_UNAVAILABLE` error (HTTP 503). The `Retry-After` header carries the same seconds.
 */
export interface APIPaymentProviderUnavailableDetails {
	/** Seconds to wait before starting the payment again. */
	retry_after: number;
}
